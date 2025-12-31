
import React, { useState, useCallback, useRef } from 'react';
import PreviewCanvas from './components/PreviewCanvas';
import Controls from './components/Controls';
import { DEFAULT_SETTINGS } from './constants';
import { GridSettings } from './types';

const App: React.FC = () => {
  const [settings, setSettings] = useState<GridSettings>(DEFAULT_SETTINGS);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const updateSettings = useCallback((newSettings: Partial<GridSettings>) => {
    setSettings(prev => ({ ...prev, ...newSettings }));
  }, []);

  const handleDownload = () => {
    if (!canvasRef.current) return;
    const link = document.createElement('a');
    link.download = `Grid_${settings.resolutionWidth}x${settings.resolutionHeight}.png`;
    link.href = canvasRef.current.toDataURL('image/png');
    link.click();
  };

  return (
    <div className="flex flex-col lg:flex-row h-screen bg-slate-50 text-slate-900 overflow-hidden">
      {/* 侧边控制面板 */}
      <Controls 
        settings={settings} 
        updateSettings={updateSettings} 
        onDownload={handleDownload}
      />

      {/* 主展示区域 */}
      <main className="flex-1 flex flex-col min-w-0 bg-[#f8fafc]">
        <header className="px-8 py-5 flex justify-between items-center bg-white/50 backdrop-blur border-b border-slate-200/60 shadow-sm">
          <h1 className="text-lg font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600">
            网格背景生成工具
          </h1>
          <div className="flex items-center gap-2 px-3 py-1 bg-blue-50 text-blue-500 rounded-full text-[10px] font-bold border border-blue-100 uppercase">
             Live Preview
          </div>
        </header>

        <section className="flex-1 relative flex flex-col overflow-hidden items-center justify-center">
            <PreviewCanvas 
                settings={settings} 
                className="w-full h-full"
                onCanvasReady={(canvas) => (canvasRef.current = canvas)}
            />
        </section>
      </main>
    </div>
  );
};

export default App;
