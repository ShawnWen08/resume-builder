import React from 'react';
import { useResumeStore } from '../../store/useResumeStore';
import { Input } from '../../components/Input';
import { Textarea } from '../../components/Textarea';
import { Plus, Trash2 } from 'lucide-react';

export const ProjectsForm: React.FC = () => {
    const { resumeData, updateNestedData } = useResumeStore();
    const { projects } = resumeData;

    const handleAdd = () => {
        const newItem = {
            id: `proj-${Date.now()}`,
            name: '',
            role: '',
            startDate: '',
            endDate: '',
            url: '',
            description: [''],
        };
        updateNestedData('projects', [...projects, newItem]);
    };

    const handleRemove = (id: string) => {
        updateNestedData('projects', projects.filter(item => item.id !== id));
    };

    const handleChange = (id: string, field: string, value: string | string[]) => {
        const updated = projects.map(item => {
            if (item.id === id) {
                return { ...item, [field]: value };
            }
            return item;
        });
        updateNestedData('projects', updated);
    };

    const handleDescriptionChange = (id: string, value: string) => {
        const arr = value.split('\n');
        handleChange(id, 'description', arr);
    };

    return (
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 mb-6">
            <div className="flex justify-between items-center mb-4 border-b pb-2">
                <h3 className="text-lg font-semibold text-gray-800">项目经历</h3>
                <button
                    onClick={handleAdd}
                    className="flex items-center text-sm text-blue-600 hover:text-blue-800 transition-colors"
                >
                    <Plus size={16} className="mr-1" /> 添加项目
                </button>
            </div>

            {projects.map((item, index) => (
                <div key={item.id} className="mb-6 pb-6 border-b border-gray-100 last:border-0 last:pb-0 last:mb-0 relative">
                    <div className="flex justify-between items-center mb-3">
                        <h4 className="text-md font-medium text-gray-700">项目 {index + 1}</h4>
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
                            label="项目名称"
                            value={item.name}
                            onChange={(e) => handleChange(item.id, 'name', e.target.value)}
                            placeholder="如：在线简历生成器"
                        />
                        <Input
                            label="担任角色"
                            value={item.role}
                            onChange={(e) => handleChange(item.id, 'role', e.target.value)}
                            placeholder="如：全栈开发"
                        />
                        <Input
                            label="开始时间"
                            value={item.startDate}
                            onChange={(e) => handleChange(item.id, 'startDate', e.target.value)}
                            placeholder="如：2023-01"
                        />
                        <Input
                            label="结束时间"
                            value={item.endDate}
                            onChange={(e) => handleChange(item.id, 'endDate', e.target.value)}
                            placeholder="如：2023-04 或 至今"
                        />
                        <div className="col-span-1 md:col-span-2">
                            <Input
                                label="项目链接 (可选)"
                                value={item.url || ''}
                                onChange={(e) => handleChange(item.id, 'url', e.target.value)}
                                placeholder="https://..."
                            />
                        </div>
                        <div className="col-span-1 md:col-span-2 mt-2">
                            <Textarea
                                label="项目描述与核心产出（每行一条）"
                                value={item.description.join('\n')}
                                onChange={(e) => handleDescriptionChange(item.id, e.target.value)}
                                placeholder="1. 使用 React 构建了前端界面...&#10;2. 实现了 PDF 导出功能..."
                                rows={3}
                            />
                        </div>
                    </div>
                </div>
            ))}

            {projects.length === 0 && (
                <div className="text-center text-gray-500 py-4 text-sm">暂无项目经历数据，请点击右上角添加。</div>
            )}
        </div>
    );
};
