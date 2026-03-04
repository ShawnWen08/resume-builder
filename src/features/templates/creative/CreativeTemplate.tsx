import React from 'react';
import { useResumeStore } from '../../../store/useResumeStore';
import { Mail, Phone, MapPin, Link as LinkIcon } from 'lucide-react';

export const CreativeTemplate: React.FC = () => {
    const { resumeData } = useResumeStore();
    const { config, personalInfo, education, workExperience, projects, skills } = resumeData;

    const fontSizes = {
        small: 'text-[12px]',
        medium: 'text-[14px]',
        large: 'text-[16px]',
    };

    const themeColor = config.themeColor || '#4F46E5'; // 默认靛蓝
    const baseFontSize = fontSizes[config.fontSize] || 'text-[14px]';

    return (
        <div className={`font-sans ${baseFontSize} text-gray-800 leading-relaxed bg-white h-full flex`}>
            {/* 左侧深色侧边栏：头像、姓名、联系方式、技能 */}
            <aside className="w-1/3 text-white py-10 px-8 flex flex-col items-center" style={{ backgroundColor: themeColor }}>
                {personalInfo.avatar && (
                    <div className="mb-6">
                        <img
                            src={personalInfo.avatar}
                            alt="Avatar"
                            className="w-32 h-32 rounded-full object-cover border-4 border-white/20 shadow-xl"
                        />
                    </div>
                )}

                <h1 className="text-3xl font-bold tracking-wide text-center mb-1 leading-tight">{personalInfo.name}</h1>
                <p className="text-sm font-medium tracking-widest text-white/80 uppercase mb-8 text-center">{personalInfo.jobTitle}</p>

                <div className="w-full space-y-4 mb-10 text-white/90 text-sm">
                    {personalInfo.phone && (
                        <div className="flex items-center gap-3">
                            <div className="bg-white/10 p-1.5 rounded-full"><Phone size={14} /></div>
                            <span>{personalInfo.phone}</span>
                        </div>
                    )}
                    {personalInfo.email && (
                        <div className="flex items-center gap-3">
                            <div className="bg-white/10 p-1.5 rounded-full"><Mail size={14} /></div>
                            <span className="break-all">{personalInfo.email}</span>
                        </div>
                    )}
                    {personalInfo.location && (
                        <div className="flex items-center gap-3">
                            <div className="bg-white/10 p-1.5 rounded-full"><MapPin size={14} /></div>
                            <span>{personalInfo.location}</span>
                        </div>
                    )}
                    {personalInfo.website && (
                        <div className="flex items-center gap-3">
                            <div className="bg-white/10 p-1.5 rounded-full"><LinkIcon size={14} /></div>
                            <a href={personalInfo.website} className="hover:text-white hover:underline break-all" target="_blank" rel="noreferrer">
                                {personalInfo.website.replace(/^https?:\/\//, '')}
                            </a>
                        </div>
                    )}
                </div>

                {skills.length > 0 && (
                    <div className="w-full">
                        <h2 className="text-base font-bold uppercase tracking-wider mb-4 border-b border-white/20 pb-2">Skills</h2>
                        <div className="space-y-4">
                            {skills.map((skill) => (
                                <div key={skill.id}>
                                    <h3 className="font-semibold text-white/90 text-sm mb-2">{skill.category}</h3>
                                    <div className="flex flex-wrap gap-1.5">
                                        {skill.items.map((item, idx) => (
                                            <span
                                                key={idx}
                                                className="bg-black/15 px-2.5 py-1 rounded text-xs text-white/95"
                                            >
                                                {item}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </aside>

            {/* 右侧主内容区：个人简介、教育、工作、项目 */}
            <main className="w-2/3 py-10 px-8 bg-gray-50 flex flex-col gap-6">

                {personalInfo.summary && (
                    <section>
                        <h2 className="text-xl font-bold uppercase tracking-wide mb-3 flex items-center gap-3 text-gray-800">
                            <span className="w-8 h-1 rounded-full" style={{ backgroundColor: themeColor }}></span>
                            Profile
                        </h2>
                        <p className="text-gray-600 leading-relaxed text-[0.95em] text-justify whitespace-pre-line">
                            {personalInfo.summary}
                        </p>
                    </section>
                )}

                {education.length > 0 && (
                    <section>
                        <h2 className="text-xl font-bold uppercase tracking-wide mb-4 flex items-center gap-3 text-gray-800">
                            <span className="w-8 h-1 rounded-full" style={{ backgroundColor: themeColor }}></span>
                            Education
                        </h2>
                        <div className="space-y-4">
                            {education.map((edu) => (
                                <div key={edu.id} className="bg-white p-4 rounded-lg shadow-sm border border-gray-100 relative overflow-hidden">
                                    <div className="absolute top-0 left-0 w-1 h-full" style={{ backgroundColor: themeColor }}></div>
                                    <div className="flex justify-between items-baseline mb-1">
                                        <h3 className="font-bold text-gray-900 text-lg">{edu.school}</h3>
                                        <span className="text-sm font-semibold text-gray-500 whitespace-nowrap bg-gray-100 px-2 rounded">{edu.startDate} - {edu.endDate}</span>
                                    </div>
                                    <div className="text-gray-700 font-medium mb-1 flex items-center gap-2 text-[0.95em]">
                                        <span>{edu.degree}</span>
                                        <span className="w-1 h-1 bg-gray-400 rounded-full"></span>
                                        <span>{edu.major}</span>
                                        {edu.gpa && (
                                            <>
                                                <span className="w-1 h-1 bg-gray-400 rounded-full"></span>
                                                <span className="font-mono text-gray-500 text-xs">GPA: {edu.gpa}</span>
                                            </>
                                        )}
                                    </div>
                                    {edu.description && (
                                        <div className="text-gray-500 text-sm mt-2 pt-2 border-t border-gray-50 leading-snug">{edu.description}</div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {workExperience.length > 0 && (
                    <section>
                        <h2 className="text-xl font-bold uppercase tracking-wide mb-4 flex items-center gap-3 text-gray-800">
                            <span className="w-8 h-1 rounded-full" style={{ backgroundColor: themeColor }}></span>
                            Experience
                        </h2>
                        <div className="space-y-5 border-l-2 ml-1" style={{ borderColor: themeColor + '40' }}>
                            {workExperience.map((work) => (
                                <div key={work.id} className="relative pl-6">
                                    <div className="absolute left-[-5px] top-2 w-2 h-2 rounded-full" style={{ backgroundColor: themeColor }}></div>
                                    <div className="flex justify-between items-baseline mb-1">
                                        <h3 className="font-bold text-gray-900 text-lg">{work.company}</h3>
                                        <span className="text-sm font-semibold text-gray-500">{work.startDate} - {work.endDate}</span>
                                    </div>
                                    <div className="font-medium mb-3 italic text-[0.95em]" style={{ color: themeColor }}>{work.position}</div>
                                    <ul className="list-none space-y-1.5 text-gray-600 text-[0.95em]">
                                        {work.description.map((desc, idx) => desc.trim() && (
                                            <li key={idx} className="relative pl-3 before:content-[''] before:absolute before:left-0 before:top-2 before:w-1 before:h-1 before:bg-gray-400 before:rounded-sm">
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
                    <section>
                        <h2 className="text-xl font-bold uppercase tracking-wide mb-4 flex items-center gap-3 text-gray-800">
                            <span className="w-8 h-1 rounded-full" style={{ backgroundColor: themeColor }}></span>
                            Projects
                        </h2>
                        <div className="space-y-5 border-l-2 ml-1" style={{ borderColor: themeColor + '40' }}>
                            {projects.map((proj) => (
                                <div key={proj.id} className="relative pl-6">
                                    <div className="absolute left-[-5px] top-2 w-2 h-2 rounded-full border-2 bg-white" style={{ borderColor: themeColor }}></div>
                                    <div className="flex justify-between items-baseline mb-1">
                                        <h3 className="font-bold text-gray-900 text-lg">
                                            {proj.name}
                                            {proj.url && <a href={proj.url} className="text-xs ml-2 font-normal hover:underline" style={{ color: themeColor }} target="_blank" rel="noreferrer">[🔗 Link]</a>}
                                        </h3>
                                        <span className="text-sm font-semibold text-gray-500">{proj.startDate} - {proj.endDate}</span>
                                    </div>
                                    <div className="font-medium text-gray-500 mb-2 text-[0.95em]">{proj.role}</div>
                                    <ul className="list-none space-y-1.5 text-gray-600 text-[0.95em]">
                                        {proj.description.map((desc, idx) => desc.trim() && (
                                            <li key={idx} className="relative pl-3 before:content-[''] before:absolute before:left-0 before:top-2 before:w-1 before:h-1 before:bg-gray-400 before:rounded-sm">
                                                {desc}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    </section>
                )}
            </main>
        </div>
    );
};
