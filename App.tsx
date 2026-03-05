import React, { useState, useRef } from 'react';
import { SlideData, ContentItem, AppTheme } from './types';
import { INITIAL_SLIDE, THEMES } from './constants';
import { generateSlideContent } from './geminiService';
import SlidePreview from './components/SlidePreview';
import { ICONS } from './constants';
import html2canvas from 'html2canvas';

type TabType = 'ai' | 'text' | 'design' | 'custom';

const App: React.FC = () => {
  const [slides, setSlides] = useState<SlideData[]>([{ ...INITIAL_SLIDE }]);
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [aiPrompt, setAiPrompt] = useState('');
  const [zoom, setZoom] = useState(0.75);
  const [activeTab, setActiveTab] = useState<TabType>('design');
  const [customCss, setCustomCss] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const currentSlide = slides[currentSlideIndex];

  const updateSlide = (newData: Partial<SlideData>) => {
    const newSlides = [...slides];
    newSlides[currentSlideIndex] = { ...currentSlide, ...newData };
    setSlides(newSlides);
  };

  const updateTheme = (newTheme: Partial<AppTheme>) => {
    updateSlide({ theme: { ...currentSlide.theme, ...newTheme } });
  };

  const updateItem = (itemId: string, newData: Partial<ContentItem>) => {
    const newItems = currentSlide.items.map(item =>
      item.id === itemId ? { ...item, ...newData } : item
    );
    updateSlide({ items: newItems });
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => updateSlide({ logo: reader.result as string });
      reader.readAsDataURL(file);
    }
  };

  const handleAiGenerate = async () => {
    if (!aiPrompt.trim()) return;
    setIsGenerating(true);
    try {
      const result = await generateSlideContent(aiPrompt);
      const newSlide: SlideData = {
        ...currentSlide,
        id: Date.now().toString(),
        mainTitle: result.mainTitle,
        subTitle: result.subTitle,
        sectionTitle: result.sectionTitle,
        items: result.items.map((it: any, i: number) => ({
          ...it,
          id: `ai-${Date.now()}-${i}`,
          points: it.points.slice(0, 2)
        }))
      };
      setSlides(prev => [...prev, newSlide]);
      setCurrentSlideIndex(slides.length);
      setAiPrompt('');
      setActiveTab('text');
    } catch (error) {
      console.error("AI Generation Error", error);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleDownload = async () => {
    const element = document.getElementById('slide-container');
    if (!element) return;

    setIsDownloading(true);
    try {
      await document.fonts.ready;

      const clone = element.cloneNode(true) as HTMLElement;
      clone.style.transform = 'none';
      clone.style.position = 'fixed';
      clone.style.top = '-9999px';
      clone.style.left = '-9999px';
      (clone.style as any).zoom = '1';
      document.body.appendChild(clone);

      await new Promise(resolve => setTimeout(resolve, 500));

      const canvas = await html2canvas(clone, {
        scale: 3,
        useCORS: true,
        backgroundColor: currentSlide.theme.background,
        logging: false,
        letterRendering: true,
        allowTaint: true
      });

      document.body.removeChild(clone);

      const dataUrl = canvas.toDataURL('image/png', 1.0);
      const link = document.createElement('a');
      link.download = `MinistryOfSport-${Date.now()}.png`;
      link.href = dataUrl;
      link.click();
    } catch (error) {
      console.error("Download Error", error);
      alert('حدث خطأ أثناء محاولة حفظ الصورة. يرجى التأكد من اتصال الإنترنت والمحاولة مرة أخرى.');
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div className="app">
      {/* Sidebar */}
      <aside className="sidebar">
        {/* Navigation Tabs */}
        <div className="sidebar__nav">
          {[
            { id: 'ai', icon: '✨', label: 'الذكاء' },
            { id: 'text', icon: '📝', label: 'المحتوى' },
            { id: 'design', icon: '🎨', label: 'المظهر' },
            { id: 'custom', icon: '⚙️', label: 'متقدم' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as TabType)}
              className={`sidebar__nav-item ${activeTab === tab.id ? 'sidebar__nav-item--active' : ''}`}
            >
              <span className="sidebar__nav-icon">{tab.icon}</span>
              <span className="sidebar__nav-label">{tab.label}</span>
            </button>
          ))}
        </div>

        <div className="sidebar__content custom-scrollbar">
          <div className="sidebar__content-inner">
            {activeTab === 'design' && (
              <div className="animate-in fade-in slide-in-from-right-2 duration-300">
                {/* Ready Themes Grid */}
                <section className="section">
                  <h3 className="section__title">الثيمات الجاهزة</h3>
                  <div className="theme-grid">
                    {THEMES.map(theme => (
                      <button
                        key={theme.id}
                        onClick={() => updateSlide({ theme })}
                        className={`theme-card ${currentSlide.theme.id === theme.id ? 'theme-card--active' : ''}`}
                      >
                        <div className="theme-card__colors">
                          <div className="theme-card__color-dot" style={{ backgroundColor: theme.primary }}></div>
                          <div className="theme-card__color-dot" style={{ backgroundColor: theme.secondary }}></div>
                          <span className="theme-card__name">{theme.name}</span>
                        </div>
                        <div className="theme-card__preview">
                          <div className="theme-card__preview-bar" style={{ width: '40%', backgroundColor: theme.primary }}></div>
                          <div className="theme-card__preview-bar" style={{ width: '30%', backgroundColor: theme.secondary }}></div>
                        </div>
                      </button>
                    ))}
                  </div>
                </section>

                {/* Custom Color Pickers */}
                <section className="section">
                  <h3 className="section__title">تخصيص الألوان</h3>
                  <div className="color-picker-grid">
                    {[
                      { key: 'primary', label: 'الأساسي' },
                      { key: 'secondary', label: 'الثانوي' },
                      { key: 'background', label: 'الخلفية' },
                      { key: 'text', label: 'النصوص' }
                    ].map(color => (
                      <div key={color.key} className="color-picker">
                        <label className="color-picker__label">{color.label}</label>
                        <div className="color-picker__input-wrapper">
                          <input
                            type="color"
                            value={(currentSlide.theme as any)[color.key]}
                            onChange={(e) => updateTheme({ [color.key]: e.target.value })}
                            className="color-picker__input"
                          />
                          <span className="color-picker__value">{(currentSlide.theme as any)[color.key]}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Logo Section */}
                <section className="section">
                  <h3 className="section__title">هوية العلامة التجارية</h3>
                  
                  {/* Logo Selection Grid */}
                  <div className="logo-grid">
                    {[
                      { id: 'logo-1', src: '/logooo/logo-1.png', name: 'شعار 1' },
                      { id: 'logo-2', src: '/logooo/logo-2.png', name: 'شعار 2' },
                      { id: 'logo-3', src: '/logooo/logo-3.png', name: 'شعار 3' },
                      { id: 'logo-4', src: '/logooo/logo-4.png', name: 'شعار 4' }
                    ].map(logoOption => (
                      <button
                        key={logoOption.id}
                        onClick={() => updateSlide({ logo: logoOption.src })}
                        className={`logo-option ${currentSlide.logo === logoOption.src ? 'logo-option--selected' : ''}`}
                      >
                        <img src={logoOption.src} alt={logoOption.name} className="logo-option__image" />
                        <span className="logo-option__name">{logoOption.name}</span>
                      </button>
                    ))}
                  </div>

                  {/* Custom Logo Upload */}
                  <div className="logo-divider">
                    <span>أو</span>
                  </div>
                  
                  <div
                    onClick={() => fileInputRef.current?.click()}
                    className="logo-upload"
                  >
                    <input type="file" ref={fileInputRef} className="logo-upload__input" accept="image/*" onChange={handleLogoUpload} />
                    {currentSlide.logo && !currentSlide.logo.includes('/logooo/') ? (
                      <img src={currentSlide.logo} className="logo-upload__preview" alt="logo" />
                    ) : (
                      <div className="logo-upload__placeholder">
                        <span className="logo-upload__icon">📁</span>
                        <span className="logo-upload__text">رفع شعار مخصص</span>
                      </div>
                    )}
                  </div>

                  {/* Remove Logo Button */}
                  {currentSlide.logo && (
                    <button
                      onClick={() => updateSlide({ logo: '' })}
                      className="logo-remove-button"
                    >
                      <span>🗑️</span> إزالة الشعار
                    </button>
                  )}
                </section>
              </div>
            )}

            {activeTab === 'text' && (
              <div className="animate-in fade-in slide-in-from-right-2 duration-300">
                <section className="content-section">
                  <h3 className="section__title">العناوين الرئيسية</h3>
                  <div className="space-y-3">
                    <input
                      className="input input--title"
                      value={currentSlide.mainTitle}
                      onChange={(e) => updateSlide({ mainTitle: e.target.value })}
                    />
                    <input
                      className="input input--subtitle"
                      value={currentSlide.subTitle}
                      onChange={(e) => updateSlide({ subTitle: e.target.value })}
                    />
                  </div>
                </section>

                <section className="content-section">
                  <h3 className="section__title">محتوى الأقسام</h3>
                  <div className="content-section__items">
                    {currentSlide.items.map((item, idx) => (
                      <div key={item.id} className="content-item">
                        <input
                          className="input input--section-title"
                          value={item.title}
                          onChange={(e) => updateItem(item.id, { title: e.target.value })}
                        />
                        <div className="content-item__points">
                          {item.points.map((p, pi) => (
                            <input
                              key={pi}
                              className="input input--point"
                              value={p}
                              onChange={(e) => {
                                const newPoints = [...item.points];
                                newPoints[pi] = e.target.value;
                                updateItem(item.id, { points: newPoints });
                              }}
                            />
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              </div>
            )}

            {activeTab === 'ai' && (
              <div className="ai-tab">
                <h3 className="section__title" style={{ color: '#10b981' }}>توليد محتوى ذكي</h3>
                <div className="ai-tab__prompt-wrapper">
                  <textarea
                    className="ai-tab__prompt"
                    rows={4}
                    placeholder="اكتب موضوعاً للمحتوى..."
                    value={aiPrompt}
                    onChange={(e) => setAiPrompt(e.target.value)}
                  />
                  <button
                    onClick={handleAiGenerate}
                    disabled={isGenerating}
                    className="ai-tab__button"
                  >
                    {isGenerating ? "جاري التوليد..." : "إنتاج المحتوى الآن"}
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'custom' && (
              <div className="custom-css-tab">
                <textarea
                  className="custom-css-tab__textarea"
                  dir="ltr"
                  value={customCss}
                  onChange={(e) => setCustomCss(e.target.value)}
                  placeholder="/* Custom CSS overrides */"
                />
              </div>
            )}
          </div>
        </div>

        {/* Download Button */}
        <div className="sidebar__footer">
           <button
            onClick={handleDownload}
            disabled={isDownloading}
            className="download-button"
           >
             {isDownloading ? (
               <>
                 <span className="download-button__spinner"></span>
                 جاري الحفظ...
               </>
             ) : (
               <>
                 <span>📥</span>
                 تحميل الصورة النهائية
               </>
             )}
           </button>
        </div>
      </aside>

      {/* Workspace */}
      <main className="workspace">
        <div className="workspace__header">
          <div className="workspace__zoom-controls">
            <button onClick={() => setZoom(z => Math.max(0.3, z - 0.1))} className="workspace__zoom-button">➖</button>
            <span className="workspace__zoom-value">{Math.round(zoom * 100)}%</span>
            <button onClick={() => setZoom(z => Math.min(1.5, z + 0.1))} className="workspace__zoom-button">➕</button>
          </div>
          <div className="workspace__status">جاري المعاينة الحية...</div>
        </div>

        <div className="workspace__canvas custom-scrollbar">
          <div className="workspace__preview-wrapper" style={{ transform: `scale(${zoom})` }}>
            <SlidePreview data={currentSlide} customCss={customCss} />
          </div>
        </div>

        {/* Carousel Preview Bar */}
        <div className="carousel-bar custom-scrollbar">
           {slides.map((s, idx) => (
             <div
              key={s.id}
              onClick={() => setCurrentSlideIndex(idx)}
              className={`carousel-bar__slide ${currentSlideIndex === idx ? 'carousel-bar__slide--active' : ''}`}
              style={{ backgroundColor: s.theme.background }}
             >
                <div className="carousel-bar__slide-preview" style={{ backgroundColor: s.theme.primary }}></div>
             </div>
           ))}
           <button
            onClick={() => setSlides([...slides, { ...INITIAL_SLIDE, id: Date.now().toString() }])}
            className="carousel-bar__add"
           >
             <span>+</span>
           </button>
        </div>
      </main>
    </div>
  );
};

export default App;
