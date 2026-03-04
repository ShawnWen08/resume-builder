import { toPng } from 'html-to-image';
import { saveAs } from 'file-saver';

export const exportToPng = async (elementId: string, fileName: string = 'resume.png') => {
    const node = document.getElementById(elementId);
    if (!node) {
        console.error(`Element with id ${elementId} not found.`);
        return;
    }

    try {
        // 使用更高像素比生成清晰的图片 (2x 或 3x)
        const dataUrl = await toPng(node, { quality: 1, pixelRatio: 3 });
        saveAs(dataUrl, fileName);
    } catch (error) {
        console.error('oops, something went wrong with PNG export!', error);
    }
};
