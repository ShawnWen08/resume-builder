import React from 'react';
import { useResumeStore } from '../../store/useResumeStore';
import { PersonalInfoForm } from './PersonalInfoForm';
import { EducationForm } from './EducationForm';
import { WorkExperienceForm } from './WorkExperienceForm';
import { ProjectsForm } from './ProjectsForm';
import { SkillsForm } from './SkillsForm';
import { ResearchForm } from './ResearchForm';

export const Editor: React.FC = () => {
    const { resumeData, updateNestedData } = useResumeStore();
    const { config } = resumeData;

    return (
        <div className="space-y-6">
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 mb-6 flex items-center justify-between">
                <div>
                    <h3 className="text-lg font-semibold text-gray-800">全局配置</h3>
                    <p className="text-sm text-gray-500">调整模板、颜色和字号</p>
                </div>
                <div className="flex gap-4">
                    <select
                        className="px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                        value={config.templateId}
                        onChange={(e) => updateNestedData('config', { ...config, templateId: e.target.value as 'modern' | 'academic' | 'classic' | 'creative' })}
                    >
                        <option value="modern">现代职场风</option>
                        <option value="academic">学术科研风</option>
                        <option value="classic">经典全能风 (双栏)</option>
                        <option value="creative">创意色块风 (双栏)</option>
                    </select>

                    <input
                        type="color"
                        className="w-10 h-10 p-1 bg-white border border-gray-300 rounded-md cursor-pointer"
                        value={config.themeColor}
                        onChange={(e) => updateNestedData('config', { ...config, themeColor: e.target.value })}
                        title="选择主题色"
                    />

                    <select
                        className="px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                        value={config.fontSize}
                        onChange={(e) => updateNestedData('config', { ...config, fontSize: e.target.value as 'small' | 'medium' | 'large' })}
                    >
                        <option value="small">小号字体</option>
                        <option value="medium">中号字体 (默认)</option>
                        <option value="large">大号字体</option>
                    </select>
                </div>
            </div>

            <PersonalInfoForm />
            <EducationForm />
            <WorkExperienceForm />
            <ProjectsForm />
            <SkillsForm />

            {/* 仅在学术科研风模板或者确实有值时重点展示，为了通用性这里也提供输入入口 */}
            <ResearchForm />

            <div className="h-10"></div> {/* 底部留白 */}
        </div>
    );
};
