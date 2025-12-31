
import React from 'react';
import { GridSettings, GridType } from '../types';
import { RESOLUTION_PRESETS, GRID_TYPE_LABELS } from '../constants';

interface ControlsProps {
  settings: GridSettings;
  updateSettings: (newSettings: Partial<GridSettings>) => void;
  onDownload: () => void;
}

const Controls: React.FC<ControlsProps> = ({ 
  settings, 
  updateSettings, 
  onDownload
}) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const val = type === 'checkbox' ? (e.target as HTMLInputElement).checked : 
               type === 'number' ? parseFloat(value) : value;
    updateSettings({ [name]: val });
  };

  return (
    <div className="flex flex-col gap-6 h-full p-6 overflow-y-auto bg-white/70 backdrop-blur-3xl border-r border-white/40 w-full lg:w-[360px] shadow-2xl z-20">
      <div className="flex items-center justify-between mb-2">
        <h2 className="text-lg font-black text-slate-800 flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-blue-500 flex items-center justify-center shadow-lg shadow-blue-500/20">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" /></svg>
            </div>
            画布参数
        </h2>
      </div>

      <div className="space-y-6">
        {/* 自定义分辨率输入 */}
        <div className="space-y-3">
          <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">分辨率 (PX)</label>
          <div className="grid grid-cols-2 gap-2">
            <div className="space-y-1">
              <input 
                type="number" name="resolutionWidth" value={settings.resolutionWidth} 
                onChange={handleChange}
                className="w-full bg-white/50 border border-slate-200 text-slate-700 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500/20 outline-none"
                placeholder="宽"
              />
            </div>
            <div className="space-y-1">
              <input 
                type="number" name="resolutionHeight" value={settings.resolutionHeight} 
                onChange={handleChange}
                className="w-full bg-white/50 border border-slate-200 text-slate-700 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500/20 outline-none"
                placeholder="高"
              />
            </div>
          </div>
          <select 
            className="w-full bg-slate-50 border border-slate-200 text-slate-500 rounded-lg px-3 py-1.5 outline-none text-[11px] appearance-none cursor-pointer"
            onChange={(e) => {
                const preset = RESOLUTION_PRESETS.find(p => p.name === e.target.value);
                if (preset) updateSettings({ resolutionWidth: preset.width, resolutionHeight: preset.height });
            }}
          >
            <option value="">快速预设</option>
            {RESOLUTION_PRESETS.map(p => (
              <option key={p.name} value={p.name}>{p.name} ({p.width}x{p.height})</option>
            ))}
          </select>
        </div>

        {/* 样式选择 */}
        <div className="space-y-2">
          <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">网格样式</label>
          <div className="grid grid-cols-2 gap-2">
            {Object.values(GridType).map(type => (
              <button
                key={type}
                onClick={() => updateSettings({ gridType: type })}
                className={`px-2 py-2 rounded-xl text-[11px] font-bold transition-all border ${
                  settings.gridType === type 
                  ? 'bg-blue-500 border-blue-400 text-white shadow-lg shadow-blue-500/10' 
                  : 'bg-white/40 border-slate-100 text-slate-400 hover:border-slate-200'
                }`}
              >
                {GRID_TYPE_LABELS[type]}
              </button>
            ))}
          </div>
        </div>

        {/* 核心控制滑块 */}
        <div className="space-y-4 pt-4 border-t border-slate-100/50">
          <div className="space-y-1.5">
            <div className="flex justify-between items-center">
              <label className="text-xs font-bold text-slate-600">间距大小</label>
              <span className="text-[10px] text-blue-500 font-mono font-bold">{settings.spacing}</span>
            </div>
            <input 
              type="range" name="spacing" min="5" max="300" step="1"
              value={settings.spacing} onChange={handleChange}
              className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-blue-500"
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex justify-between items-center">
              <label className="text-xs font-bold text-slate-600">线条粗细</label>
              <span className="text-[10px] text-blue-500 font-mono font-bold">{settings.lineWidth}</span>
            </div>
            <input 
              type="range" name="lineWidth" min="0.5" max="20" step="0.5"
              value={settings.lineWidth} onChange={handleChange}
              className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-blue-500"
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex justify-between items-center">
              <label className="text-xs font-bold text-slate-600">全局透明</label>
              <span className="text-[10px] text-blue-500 font-mono font-bold">{(settings.opacity * 100).toFixed(0)}%</span>
            </div>
            <input 
              type="range" name="opacity" min="0" max="1" step="0.01"
              value={settings.opacity} onChange={handleChange}
              className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-blue-500"
            />
          </div>
        </div>

        {/* 视觉效果 */}
        <div className="space-y-4 pt-4 border-t border-slate-100/50">
            <label className="flex items-center gap-3 cursor-pointer group">
                <input 
                    type="checkbox" name="edgeFade" 
                    checked={settings.edgeFade} 
                    onChange={handleChange}
                    className="w-5 h-5 rounded-lg border-slate-200 text-blue-500 focus:ring-blue-500 transition-all cursor-pointer"
                />
                <span className="text-xs font-bold text-slate-700 group-hover:text-blue-600 transition-colors">边缘渐隐效果</span>
            </label>
            
            {settings.edgeFade && (
                <div className="space-y-2 pl-4 border-l-2 border-blue-500/20 animate-in fade-in duration-300">
                    <input 
                        type="range" name="edgeFadeStrength" min="0" max="1" step="0.01"
                        value={settings.edgeFadeStrength} onChange={handleChange}
                        className="w-full h-1 bg-slate-100 accent-blue-400"
                    />
                </div>
            )}
        </div>

        {/* 颜色选择 */}
        <div className="grid grid-cols-2 gap-3 pt-4 border-t border-slate-100/50">
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-slate-400 uppercase">网格颜色</label>
            <input type="color" name="lineColor" value={settings.lineColor} onChange={handleChange} className="w-full h-8 rounded border-none bg-transparent cursor-pointer" />
          </div>
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-slate-400 uppercase">背景颜色</label>
            <input type="color" name="backgroundColor" value={settings.backgroundColor} onChange={handleChange} className="w-full h-8 rounded border-none bg-transparent cursor-pointer" />
          </div>
        </div>
      </div>

      <div className="mt-auto pt-6 border-t border-slate-100">
        <button 
          onClick={onDownload}
          className="w-full flex items-center justify-center gap-2 py-4 bg-slate-900 text-white hover:bg-black rounded-2xl font-black text-sm transition-all shadow-lg active:scale-[0.97]"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
          保存图片
        </button>
      </div>
    </div>
  );
};

export default Controls;
