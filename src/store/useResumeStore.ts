import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { ResumeData } from '../types/resume';

interface ResumeState {
    resumeData: ResumeData;
    updateResumeData: (newData: Partial<ResumeData>) => void;
    updateNestedData: <K extends keyof ResumeData>(key: K, data: ResumeData[K]) => void;
    resetToDefault: () => void;
}

const defaultResumeData: ResumeData = {
    config: {
        templateId: 'modern',
        themeColor: '#3B82F6',
        fontSize: 'medium',
    },
    personalInfo: {
        name: '张三',
        jobTitle: '高级前端工程师',
        phone: '138-0000-0000',
        email: 'zhangsan@example.com',
        location: '中国，北京',
        website: 'https://github.com/zhangsan',
        summary: '拥有 5 年前端开发经验，熟练掌握 React、Vue3 等主流前端框架。热爱开源，热衷于性能优化与架构设计。',
    },
    education: [
        {
            id: 'edu-1',
            school: '北京大学',
            degree: '硕士',
            major: '计算机科学与技术',
            startDate: '2019-09',
            endDate: '2022-06',
            gpa: '3.8/4.0',
        },
        {
            id: 'edu-2',
            school: '清华大学',
            degree: '本科',
            major: '软件工程',
            startDate: '2015-09',
            endDate: '2019-06',
        },
    ],
    workExperience: [
        {
            id: 'work-1',
            company: '某知名互联网公司',
            position: '高级前端工程师',
            startDate: '2022-07',
            endDate: '至今',
            description: [
                '负责公司核心业务线的前端架构设计与开发。',
                '将首屏加载时间从 3s 优化至 1s 内。',
                '带领 3 人团队重构内部管理后台，提升了 50% 的开发效率。',
            ],
        },
    ],
    projects: [
        {
            id: 'proj-1',
            name: '在线简历生成器',
            role: '全栈开发',
            startDate: '2023-01',
            endDate: '2023-04',
            description: [
                '使用 React + Tailwind CSS 构建的一款在线简历生成工具。',
                '支持实时预览，多模板切换，以及 PDF 和 Word 导出。',
            ],
            url: 'https://resume-generator.example.com',
        },
    ],
    skills: [
        {
            id: 'skill-1',
            category: '前端框架',
            items: ['React', 'Vue3', 'Tailwind CSS', 'Zustand', 'TypeScript'],
        },
        {
            id: 'skill-2',
            category: '后端与工具',
            items: ['Node.js', 'Vite', 'Webpack', 'Git'],
        },
    ],
    researchAndPublications: [
        {
            id: 'pub-1',
            title: '一种基于深度学习的图像优化算法',
            publisher: '计算机视觉国际会议 (CVPR)',
            date: '2021-08',
            authors: '张三, 李四, 王五',
            description: '提出了一种新型算法，在保持图像质量的同时降低了 30% 的计算资源消耗。',
        },
    ],
};

export const useResumeStore = create<ResumeState>()(
    persist(
        (set) => ({
            resumeData: defaultResumeData,
            updateResumeData: (newData) =>
                set((state) => ({
                    resumeData: { ...state.resumeData, ...newData },
                })),
            updateNestedData: (key, data) =>
                set((state) => ({
                    resumeData: {
                        ...state.resumeData,
                        [key]: data,
                    },
                })),
            resetToDefault: () => set({ resumeData: defaultResumeData }),
        }),
        {
            name: 'resume-storage', // localStorage 的 key
        }
    )
);
