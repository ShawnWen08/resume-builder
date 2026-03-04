import React from 'react';
import { useResumeStore } from '../../../store/useResumeStore';

export const ModernTemplate: React.FC = () => {
    const { resumeData } = useResumeStore();
    const { config, personalInfo, education, workExperience, projects, skills } = resumeData;

    const fontSizes = {
        small: 'text-xs',
        medium: 'text-sm',
        large: 'text-base',
    };

    const themeColor = config.themeColor || '#3B82F6';
    const baseFontSize = fontSizes[config.fontSize] || 'text-sm';

    return (
        <div className={`p-8 font-sans ${baseFontSize} text-gray-800 leading-relaxed bg-white h-full`}>
            {/* 头部：个人信息与照片 */}
            <header className="border-b-2 pb-4 mb-4 flex justify-between items-start" style={{ borderColor: themeColor }}>
                <div className="flex-1">
                    <h1 className="text-4xl font-bold mb-1 tracking-wide text-gray-900">{personalInfo.name}</h1>
                    <p className="text-xl font-medium mb-2" style={{ color: themeColor }}>{personalInfo.jobTitle}</p>

                    <div className="flex flex-wrap gap-x-4 gap-y-1 text-gray-600 mt-2">
                        {personalInfo.phone && <span>📞 {personalInfo.phone}</span>}
                        {personalInfo.email && <span>✉️ {personalInfo.email}</span>}
                        {personalInfo.location && <span>📍 {personalInfo.location}</span>}
                        {personalInfo.website && <span>🔗 {personalInfo.website}</span>}
                    </div>

                    {personalInfo.summary && (
                        <div className="mt-3 text-gray-700 whitespace-pre-line leading-snug">
                            {personalInfo.summary}
                        </div>
                    )}
                </div>

                {/* 证件照 */}
                {personalInfo.avatar && (
                    <div className="ml-4 flex-shrink-0">
                        <img
                            src={personalInfo.avatar}
                            alt="Avatar"
                            className="w-[90px] h-[120px] object-cover border border-gray-200 shadow-sm"
                        />
                    </div>
                )}
            </header>

            {/* 主体内容区布局：双栏或单栏均可，现代风通常单栏或混合排版，这里采用简约紧凑单栏 */}
            <div className="space-y-5">

                {/* 工作经历 */}
                {workExperience.length > 0 && (
                    <section>
                        <h2 className="text-xl font-bold border-b pb-1 mb-3 flex items-center gap-2 text-gray-900" style={{ borderColor: themeColor }}>
                            <span className="w-2 h-5 inline-block" style={{ backgroundColor: themeColor }}></span> 工作经历
                        </h2>
                        <div className="space-y-4">
                            {workExperience.map((work) => (
                                <div key={work.id}>
                                    <div className="flex justify-between items-baseline mb-1">
                                        <h3 className="font-bold text-gray-900 text-base">{work.company}</h3>
                                        <span className="text-gray-500 font-medium whitespace-nowrap">{work.startDate} - {work.endDate}</span>
                                    </div>
                                    <div className="font-semibold mb-2" style={{ color: themeColor }}>{work.position}</div>
                                    <ul className="list-disc list-inside space-y-1 text-gray-700 ml-1">
                                        {work.description.map((desc, idx) => desc.trim() && (
                                            <li key={idx} className="leading-snug">
                                                <span className="-ml-1">{desc}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {/* 项目经历 */}
                {projects.length > 0 && (
                    <section>
                        <h2 className="text-xl font-bold border-b pb-1 mb-3 flex items-center gap-2 text-gray-900" style={{ borderColor: themeColor }}>
                            <span className="w-2 h-5 inline-block" style={{ backgroundColor: themeColor }}></span> 项目经历
                        </h2>
                        <div className="space-y-4">
                            {projects.map((proj) => (
                                <div key={proj.id}>
                                    <div className="flex justify-between items-baseline mb-1">
                                        <h3 className="font-bold text-gray-900 text-base">
                                            {proj.name}
                                            {proj.url && <a href={proj.url} className="text-blue-500 text-xs ml-2 font-normal" target="_blank" rel="noreferrer">(项目链接)</a>}
                                        </h3>
                                        <span className="text-gray-500 font-medium whitespace-nowrap">{proj.startDate} - {proj.endDate}</span>
                                    </div>
                                    <div className="font-semibold mb-2" style={{ color: themeColor }}>{proj.role}</div>
                                    <ul className="list-disc list-inside space-y-1 text-gray-700 ml-1">
                                        {proj.description.map((desc, idx) => desc.trim() && (
                                            <li key={idx} className="leading-snug">
                                                <span className="-ml-1">{desc}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {/* 教育背景 */}
                {education.length > 0 && (
                    <section>
                        <h2 className="text-xl font-bold border-b pb-1 mb-3 flex items-center gap-2 text-gray-900" style={{ borderColor: themeColor }}>
                            <span className="w-2 h-5 inline-block" style={{ backgroundColor: themeColor }}></span> 教育背景
                        </h2>
                        <div className="space-y-3">
                            {education.map((edu) => (
                                <div key={edu.id}>
                                    <div className="flex justify-between items-baseline mb-1">
                                        <h3 className="font-bold text-gray-900 text-base">{edu.school}</h3>
                                        <span className="text-gray-500 font-medium whitespace-nowrap">{edu.startDate} - {edu.endDate}</span>
                                    </div>
                                    <div className="flex justify-between text-gray-700 font-medium">
                                        <span>{edu.degree} · {edu.major}</span>
                                        {edu.gpa && <span>GPA: {edu.gpa}</span>}
                                    </div>
                                    {edu.description && (
                                        <div className="text-gray-600 mt-1">{edu.description}</div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {/* 技能特长 */}
                {skills.length > 0 && (
                    <section>
                        <h2 className="text-xl font-bold border-b pb-1 mb-3 flex items-center gap-2 text-gray-900" style={{ borderColor: themeColor }}>
                            <span className="w-2 h-5 inline-block" style={{ backgroundColor: themeColor }}></span> 技能特长
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-y-2 gap-x-4">
                            {skills.map((skill) => (
                                <div key={skill.id} className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-2">
                                    <span className="font-bold text-gray-900 whitespace-nowrap min-w-[80px]">{skill.category}:</span>
                                    <span className="text-gray-700">{skill.items.join(', ')}</span>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

            </div>
        </div>
    );
};
