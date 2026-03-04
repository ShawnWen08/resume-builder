import React from 'react';
import { useResumeStore } from '../../store/useResumeStore';
import { Input } from '../../components/Input';
import { Textarea } from '../../components/Textarea';
import { ImageUpload } from '../../components/ImageUpload';

export const PersonalInfoForm: React.FC = () => {
    const { resumeData, updateNestedData } = useResumeStore();
    const { personalInfo } = resumeData;

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        updateNestedData('personalInfo', {
            ...personalInfo,
            [name]: value,
        });
    };

    return (
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 mb-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4 border-b pb-2">基本信息</h3>

            <div className="flex flex-col md:flex-row gap-6 mb-4">
                <div className="flex justify-center md:justify-start">
                    <ImageUpload
                        label="简历照片 (可选)"
                        value={personalInfo.avatar || ''}
                        onChange={(base64) => updateNestedData('personalInfo', { ...personalInfo, avatar: base64 })}
                    />
                </div>

                <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input
                        label="姓名"
                        name="name"
                        value={personalInfo.name}
                        onChange={handleChange}
                        placeholder="请输入姓名"
                    />
                    <Input
                        label="求职意向/职位"
                        name="jobTitle"
                        value={personalInfo.jobTitle}
                        onChange={handleChange}
                        placeholder="例如：高级前端工程师"
                    />
                    <Input
                        label="联系电话"
                        name="phone"
                        value={personalInfo.phone}
                        onChange={handleChange}
                        placeholder="如：138-1234-5678"
                    />
                    <Input
                        label="电子邮箱"
                        name="email"
                        type="email"
                        value={personalInfo.email}
                        onChange={handleChange}
                        placeholder="如：example@email.com"
                    />
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                    label="所在城市"
                    name="location"
                    value={personalInfo.location}
                    onChange={handleChange}
                    placeholder="如：北京"
                />
                <Input
                    label="个人主页/Github (可选)"
                    name="website"
                    value={personalInfo.website || ''}
                    onChange={handleChange}
                    placeholder="如：https://github.com/..."
                />
                <div className="col-span-1 md:col-span-2">
                    <Textarea
                        label="个人简介 (可选)"
                        name="summary"
                        value={personalInfo.summary || ''}
                        onChange={handleChange}
                        placeholder="用一两段话简要介绍您的核心优势与背景..."
                        rows={3}
                    />
                </div>
            </div>
        </div>
    );
};
