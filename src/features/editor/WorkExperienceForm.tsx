import React from 'react';
import { useResumeStore } from '../../store/useResumeStore';
import { Input } from '../../components/Input';
import { Textarea } from '../../components/Textarea';
import { Plus, Trash2 } from 'lucide-react';

export const WorkExperienceForm: React.FC = () => {
    const { resumeData, updateNestedData } = useResumeStore();
    const { workExperience } = resumeData;

    const handleAdd = () => {
        const newItem = {
            id: `work-${Date.now()}`,
            company: '',
            position: '',
            startDate: '',
            endDate: '',
            description: [''], // 默认提供一条空描述
        };
        updateNestedData('workExperience', [...workExperience, newItem]);
    };

    const handleRemove = (id: string) => {
        updateNestedData('workExperience', workExperience.filter(item => item.id !== id));
    };

    const handleChange = (id: string, field: string, value: string | string[]) => {
        const updated = workExperience.map(item => {
            if (item.id === id) {
                return { ...item, [field]: value };
            }
            return item;
        });
        updateNestedData('workExperience', updated);
    };

    // 处理描述数组，转换为换行符隔开的字符串给 Textarea 使用
    const handleDescriptionChange = (id: string, value: string) => {
        const arr = value.split('\n');
        handleChange(id, 'description', arr);
    };

    return (
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 mb-6">
            <div className="flex justify-between items-center mb-4 border-b pb-2">
                <h3 className="text-lg font-semibold text-gray-800">工作经历</h3>
                <button
                    onClick={handleAdd}
                    className="flex items-center text-sm text-blue-600 hover:text-blue-800 transition-colors"
                >
                    <Plus size={16} className="mr-1" /> 添加工作经历
                </button>
            </div>

            {workExperience.map((item, index) => (
                <div key={item.id} className="mb-6 pb-6 border-b border-gray-100 last:border-0 last:pb-0 last:mb-0 relative">
                    <div className="flex justify-between items-center mb-3">
                        <h4 className="text-md font-medium text-gray-700">经历 {index + 1}</h4>
                        <button
                            onClick={() => handleRemove(item.id)}
                            className="text-red-500 hover:text-red-700 p-1"
                            title="删除"
                        >
                            <Trash2 size={16} />
                        </button>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Input
                            label="公司名称"
                            value={item.company}
                            onChange={(e) => handleChange(item.id, 'company', e.target.value)}
                            placeholder="如：某知名互联网公司"
                        />
                        <Input
                            label="职位"
                            value={item.position}
                            onChange={(e) => handleChange(item.id, 'position', e.target.value)}
                            placeholder="如：高级前端工程师"
                        />
                        <Input
                            label="开始时间"
                            value={item.startDate}
                            onChange={(e) => handleChange(item.id, 'startDate', e.target.value)}
                            placeholder="如：2020-07"
                        />
                        <Input
                            label="结束时间"
                            value={item.endDate}
                            onChange={(e) => handleChange(item.id, 'endDate', e.target.value)}
                            placeholder="如：至今"
                        />
                        <div className="col-span-1 md:col-span-2">
                            <Textarea
                                label="职责与业绩描述（每行一条）"
                                value={item.description.join('\n')}
                                onChange={(e) => handleDescriptionChange(item.id, e.target.value)}
                                placeholder="1. 负责核心业务线的架构设计&#10;2. 性能提升显著..."
                                rows={4}
                            />
                        </div>
                    </div>
                </div>
            ))}

            {workExperience.length === 0 && (
                <div className="text-center text-gray-500 py-4 text-sm">暂无工作经历数据，请点击右上角添加。</div>
            )}
        </div>
    );
};
