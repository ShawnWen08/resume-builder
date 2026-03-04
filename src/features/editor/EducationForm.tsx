import React from 'react';
import { useResumeStore } from '../../store/useResumeStore';
import { Input } from '../../components/Input';
import { Textarea } from '../../components/Textarea';
import { Plus, Trash2 } from 'lucide-react';

export const EducationForm: React.FC = () => {
    const { resumeData, updateNestedData } = useResumeStore();
    const { education } = resumeData;

    const handleAdd = () => {
        const newItem = {
            id: `edu-${Date.now()}`,
            school: '',
            degree: '',
            major: '',
            startDate: '',
            endDate: '',
            gpa: '',
            description: '',
        };
        updateNestedData('education', [...education, newItem]);
    };

    const handleRemove = (id: string) => {
        updateNestedData('education', education.filter(item => item.id !== id));
    };

    const handleChange = (id: string, field: string, value: string) => {
        const updated = education.map(item => {
            if (item.id === id) {
                return { ...item, [field]: value };
            }
            return item;
        });
        updateNestedData('education', updated);
    };

    return (
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 mb-6">
            <div className="flex justify-between items-center mb-4 border-b pb-2">
                <h3 className="text-lg font-semibold text-gray-800">教育背景</h3>
                <button
                    onClick={handleAdd}
                    className="flex items-center text-sm text-blue-600 hover:text-blue-800 transition-colors"
                >
                    <Plus size={16} className="mr-1" /> 添加教育背景
                </button>
            </div>

            {education.map((item, index) => (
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
                            label="学校名称"
                            value={item.school}
                            onChange={(e) => handleChange(item.id, 'school', e.target.value)}
                            placeholder="如：北京大学"
                        />
                        <Input
                            label="学历"
                            value={item.degree}
                            onChange={(e) => handleChange(item.id, 'degree', e.target.value)}
                            placeholder="如：硕士"
                        />
                        <Input
                            label="专业"
                            value={item.major}
                            onChange={(e) => handleChange(item.id, 'major', e.target.value)}
                            placeholder="如：计算机科学与技术"
                        />
                        <Input
                            label="成绩/GPA (可选)"
                            value={item.gpa || ''}
                            onChange={(e) => handleChange(item.id, 'gpa', e.target.value)}
                            placeholder="如：3.8/4.0"
                        />
                        <Input
                            label="开始时间"
                            value={item.startDate}
                            onChange={(e) => handleChange(item.id, 'startDate', e.target.value)}
                            placeholder="如：2019-09"
                        />
                        <Input
                            label="结束时间"
                            value={item.endDate}
                            onChange={(e) => handleChange(item.id, 'endDate', e.target.value)}
                            placeholder="如：2022-06 或 至今"
                        />
                        <div className="col-span-1 md:col-span-2">
                            <Textarea
                                label="补充描述 (可选)"
                                value={item.description || ''}
                                onChange={(e) => handleChange(item.id, 'description', e.target.value)}
                                placeholder="主修课程或荣誉奖项等..."
                                rows={2}
                            />
                        </div>
                    </div>
                </div>
            ))}

            {education.length === 0 && (
                <div className="text-center text-gray-500 py-4 text-sm">暂无教育背景数据，请点击右上角添加。</div>
            )}
        </div>
    );
};
