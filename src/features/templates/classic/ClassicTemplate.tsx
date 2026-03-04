import React from 'react';
import { useResumeStore } from '../../../store/useResumeStore';
import { Mail, Phone, MapPin, Link as LinkIcon } from 'lucide-react';

export const ClassicTemplate: React.FC = () => {
    const { resumeData } = useResumeStore();
    const { config, personalInfo, education, workExperience, projects, skills } = resumeData;

    const fontSizes = {
        small: 'text-[12px]',
        medium: 'text-[14px]',
        large: 'text-[16px]',
    };

    const themeColor = config.themeColor || '#2B3A42'; // 默认经典深空蓝
    const baseFontSize = fontSizes[config.fontSize] || 'text-[14px]';

    return (
        <div className={`font-sans ${baseFontSize} text-gray-800 leading-relaxed bg-white h-full flex flex-col`}>
            {/* 顶部深色横条：姓名与职位 */}
            <header className="text-white py-8 px-10 flex justify-between items-center" style={{ backgroundColor: themeColor }}>
                <div>
                    <h1 className="text-4xl font-bold tracking-widest mb-2 uppercase">{personalInfo.name}</h1>
                    <p className="text-xl font-light tracking-wider opacity-90">{personalInfo.jobTitle}</p>
                </div>
                {personalInfo.avatar && (
                    <div className="flex-shrink-0">
                        <img
                            src={personalInfo.avatar}
                            alt="Avatar"
                            className="w-24 h-32 object-cover border-4 border-white shadow-lg rounded-sm"
                        />
                    </div>
                )}
            </header>

            {/* 下方双栏排版区域 */}
            <div className="flex flex-1">
                {/* 左侧边栏：联系方式、个人简介、技能 */}
                <aside className="w-1/3 bg-gray-50 px-6 py-8 border-r border-gray-200">
                    <section className="mb-8">
                        <h2 className="text-lg font-bold border-b-2 pb-2 mb-4 uppercase tracking-wider text-gray-800" style={{ borderColor: themeColor }}>
                            Contact
                        </h2>
                        <div className="space-y-3 text-gray-600">
                            {personalInfo.phone && (
                                <div className="flex items-center gap-3">
                                    <Phone size={16} style={{ color: themeColor }} />
                                    <span>{personalInfo.phone}</span>
                                </div>
                            )}
                            {personalInfo.email && (
                                <div className="flex items-center gap-3">
                                    <Mail size={16} style={{ color: themeColor }} />
                                    <span className="break-all">{personalInfo.email}</span>
                                </div>
                            )}
                            {personalInfo.location && (
                                <div className="flex items-center gap-3">
                                    <MapPin size={16} style={{ color: themeColor }} />
                                    <span>{personalInfo.location}</span>
                                </div>
                            )}
                            {personalInfo.website && (
                                <div className="flex flex-col gap-1 mt-1">
                                    <div className="flex items-center gap-3">
                                        <LinkIcon size={16} style={{ color: themeColor }} />
                                        <a href={personalInfo.website} className="text-blue-600 hover:underline break-all" target="_blank" rel="noreferrer">
                                            {personalInfo.website}
                                        </a>
                                    </div>
                                </div>
                            )}
                        </div>
                    </section>

                    {personalInfo.summary && (
                        <section className="mb-8">
                            <h2 className="text-lg font-bold border-b-2 pb-2 mb-4 uppercase tracking-wider text-gray-800" style={{ borderColor: themeColor }}>
                                Profile
                            </h2>
                            <p className="text-gray-600 leading-snug whitespace-pre-line text-[0.95em]">
                                {personalInfo.summary}
                            </p>
                        </section>
                    )}

                    {skills.length > 0 && (
                        <section>
                            <h2 className="text-lg font-bold border-b-2 pb-2 mb-4 uppercase tracking-wider text-gray-800" style={{ borderColor: themeColor }}>
                                Skills
                            </h2>
                            <div className="space-y-4">
                                {skills.map((skill) => (
                                    <div key={skill.id}>
                                        <h3 className="font-bold text-gray-800 mb-1">{skill.category}</h3>
                                        <div className="flex flex-wrap gap-1">
                                            {skill.items.map((item, idx) => (
                                                <span
                                                    key={idx}
                                                    className="px-2 py-1 bg-white border border-gray-200 text-gray-600 rounded-sm text-xs"
                                                >
                                                    {item}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}
                </aside>

                {/* 右侧主内容区：工作、项目、教育经验 */}
                <main className="w-2/3 px-8 py-8">

                    {workExperience.length > 0 && (
                        <section className="mb-8">
                            <h2 className="text-xl font-bold border-b-2 pb-2 mb-5 uppercase tracking-wider flex items-center gap-2" style={{ borderColor: themeColor, color: themeColor }}>
                                <span className="bg-current w-3 h-3 rounded-full inline-block"></span>
                                Work Experience
                            </h2>
                            <div className="space-y-6">
                                {workExperience.map((work) => (
                                    <div key={work.id} className="relative pl-4 before:absolute before:left-0 before:top-1.5 before:w-1.5 before:h-1.5 before:bg-gray-300 before:rounded-full">
                                        <div className="flex justify-between items-baseline mb-1">
                                            <h3 className="font-bold text-gray-900 text-lg">{work.company}</h3>
                                            <span className="text-gray-500 font-semibold text-sm">{work.startDate} - {work.endDate}</span>
                                        </div>
                                        <div className="font-medium text-gray-700 italic mb-2 tracking-wide text-sm">{work.position}</div>
                                        <ul className="list-disc list-outside space-y-1 text-gray-600 ml-4 text-[0.95em]">
                                            {work.description.map((desc, idx) => desc.trim() && (
                                                <li key={idx} className="leading-relaxed pl-1">
                                                    {desc}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {projects.length > 0 && (
                        <section className="mb-8">
                            <h2 className="text-xl font-bold border-b-2 pb-2 mb-5 uppercase tracking-wider flex items-center gap-2" style={{ borderColor: themeColor, color: themeColor }}>
                                <span className="bg-current w-3 h-3 rounded-full inline-block"></span>
                                Projects
                            </h2>
                            <div className="space-y-6">
                                {projects.map((proj) => (
                                    <div key={proj.id} className="relative pl-4 before:absolute before:left-0 before:top-1.5 before:w-1.5 before:h-1.5 before:bg-gray-300 before:rounded-full">
                                        <div className="flex justify-between items-baseline mb-1">
                                            <h3 className="font-bold text-gray-900 text-lg">
                                                {proj.name}
                                                {proj.url && <a href={proj.url} className="text-blue-500 text-xs ml-2 font-normal italic lowercase" target="_blank" rel="noreferrer">link🔗</a>}
                                            </h3>
                                            <span className="text-gray-500 font-semibold text-sm">{proj.startDate} - {proj.endDate}</span>
                                        </div>
                                        <div className="font-medium text-gray-700 italic mb-2 tracking-wide text-sm">{proj.role}</div>
                                        <ul className="list-disc list-outside space-y-1 text-gray-600 ml-4 text-[0.95em]">
                                            {proj.description.map((desc, idx) => desc.trim() && (
                                                <li key={idx} className="leading-relaxed pl-1">
                                                    {desc}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {education.length > 0 && (
                        <section className="mb-0">
                            <h2 className="text-xl font-bold border-b-2 pb-2 mb-5 uppercase tracking-wider flex items-center gap-2" style={{ borderColor: themeColor, color: themeColor }}>
                                <span className="bg-current w-3 h-3 rounded-full inline-block"></span>
                                Education
                            </h2>
                            <div className="space-y-5">
                                {education.map((edu) => (
                                    <div key={edu.id} className="relative pl-4 before:absolute before:left-0 before:top-1.5 before:w-1.5 before:h-1.5 before:bg-gray-300 before:rounded-full">
                                        <div className="flex justify-between items-baseline mb-1">
                                            <h3 className="font-bold text-gray-900 text-lg">{edu.school}</h3>
                                            <span className="text-gray-500 font-semibold text-sm">{edu.startDate} - {edu.endDate}</span>
                                        </div>
                                        <div className="text-gray-700 font-medium">
                                            {edu.degree} · {edu.major}
                                            {edu.gpa && <span className="ml-2 pl-2 border-l border-gray-300 text-gray-500">GPA: {edu.gpa}</span>}
                                        </div>
                                        {edu.description && (
                                            <div className="text-gray-600 mt-1.5 text-[0.95em] leading-snug">{edu.description}</div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                </main>
            </div>
        </div>
    );
};
