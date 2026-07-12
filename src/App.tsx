import React, { useState, useRef } from 'react';
import { Plus, Trash2, Download, Image as ImageIcon, X } from 'lucide-react';
import html2canvas from 'html2canvas';
import { ScheduleRow, initialRows, themes, ThemeConfig, DayKey } from './types';

export default function App() {
  const [currentTheme, setCurrentTheme] = useState<ThemeConfig>(themes[0]);
  const [rows, setRows] = useState<ScheduleRow[]>(initialRows);
  const [title, setTitle] = useState('🌟 宝贝的一周奇妙计划 🌟');
  const [isGenerating, setIsGenerating] = useState(false);
  const [avatars, setAvatars] = useState<(string | null)[]>([null, null, null, null]);
  const [activeSlot, setActiveSlot] = useState<number | null>(null);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const printRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && activeSlot !== null) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setAvatars(prev => {
          const newAvatars = [...prev];
          newAvatars[activeSlot] = event.target?.result as string;
          return newAvatars;
        });
        setActiveSlot(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const removeAvatar = (index: number) => {
    setAvatars(prev => {
      const newAvatars = [...prev];
      newAvatars[index] = null;
      return newAvatars;
    });
  };

  const updateRow = (id: string, field: keyof ScheduleRow, value: string) => {
    setRows(rows.map(row => row.id === id ? { ...row, [field]: value } : row));
  };

  const deleteRow = (id: string) => {
    setRows(rows.filter(row => row.id !== id));
  };

  const addRow = () => {
    const newRow: ScheduleRow = {
      id: Date.now().toString(),
      time: '新时段\nPeriod',
      timeRange: '00:00\n00:00',
      mon: '', tue: '', wed: '', thu: '', fri: '', sat: '', sun: ''
    };
    setRows([...rows, newRow]);
  };

  const handleSaveImage = async () => {
    if (!printRef.current) return;
    setIsGenerating(true);
    
    try {
      // Temporarily hide elements with 'no-print' class within the container just to be safe
      const canvas = await html2canvas(printRef.current, {
        scale: 2, // Higher resolution for printing
        useCORS: true,
        backgroundColor: '#ffffff',
        ignoreElements: (element) => {
          return element.classList.contains('no-print');
        }
      });
      
      const image = canvas.toDataURL('image/png');
      setGeneratedImage(image);
      
      // Try auto-download (might be blocked in iframe)
      const link = document.createElement('a');
      link.href = image;
      link.download = 'kids-weekly-schedule.png';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (error) {
      console.error('Error generating image:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  const renderAvatarSlot = (index: number) => {
    const url = avatars[index];
    if (!url) {
      return (
        <div key={index} className="relative group shrink-0 no-print">
          <div
            onClick={() => { setActiveSlot(index); fileInputRef.current?.click(); }}
            className={`w-20 h-20 sm:w-24 sm:h-24 rounded-full border-[4px] ${currentTheme.avatarBorder} flex items-center justify-center overflow-hidden cursor-pointer shadow-sm transition-transform hover:scale-105 ${currentTheme.avatarBg} ${currentTheme.avatarText} border-dashed`}
          >
            <div className="flex flex-col items-center">
              <ImageIcon size={24} className="mb-1 opacity-70" />
              <span className="text-[10px] sm:text-xs font-bold opacity-80">添加头像</span>
            </div>
          </div>
        </div>
      );
    }

    return (
      <div key={index} className="relative group shrink-0">
        <div className={`w-20 h-20 sm:w-24 sm:h-24 rounded-full border-[4px] ${currentTheme.avatarBorder} flex items-center justify-center overflow-hidden bg-white shadow-sm transition-transform hover:scale-105`}>
          <img src={url} alt={`Avatar ${index + 1}`} className="w-full h-full object-cover" />
        </div>
        <button
          onClick={() => removeAvatar(index)}
          className="absolute -top-2 -right-2 bg-white border-2 border-stone-200 text-stone-500 rounded-full p-1.5 opacity-0 group-hover:opacity-100 transition-opacity no-print shadow-sm hover:bg-stone-50 z-10"
          title="移除头像 (Remove Avatar)"
        >
          <Trash2 size={14} />
        </button>
      </div>
    );
  };

  return (
    <div className={`min-h-screen ${currentTheme.pageBg} py-8 kid-font text-stone-700 transition-colors duration-500`}>
      {/* Floating Action Bar */}
      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 bg-white px-4 sm:px-6 py-3 rounded-full shadow-xl border border-stone-200 flex flex-wrap justify-center sm:flex-nowrap items-center gap-2 sm:gap-4 z-50 no-print">
        <div className="flex gap-2">
          {themes.map(theme => (
            <button
              key={theme.id}
              onClick={() => setCurrentTheme(theme)}
              className={`w-10 h-10 rounded-full flex items-center justify-center text-lg transition-transform hover:scale-110 shadow-sm border-2 ${currentTheme.id === theme.id ? 'border-stone-400 scale-110' : 'border-transparent bg-stone-50 hover:bg-stone-100'}`}
              title={theme.name}
            >
              {theme.icon}
            </button>
          ))}
        </div>
        <div className="w-px h-6 bg-stone-200 hidden sm:block"></div>
        <button
          onClick={addRow}
          className="flex items-center gap-2 px-4 py-2.5 bg-stone-100 text-stone-700 rounded-full font-bold hover:bg-stone-200 transition-colors shadow-sm"
        >
          <Plus size={20} className="hidden sm:block" />
          <span className="text-sm sm:text-base">添加行</span>
        </button>
        <button
          onClick={handleSaveImage}
          disabled={isGenerating}
          className={`flex items-center gap-2 px-4 py-2.5 bg-stone-800 text-white rounded-full font-bold transition-colors shadow-sm ${isGenerating ? 'opacity-70 cursor-not-allowed' : 'hover:bg-stone-900'}`}
        >
          <Download size={20} className="hidden sm:block" />
          <span className="text-sm sm:text-base">{isGenerating ? '生成中...' : '保存图片'}</span>
        </button>
      </div>

      {/* A4 Landscape Paper Container */}
      <div ref={printRef} className={`a4-landscape relative bg-white rounded-3xl overflow-hidden border-8 border-dashed ${currentTheme.containerBorder} transition-colors duration-500`}>
        
        {/* Decorative corner circles */}
        <div className={`absolute -top-6 -left-6 w-20 h-20 rounded-full opacity-40 transition-colors duration-500 ${currentTheme.decors[0]}`}></div>
        <div className={`absolute -bottom-10 -right-10 w-32 h-32 rounded-full opacity-40 transition-colors duration-500 ${currentTheme.decors[1]}`}></div>
        <div className={`absolute top-10 -right-6 w-16 h-16 rounded-full opacity-40 transition-colors duration-500 ${currentTheme.decors[2]}`}></div>
        <div className={`absolute bottom-20 -left-8 w-24 h-24 rounded-full opacity-30 transition-colors duration-500 ${currentTheme.decors[3]}`}></div>

        {/* Header */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-4 relative z-10 w-full px-4">
          
          {/* Left Avatars */}
          <div className="flex items-center gap-3 w-full sm:w-[220px] justify-center sm:justify-start">
            {[0, 1].map(index => renderAvatarSlot(index))}
          </div>

          <div className="flex-1 max-w-3xl">
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className={`text-4xl sm:text-5xl font-black text-center w-full bg-transparent border-none focus:outline-none focus:ring-4 focus:ring-stone-200 rounded-2xl py-2 ${currentTheme.titleColor} transition-colors duration-500`}
              placeholder="Schedule Title"
            />
          </div>

          {/* Right Avatars */}
          <div className="flex items-center gap-3 w-full sm:w-[220px] justify-center sm:justify-end">
            {[2, 3].map(index => renderAvatarSlot(index))}
          </div>
          
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleImageUpload}
            onClick={(e) => (e.currentTarget.value = '')}
            accept="image/*"
            className="hidden"
          />
        </div>

        {/* Weekly Grid */}
        <div className="relative z-10 flex-1 flex flex-col gap-3">
          
          {/* Header Row */}
          <div className="flex gap-3">
            <div className="w-28 shrink-0 flex flex-col items-center justify-center">
              <span className="font-bold text-stone-400 text-lg">时间安排</span>
              <span className="font-bold text-stone-400 text-sm opacity-70">Time</span>
            </div>
            {currentTheme.dayColors.map(col => (
              <div key={col.key} className={`flex-1 rounded-2xl ${col.bg} ${col.border} border-[3px] py-2 flex flex-col items-center justify-center shadow-sm transition-colors duration-500`}>
                <span className={`font-black text-xl ${col.text} transition-colors duration-500`}>{col.label.split(' ')[0]}</span>
                <span className={`font-bold text-xs opacity-70 ${col.text} transition-colors duration-500`}>{col.label.split(' ')[1]}</span>
              </div>
            ))}
          </div>

          {/* Schedule Rows */}
          {rows.map((row) => (
            <div key={row.id} className="flex-1 flex gap-3 group relative min-h-0">
              
              {/* Row Delete Button (Hidden on Print) */}
              <div className="absolute -left-12 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 no-print transition-opacity z-20">
                <button
                  onClick={() => deleteRow(row.id)}
                  className="bg-white border-2 border-red-200 text-red-500 rounded-full p-2 shadow-sm hover:bg-red-50 hover:scale-110 transition-transform"
                  title="删除行 (Delete Row)"
                >
                  <Trash2 size={18} />
                </button>
              </div>

              {/* Combined Time Column */}
              <div className={`w-28 shrink-0 flex flex-col ${currentTheme.timeColBg} rounded-2xl border-[3px] ${currentTheme.timeColBorder} p-2 shadow-sm relative focus-within:ring-4 focus-within:ring-stone-200 transition-all duration-500`}>
                <textarea
                  value={row.time}
                  onChange={(e) => updateRow(row.id, 'time', e.target.value)}
                  className={`w-full text-center font-bold ${currentTheme.timeText} bg-transparent resize-none focus:outline-none rounded-xl text-[14px] leading-tight mb-1 transition-colors duration-500`}
                  placeholder="Period"
                  rows={2}
                />
                <textarea
                  value={row.timeRange}
                  onChange={(e) => updateRow(row.id, 'timeRange', e.target.value)}
                  className={`flex-1 w-full text-center font-bold ${currentTheme.timeRangeText} bg-transparent resize-none focus:outline-none rounded-xl text-[15px] leading-tight transition-colors duration-500`}
                  placeholder="08:00 - 09:00"
                />
              </div>

              {/* Day Columns */}
              {currentTheme.dayColors.map(col => (
                <div key={col.key} className={`flex-1 flex flex-col rounded-2xl ${col.bg} bg-opacity-30 ${col.border} border-[3px] p-2 shadow-sm focus-within:ring-4 focus-within:ring-stone-200 transition-all duration-500`}>
                  <textarea
                    value={row[col.key as DayKey]}
                    onChange={(e) => updateRow(row.id, col.key as DayKey, e.target.value)}
                    className={`flex-1 w-full h-full bg-transparent resize-none focus:outline-none font-bold text-center leading-snug ${col.text} text-opacity-90 placeholder:text-opacity-40 text-[15px] pt-2 transition-colors duration-500`}
                    placeholder="📝..."
                  />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Image Preview Modal */}
      {generatedImage && (
        <div className="fixed inset-0 z-[100] bg-black/80 flex items-center justify-center p-4 sm:p-8 backdrop-blur-sm no-print">
          <div className="bg-white rounded-3xl p-6 max-w-6xl w-full max-h-full flex flex-col shadow-2xl">
            <div className="flex justify-between items-center mb-4">
              <div>
                <h3 className="text-xl font-bold text-stone-800">图片已生成！(Image Generated)</h3>
                <p className="text-stone-500 text-sm mt-1">
                  由于预览页面的安全限制，浏览器可能无法自动下载。<br/>
                  请<strong className="text-rose-500">右键点击（手机端长按）</strong>下方图片，选择“图片另存为 / 存储图像”。<br/>
                  或者，您可以点击右上角的 <strong className="text-indigo-500">"在新标签页中打开" (右上角带有箭头的方形图标)</strong>，在那里面下载功能就可以正常使用了。
                </p>
              </div>
              <button 
                onClick={() => setGeneratedImage(null)}
                className="p-2 hover:bg-stone-100 rounded-full transition-colors"
              >
                <X size={24} className="text-stone-500" />
              </button>
            </div>
            
            <div className="flex-1 overflow-auto bg-stone-100 rounded-2xl border-4 border-stone-200">
              <img 
                src={generatedImage} 
                alt="Generated Schedule" 
                className="w-full h-auto object-contain"
              />
            </div>
            
            <div className="mt-4 flex justify-end">
              <button
                onClick={() => {
                  const link = document.createElement('a');
                  link.href = generatedImage;
                  link.download = 'kids-weekly-schedule.png';
                  document.body.appendChild(link);
                  link.click();
                  document.body.removeChild(link);
                }}
                className="flex items-center gap-2 px-6 py-3 bg-rose-500 text-white rounded-full font-bold hover:bg-rose-600 transition-colors shadow-sm"
              >
                <Download size={20} />
                <span>重试下载 (Retry Download)</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
