import React from 'react';
import { useResumeStore } from '../../store/useResumeStore';
import { Input } from '../../components/Input';
import { Textarea } from '../../components/Textarea';
import { Plus, Trash2 } from 'lucide-react';

export const SkillsForm: React.FC = () => {
    const { resumeData, updateNestedData } = useResumeStore();
    const { skills } = resumeData;

    const handleAdd = () => {
        const newItem = {
            id: `skill-${Date.now()}`,
            category: '',
            items: [''],
        };
        updateNestedData('skills', [...skills, newItem]);
    };

    const handleRemove = (id: string) => {
        updateNestedData('skills', skills.filter(item => item.id !== id));
    };

    const handleChange = (id: string, field: string, value: string | string[]) => {
        const updated = skills.map(item => {
            if (item.id === id) {
                return { ...item, [field]: value };
            }
            return item;
        });
        updateNestedData('skills', updated);
    };

    const handleItemsChange = (id: string, value: string) => {
        // 假设用户用逗号或换行分隔技能
        const arr = value.split(/[\n,，]+/).map(s => s.trim()).filter(Boolean);
        handleChange(id, 'items', arr);
    };

    return (
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 mb-6">
            <div className="flex justify-between items-center mb-4 border-b pb-2">
                <h3 className="text-lg font-semibold text-gray-800">技能特长</h3>
                <button
                    onClick={handleAdd}
                    className="flex items-center text-sm text-blue-600 hover:text-blue-800 transition-colors"
                >
                    <Plus size={16} className="mr-1" /> 添加技能分类
                </button>
            </div>

            {skills.map((item, index) => (
                <div key={item.id} className="mb-6 pb-6 border-b border-gray-100 last:border-0 last:pb-0 last:mb-0 relative">
                    <div className="flex justify-between items-center mb-3">
                        <h4 className="text-md font-medium text-gray-700">技能组 {index + 1}</h4>
                        <button
                            onClick={() => handleRemove(item.id)}
                            className="text-red-500 hover:text-red-700 p-1"
                            title="删除"
                        >
                            <Trash2 size={16} />
                        </button>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="col-span-1">
                            <Input
                                label="技能分类"
                                value={item.category}
                                onChange={(e) => handleChange(item.id, 'category', e.target.value)}
                                placeholder="如：前端框架"
                            />
                        </div>
                        <div className="col-span-1 md:col-span-2">
                            <Textarea
                                label="具体技能（使用逗号或换行分隔）"
                                value={item.items.join(', ')}
                                onChange={(e) => handleItemsChange(item.id, e.target.value)}
                                placeholder="React, Vue3, Tailwind CSS..."
                                rows={2}
                            />
                        </div>
                    </div>
                </div>
            ))}

            {skills.length === 0 && (
                <div className="text-center text-gray-500 py-4 text-sm">暂无技能特长数据，请点击右上角添加。</div>
            )}
        </div>
    );
};
