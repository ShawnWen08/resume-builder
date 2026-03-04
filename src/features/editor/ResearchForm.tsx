import React from 'react';
import { useResumeStore } from '../../store/useResumeStore';
import { Input } from '../../components/Input';
import { Textarea } from '../../components/Textarea';
import { Plus, Trash2 } from 'lucide-react';

export const ResearchForm: React.FC = () => {
    const { resumeData, updateNestedData } = useResumeStore();
    const { researchAndPublications } = resumeData;

    const handleAdd = () => {
        const newItem = {
            id: `pub-${Date.now()}`,
            title: '',
            publisher: '',
            date: '',
            authors: '',
            url: '',
            description: '',
        };
        updateNestedData('researchAndPublications', [...researchAndPublications, newItem]);
    };

    const handleRemove = (id: string) => {
        updateNestedData('researchAndPublications', researchAndPublications.filter(item => item.id !== id));
    };

    const handleChange = (id: string, field: string, value: string) => {
        const updated = researchAndPublications.map(item => {
            if (item.id === id) {
                return { ...item, [field]: value };
            }
            return item;
        });
        updateNestedData('researchAndPublications', updated);
    };

    return (
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 mb-6">
            <div className="flex justify-between items-center mb-4 border-b pb-2">
                <h3 className="text-lg font-semibold text-gray-800">学术/科研成果</h3>
                <button
                    onClick={handleAdd}
                    className="flex items-center text-sm text-blue-600 hover:text-blue-800 transition-colors"
                >
                    <Plus size={16} className="mr-1" /> 添加科研成果
                </button>
            </div>

            {researchAndPublications.map((item, index) => (
                <div key={item.id} className="mb-6 pb-6 border-b border-gray-100 last:border-0 last:pb-0 last:mb-0 relative">
                    <div className="flex justify-between items-center mb-3">
                        <h4 className="text-md font-medium text-gray-700">成果 {index + 1}</h4>
                        <button
                            onClick={() => handleRemove(item.id)}
                            className="text-red-500 hover:text-red-700 p-1"
                            title="删除"
                        >
                            <Trash2 size={16} />
                        </button>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="col-span-1 md:col-span-2">
                            <Input
                                label="论文/专利/课题名称"
                                value={item.title}
                                onChange={(e) => handleChange(item.id, 'title', e.target.value)}
                                placeholder="如：一种基于深度学习的图像优化算法"
                            />
                        </div>
                        <Input
                            label="发表期刊/会议/授予机构"
                            value={item.publisher}
                            onChange={(e) => handleChange(item.id, 'publisher', e.target.value)}
                            placeholder="如：CVPR"
                        />
                        <Input
                            label="发表/授予时间"
                            value={item.date}
                            onChange={(e) => handleChange(item.id, 'date', e.target.value)}
                            placeholder="如：2021-08"
                        />
                        <div className="col-span-1 md:col-span-2">
                            <Input
                                label="作者列表"
                                value={item.authors}
                                onChange={(e) => handleChange(item.id, 'authors', e.target.value)}
                                placeholder="如：张三, 李四, 王五（可加粗自己名字，如：**张三**, 李四）"
                            />
                        </div>
                        <div className="col-span-1 md:col-span-2">
                            <Input
                                label="链接或 DOI (可选)"
                                value={item.url || ''}
                                onChange={(e) => handleChange(item.id, 'url', e.target.value)}
                                placeholder="https://doi.org/..."
                            />
                        </div>
                        <div className="col-span-1 md:col-span-2 mt-2">
                            <Textarea
                                label="摘要或补充说明 (可选)"
                                value={item.description || ''}
                                onChange={(e) => handleChange(item.id, 'description', e.target.value)}
                                placeholder="简短的摘要说明..."
                                rows={2}
                            />
                        </div>
                    </div>
                </div>
            ))}

            {researchAndPublications.length === 0 && (
                <div className="text-center text-gray-500 py-4 text-sm">暂无科研成果数据，请点击右上角添加。</div>
            )}
        </div>
    );
};
