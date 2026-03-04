import React from 'react';
import { useResumeStore } from '../../../store/useResumeStore';

export const AcademicTemplate: React.FC = () => {
    const { resumeData } = useResumeStore();
    const { config, personalInfo, education, workExperience, projects, skills, researchAndPublications } = resumeData;

    const fontSizes = {
        small: 'text-[13px]',
        medium: 'text-[15px]',
        large: 'text-[17px]',
    };

    // 学术风相对严肃，主题色主要作用在标题的下划线和重要突出的文字上
    const themeColor = config.themeColor || '#1f2937';
    const baseFontSize = fontSizes[config.fontSize] || 'text-[15px]';

    return (
        <div className={`p-10 font-serif ${baseFontSize} text-gray-900 leading-relaxed bg-white h-full relative`}>

            {/* 如果有照片，放置在右上角绝对浮动 */}
            {personalInfo.avatar && (
                <div className="absolute top-10 right-10 z-10">
                    <img
                        src={personalInfo.avatar}
                        alt="Avatar"
                        className="w-[85px] h-[115px] object-cover border-[1.5px] border-gray-300 p-1 bg-white shadow-sm"
                    />
                </div>
            )}

            {/* 头部：居中排版的个人信息 */}
            <header className="text-center mb-8 border-b-2 pb-6 relative z-0" style={{ borderColor: themeColor }}>
                <h1 className="text-4xl font-bold mb-2 tracking-widest">{personalInfo.name}</h1>
                <div className="flex flex-wrap justify-center items-center gap-x-4 gap-y-1 text-gray-700 mt-2 font-medium">
                    {personalInfo.phone && <span>{personalInfo.phone}</span>}
                    {(personalInfo.phone && personalInfo.email) && <span>|</span>}
                    {personalInfo.email && <span>{personalInfo.email}</span>}
                    {((personalInfo.phone || personalInfo.email) && personalInfo.location) && <span>|</span>}
                    {personalInfo.location && <span>{personalInfo.location}</span>}
                </div>
                {personalInfo.website && (
                    <div className="mt-1 text-blue-700 italic">
                        <a href={personalInfo.website} target="_blank" rel="noreferrer">{personalInfo.website}</a>
                    </div>
                )}
            </header>

            <div className="space-y-6">

                {/* 教育背景（学术风通常把教育放在最前面） */}
                {education.length > 0 && (
                    <section>
                        <h2 className="text-xl font-bold uppercase mb-2" style={{ color: themeColor, borderBottom: `1px solid ${themeColor}` }}>
                            Education
                        </h2>
                        <div className="space-y-4 mt-3">
                            {education.map((edu) => (
                                <div key={edu.id}>
                                    <div className="flex justify-between items-baseline font-bold">
                                        <h3 className="text-lg">{edu.school}</h3>
                                        <span>{edu.startDate} - {edu.endDate}</span>
                                    </div>
                                    <div className="flex justify-between italic text-gray-800">
                                        <span>{edu.degree} in {edu.major}</span>
                                        {edu.gpa && <span>GPA: {edu.gpa}</span>}
                                    </div>
                                    {edu.description && (
                                        <div className="mt-1 text-gray-700 text-sm leading-snug">{edu.description}</div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {/* 科研与学术成果（核心） */}
                {researchAndPublications.length > 0 && (
                    <section>
                        <h2 className="text-xl font-bold uppercase mb-2" style={{ color: themeColor, borderBottom: `1px solid ${themeColor}` }}>
                            Research & Publications
                        </h2>
                        <div className="space-y-4 mt-3">
                            {researchAndPublications.map((pub) => (
                                <div key={pub.id} className="leading-snug">
                                    <div className="flex justify-between items-start mb-1">
                                        <h3 className="font-bold text-gray-900 w-[80%]">{pub.title}</h3>
                                        <span className="text-gray-700 font-medium whitespace-nowrap">{pub.date}</span>
                                    </div>
                                    <div className="text-gray-800 mb-1">
                                        <span
                                            dangerouslySetInnerHTML={{
                                                __html: pub.authors.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
                                            }}
                                        />
                                    </div>
                                    <div className="italic text-gray-700">
                                        <span>{pub.publisher}</span>
                                        {pub.url && <a href={pub.url} className="text-blue-600 ml-2 not-italic text-sm" target="_blank" rel="noreferrer">[Link]</a>}
                                    </div>
                                    {pub.description && (
                                        <div className="mt-1 text-sm text-gray-600">{pub.description}</div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {/* 工作/研究经历 */}
                {workExperience.length > 0 && (
                    <section>
                        <h2 className="text-xl font-bold uppercase mb-2" style={{ color: themeColor, borderBottom: `1px solid ${themeColor}` }}>
                            Experience
                        </h2>
                        <div className="space-y-4 mt-3">
                            {workExperience.map((work) => (
                                <div key={work.id}>
                                    <div className="flex justify-between items-baseline font-bold text-lg mb-1">
                                        <h3>{work.company}</h3>
                                        <span className="text-base font-normal">{work.startDate} - {work.endDate}</span>
                                    </div>
                                    <div className="italic text-gray-800 mb-2">{work.position}</div>
                                    <ul className="list-disc list-inside space-y-1 text-gray-800 ml-1 text-sm">
                                        {work.description.map((desc, idx) => desc.trim() && (
                                            <li key={idx}>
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
                        <h2 className="text-xl font-bold uppercase mb-2" style={{ color: themeColor, borderBottom: `1px solid ${themeColor}` }}>
                            Projects
                        </h2>
                        <div className="space-y-4 mt-3">
                            {projects.map((proj) => (
                                <div key={proj.id}>
                                    <div className="flex justify-between items-baseline font-bold text-lg mb-1">
                                        <h3>{proj.name}</h3>
                                        <span className="text-base font-normal">{proj.startDate} - {proj.endDate}</span>
                                    </div>
                                    <div className="italic text-gray-800 mb-2">{proj.role}</div>
                                    <ul className="list-disc list-inside space-y-1 text-gray-800 ml-1 text-sm">
                                        {proj.description.map((desc, idx) => desc.trim() && (
                                            <li key={idx}>
                                                <span className="-ml-1">{desc}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {/* 技能特长 */}
                {skills.length > 0 && (
                    <section>
                        <h2 className="text-xl font-bold uppercase mb-2" style={{ color: themeColor, borderBottom: `1px solid ${themeColor}` }}>
                            Skills
                        </h2>
                        <div className="mt-3 space-y-1 text-sm">
                            {skills.map((skill) => (
                                <div key={skill.id} className="flex gap-2">
                                    <span className="font-bold min-w-[120px]">{skill.category}:</span>
                                    <span className="text-gray-800">{skill.items.join(', ')}</span>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

            </div>
        </div>
    );
};
