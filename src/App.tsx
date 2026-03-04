import { useRef } from 'react';
import { useReactToPrint } from 'react-to-print';
import { useResumeStore } from './store/useResumeStore';
import { Editor } from './features/editor/Editor';
import { ModernTemplate } from './features/templates/modern/ModernTemplate';
import { AcademicTemplate } from './features/templates/academic/AcademicTemplate';
import { ClassicTemplate } from './features/templates/classic/ClassicTemplate';
import { CreativeTemplate } from './features/templates/creative/CreativeTemplate';
import { exportToPng } from './utils/exportPng';
import { exportToWord } from './utils/exportWord';

function App() {
  const { resumeData, resetToDefault } = useResumeStore();
  const printRef = useRef<HTMLDivElement>(null);

  const handlePrint = useReactToPrint({
    contentRef: printRef,
    documentTitle: `${resumeData.personalInfo.name || 'Resume'}_CV`,
  });

  const handleExportPng = () => {
    exportToPng('resume-preview-node', `${resumeData.personalInfo.name || 'Resume'}_CV.png`);
  };

  const handleExportWord = () => {
    exportToWord(resumeData, `${resumeData.personalInfo.name || 'Resume'}_CV.docx`);
  };

  const renderTemplate = () => {
    switch (resumeData.config.templateId) {
      case 'modern':
        return <ModernTemplate />;
      case 'academic':
        return <AcademicTemplate />;
      case 'classic':
        return <ClassicTemplate />;
      case 'creative':
        return <CreativeTemplate />;
      default:
        return <ModernTemplate />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col font-sans">
      {/* 顶部导航栏 */}
      <header className="bg-white shadow relative z-10">
        <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl">📝</span>
            <h1 className="text-xl font-bold text-gray-900 tracking-tight">在线简历生成器</h1>
          </div>
          <div className="flex gap-3">
            <button
              onClick={resetToDefault}
              className="text-sm font-medium text-gray-600 hover:text-gray-900 px-3 py-2 rounded-md transition-colors mr-2"
            >
              重置数据
            </button>
            <button
              onClick={handleExportWord}
              className="bg-gray-800 hover:bg-gray-900 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors shadow-sm"
            >
              导出 Word
            </button>
            <button
              onClick={handleExportPng}
              className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors shadow-sm"
            >
              导出 PNG
            </button>
            <button
              onClick={() => handlePrint()}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors shadow-sm"
            >
              导出 PDF
            </button>
          </div>
        </div>
      </header>

      {/* 主体左右分栏内容区 */}
      <main className="flex-1 flex overflow-hidden">
        {/* 左侧：数据编辑区 */}
        <aside className="w-[800px] border-r border-gray-200 bg-white overflow-y-auto flex-shrink-0 custom-scrollbar">
          <div className="p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-6">📝 简历内容编辑</h2>
            <Editor />
          </div>
        </aside>

        {/* 右侧：实时预览区 */}
        <section className="flex-1 bg-gray-300 overflow-y-auto p-8 flex justify-center custom-scrollbar">
          {/* A4 纸比例的容器 */}
          <div
            id="resume-preview-node"
            ref={printRef}
            className="w-[210mm] min-h-[297mm] bg-white shadow-2xl overflow-hidden flex-shrink-0 relative print:shadow-none mx-auto"
          >
            {renderTemplate()}
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
