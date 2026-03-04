import {
    Document,
    Packer,
    Paragraph,
    TextRun,
    HeadingLevel,
    AlignmentType,
    BorderStyle,
    ImageRun,
    Table,
    TableRow,
    TableCell,
    WidthType,
} from 'docx';
import { saveAs } from 'file-saver';
import type { ResumeData } from '../types/resume';

// 辅助函数：将 base64 数据转换为 Uint8Array 以供 docx 的 ImageRun 使用
const getUint8ArrayFromBase64 = (base64String: string) => {
    const base64Data = base64String.split(';base64,').pop() || '';
    const binaryString = window.atob(base64Data);
    const len = binaryString.length;
    const bytes = new Uint8Array(len);
    for (let i = 0; i < len; i++) {
        bytes[i] = binaryString.charCodeAt(i);
    }
    return bytes;
};

export const exportToWord = async (data: ResumeData, fileName: string = 'resume.docx') => {
    const { personalInfo, education, workExperience, projects, skills, researchAndPublications } = data;

    const children: any[] = [];

    // --- 1. 个人信息：使用无边框表格将其重构为左右两栏，如果提供了头像，头像放在右栏。 ---

    const contactText = [
        personalInfo.phone,
        personalInfo.email,
        personalInfo.location,
        personalInfo.website
    ].filter(Boolean).join(' | ');

    // 辅助信息段落
    const infoParagraphs = [
        new Paragraph({
            heading: HeadingLevel.HEADING_1,
            spacing: { after: 100 },
            children: [new TextRun({ text: personalInfo.name, bold: true })],
        }),
        new Paragraph({
            spacing: { after: 100 },
            children: [new TextRun({ text: personalInfo.jobTitle || ' ', size: 24, color: "666666" })],
        }),
        new Paragraph({
            spacing: { after: 100 },
            children: [new TextRun(contactText)],
        })
    ];

    if (personalInfo.summary) {
        infoParagraphs.push(new Paragraph({ text: personalInfo.summary, spacing: { after: 200 } }));
    }

    // 左边的信息单元格
    const infoCell = new TableCell({
        children: infoParagraphs,
        width: { size: personalInfo.avatar ? 80 : 100, type: WidthType.PERCENTAGE },
        borders: { top: { style: BorderStyle.NONE, size: 0, color: "auto" }, bottom: { style: BorderStyle.NONE, size: 0, color: "auto" }, left: { style: BorderStyle.NONE, size: 0, color: "auto" }, right: { style: BorderStyle.NONE, size: 0, color: "auto" } },
    });

    // 右边的照片单元格 (如果存在)
    const rowCells = [infoCell];

    if (personalInfo.avatar) {
        try {
            const imageBuffer = getUint8ArrayFromBase64(personalInfo.avatar);
            const avatarParagraph = new Paragraph({
                alignment: AlignmentType.RIGHT,
                children: [
                    new ImageRun({
                        data: imageBuffer,
                        transformation: {
                            width: 85,
                            height: 115,
                        },
                        type: 'png'
                    } as any),
                ],
            });
            rowCells.push(new TableCell({
                children: [avatarParagraph],
                width: { size: 20, type: WidthType.PERCENTAGE },
                borders: { top: { style: BorderStyle.NONE, size: 0, color: "auto" }, bottom: { style: BorderStyle.NONE, size: 0, color: "auto" }, left: { style: BorderStyle.NONE, size: 0, color: "auto" }, right: { style: BorderStyle.NONE, size: 0, color: "auto" } },
                verticalAlign: "center",
            }));
        } catch (e) {
            console.error("Failed to load avatar image for Word export", e);
        }
    }

    // 将表头表格加入主文档树
    children.push(
        new Table({
            rows: [new TableRow({ children: rowCells })],
            width: { size: 100, type: WidthType.PERCENTAGE },
            borders: {
                insideHorizontal: { style: BorderStyle.NONE, size: 0, color: "auto" },
                insideVertical: { style: BorderStyle.NONE, size: 0, color: "auto" },
                top: { style: BorderStyle.NONE, size: 0, color: "auto" },
                bottom: { style: BorderStyle.NONE, size: 0, color: "auto" },
                left: { style: BorderStyle.NONE, size: 0, color: "auto" },
                right: { style: BorderStyle.NONE, size: 0, color: "auto" },
            },
        }),
        new Paragraph({ spacing: { after: 200 } }) // 表格下方间隔
    );

    // 辅助函数：生成模块标题
    const createHeading = (text: string) => {
        return new Paragraph({
            heading: HeadingLevel.HEADING_2,
            spacing: { before: 400, after: 200 },
            border: { bottom: { color: 'auto', space: 1, style: BorderStyle.SINGLE, size: 6 } },
            children: [new TextRun({ text, bold: true })],
        });
    };

    // 2. 教育背景
    if (education.length > 0) {
        children.push(createHeading('教育背景 / Education'));
        education.forEach((edu) => {
            children.push(
                new Paragraph({
                    children: [
                        new TextRun({ text: edu.school, bold: true }),
                        new TextRun(`\t\t\t\t${edu.startDate} - ${edu.endDate}`),
                    ],
                }),
                new Paragraph({
                    children: [
                        new TextRun({ text: `${edu.degree} - ${edu.major}`, italics: true }),
                        ...(edu.gpa ? [new TextRun({ text: ` | GPA: ${edu.gpa}` })] : []),
                    ],
                })
            );
            if (edu.description) {
                children.push(new Paragraph({ text: edu.description }));
            }
            children.push(new Paragraph({ text: '' })); // spacing
        });
    }

    // 3. 工作经历
    if (workExperience.length > 0) {
        children.push(createHeading('工作经历 / Experience'));
        workExperience.forEach((work) => {
            children.push(
                new Paragraph({
                    children: [
                        new TextRun({ text: work.company, bold: true }),
                        new TextRun(`\t\t\t\t${work.startDate} - ${work.endDate}`),
                    ],
                }),
                new Paragraph({
                    children: [new TextRun({ text: work.position, italics: true })],
                    spacing: { after: 100 },
                })
            );
            work.description.forEach(desc => {
                if (desc.trim()) {
                    children.push(new Paragraph({ text: desc, bullet: { level: 0 } }));
                }
            });
            children.push(new Paragraph({ text: '' }));
        });
    }

    // 4. 项目经历
    if (projects.length > 0) {
        children.push(createHeading('项目经历 / Projects'));
        projects.forEach((proj) => {
            children.push(
                new Paragraph({
                    children: [
                        new TextRun({ text: proj.name, bold: true }),
                        new TextRun(`\t\t\t\t${proj.startDate} - ${proj.endDate}`),
                    ],
                }),
                new Paragraph({
                    children: [new TextRun({ text: proj.role, italics: true })],
                    spacing: { after: 100 },
                })
            );
            proj.description.forEach(desc => {
                if (desc.trim()) {
                    children.push(new Paragraph({ text: desc, bullet: { level: 0 } }));
                }
            });
            children.push(new Paragraph({ text: '' }));
        });
    }

    // 5. 技能
    if (skills.length > 0) {
        children.push(createHeading('技能特长 / Skills'));
        skills.forEach((skill) => {
            children.push(
                new Paragraph({
                    children: [
                        new TextRun({ text: `${skill.category}: `, bold: true }),
                        new TextRun(skill.items.join(', ')),
                    ],
                })
            );
        });
    }

    // 6. 科研与学术成果
    if (researchAndPublications.length > 0) {
        children.push(createHeading('科研与学术成果 / Research & Publications'));
        researchAndPublications.forEach((pub) => {
            children.push(
                new Paragraph({
                    children: [
                        new TextRun({ text: pub.title, bold: true }),
                        new TextRun(`\t\t\t\t${pub.date}`),
                    ],
                }),
                new Paragraph({
                    children: [new TextRun({ text: pub.authors, italics: true })],
                    spacing: { after: 50 },
                }),
                new Paragraph({
                    children: [new TextRun({ text: pub.publisher })],
                    spacing: { after: 100 },
                })
            );
            if (pub.description) {
                children.push(new Paragraph({ text: pub.description, bullet: { level: 0 } }));
            }
            children.push(new Paragraph({ text: '' }));
        });
    }

    // 创建文档对象
    const doc = new Document({
        sections: [{
            properties: {},
            children: children,
        }],
    });

    // 生成并下载
    const blob = await Packer.toBlob(doc);
    saveAs(blob, fileName);
};
