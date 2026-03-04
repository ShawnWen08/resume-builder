import React, { useRef } from 'react';
import { Upload, X } from 'lucide-react';
import { twMerge } from 'tailwind-merge';

interface ImageUploadProps {
    label: string;
    value?: string;
    onChange: (value: string) => void;
    className?: string;
}

export const ImageUpload: React.FC<ImageUploadProps> = ({ label, value, onChange, className }) => {
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        // 限制图片大小 (例如 2MB)
        if (file.size > 2 * 1024 * 1024) {
            alert('图片大小不能超过 2MB');
            return;
        }

        const reader = new FileReader();
        reader.onloadend = () => {
            onChange(reader.result as string);
        };
        reader.readAsDataURL(file);
    };

    const handleRemove = (e: React.MouseEvent) => {
        e.stopPropagation();
        onChange('');
        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
    };

    return (
        <div className={twMerge('flex flex-col gap-1 w-full', className)}>
            <label className="text-sm font-medium text-gray-700">{label}</label>
            <div
                className="w-24 h-32 border-2 border-dashed border-gray-300 rounded-md overflow-hidden relative cursor-pointer hover:border-blue-500 transition-colors flex items-center justify-center bg-gray-50 flex-shrink-0"
                onClick={() => fileInputRef.current?.click()}
            >
                <input
                    type="file"
                    ref={fileInputRef}
                    className="hidden"
                    accept="image/png, image/jpeg, image/jpg"
                    onChange={handleFileChange}
                />

                {value ? (
                    <>
                        <img src={value} alt="Avatar" className="w-full h-full object-cover" />
                        <div
                            className="absolute top-1 right-1 bg-black/50 hover:bg-black/70 rounded-full p-1 text-white transition-colors"
                            onClick={handleRemove}
                        >
                            <X size={14} />
                        </div>
                    </>
                ) : (
                    <div className="flex flex-col items-center justify-center text-gray-400 gap-2">
                        <Upload size={20} />
                        <span className="text-[10px]">点击上传</span>
                        <span className="text-[8px] text-gray-300">限 2MB</span>
                    </div>
                )}
            </div>
        </div>
    );
};
