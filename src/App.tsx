import React, { useCallback, useMemo, useState } from 'react';
import { CodeDialog } from './components/CodeDialog';
import { MIMETIC_SILHOUETTE_META } from './components/MimeticSilhouettes';
import { WishButton } from './components/WishButton';
import { WishIcon } from './components/WishIcons';
import {
  BUTTON_CATALOG,
  CLASSIC_BUTTON_CATALOG,
  MIMETIC_BUTTON_CATALOG,
  THEME_METAS,
} from './data/buttonCatalog';
import { PRESET_WISHES, generateButtonsForWish } from './data/wishEngine';
import type { WishPoolMode } from './data/wishEngine';
import type { ButtonShape, MimeticSilhouette, ThemeCategory, WishButtonSpec } from './types/button';
import { playWishBloomChord, playWishChime } from './utils/sound';

const SHAPE_LABELS: Record<ButtonShape, string> = {
  pill: '软胶囊',
  squircle: '圆润方角',
  cloud: '小云朵',
  pebble: '鹅卵石',
  stamp: '锯齿邮票',
  ticket: '缺口票根',
  bubble: '对话泡泡',
  tag: '穿孔挂牌',
  coin: '圆形徽章',
  leaf: '叶形水滴',
  scallop: '花边饼干',
  sticker: '白边贴纸',
  arcade: '立体街机',
  'crayon-box': '手绘蜡笔框',
  bookmark: '丝带书签',
  'split-pill': '双拼胶囊',
  stacked: '错位叠影',
  arch: '日光拱窗',
  notebook: '手账便签',
  'floating-orb': '探头浮标',
};

type GalleryCollection = 'mimetic' | 'all' | 'classic';

interface SpeechRecognitionLike {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  start: () => void;
  stop: () => void;
  onresult: ((event: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onend: (() => void) | null;
  onerror: (() => void) | null;
}

export function App() {
  const [wishInput, setWishInput] = useState(PRESET_WISHES[0]);
  const [activeWish, setActiveWish] = useState(PRESET_WISHES[0]);
  const [wishRound, setWishRound] = useState(0);
  const [wishPoolMode, setWishPoolMode] = useState<WishPoolMode>('mixed');
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [isListening, setIsListening] = useState(false);

  const [lastClicked, setLastClicked] = useState<WishButtonSpec | null>(null);
  const [collectedIds, setCollectedIds] = useState<string[]>([]);

  // Gallery state — default to the new 300 Mimetic Shapes collection so user sees them immediately
  const [collection, setCollection] = useState<GalleryCollection>('mimetic');
  const [selectedTheme, setSelectedTheme] = useState<ThemeCategory | 'all'>('all');
  const [selectedShape, setSelectedShape] = useState<ButtonShape | 'all'>('all');
  const [selectedSilhouette, setSelectedSilhouette] = useState<MimeticSilhouette | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [codeModalSpec, setCodeModalSpec] = useState<WishButtonSpec | null>(null);

  const wishResult = useMemo(
    () => generateButtonsForWish(activeWish, wishRound, 15, wishPoolMode),
    [activeWish, wishRound, wishPoolMode],
  );

  const baseCollectionList = useMemo(() => {
    if (collection === 'mimetic') return MIMETIC_BUTTON_CATALOG;
    if (collection === 'classic') return CLASSIC_BUTTON_CATALOG;
    return BUTTON_CATALOG;
  }, [collection]);

  const filteredCatalog = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return baseCollectionList.filter((item) => {
      if (selectedTheme !== 'all' && item.category !== selectedTheme) return false;
      if (collection === 'mimetic' && selectedSilhouette !== 'all' && item.silhouette !== selectedSilhouette) {
        return false;
      }
      if (collection === 'classic' && selectedShape !== 'all' && item.shape !== selectedShape) {
        return false;
      }
      if (!q) return true;
      const silLabel = item.silhouette ? MIMETIC_SILHOUETTE_META[item.silhouette].label : '';
      return (
        item.name.toLowerCase().includes(q) ||
        item.label.toLowerCase().includes(q) ||
        item.id.toLowerCase().includes(q) ||
        silLabel.toLowerCase().includes(q) ||
        (item.silhouette ?? '').toLowerCase().includes(q) ||
        item.shape.toLowerCase().includes(q) ||
        item.craft.toLowerCase().includes(q) ||
        item.motif.toLowerCase().includes(q)
      );
    });
  }, [baseCollectionList, collection, selectedTheme, selectedShape, selectedSilhouette, searchQuery]);

  const triggerWish = useCallback(
    (text: string, nextRound = 0) => {
      const clean = text.trim();
      if (!clean) return;
      setActiveWish(clean);
      setWishRound(nextRound);
      setLastClicked(null);
      playWishBloomChord(soundEnabled);
    },
    [soundEnabled],
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    triggerWish(wishInput, 0);
  };

  const handleShuffleWish = () => {
    triggerWish(activeWish, wishRound + 1);
  };

  const handleWishButtonClick = useCallback(
    (spec: WishButtonSpec) => {
      playWishChime(spec.index, soundEnabled);
      setLastClicked(spec);
      setCollectedIds((prev) => (prev.includes(spec.id) ? prev : [...prev.slice(-11), spec.id]));
    },
    [soundEnabled],
  );

  const speechSupported =
    typeof window !== 'undefined' &&
    Boolean(
      (window as unknown as Record<string, unknown>).SpeechRecognition ||
        (window as unknown as Record<string, unknown>).webkitSpeechRecognition,
    );

  const handleVoiceWish = () => {
    if (!speechSupported || isListening) return;
    const SpeechCtor =
      (window as unknown as Record<string, new () => SpeechRecognitionLike>).SpeechRecognition ||
      (window as unknown as Record<string, new () => SpeechRecognitionLike>).webkitSpeechRecognition;
    if (!SpeechCtor) return;

    const rec = new SpeechCtor();
    rec.lang = 'zh-CN';
    rec.interimResults = false;
    rec.maxAlternatives = 1;
    setIsListening(true);

    rec.onresult = (event) => {
      const spoken = event.results?.[0]?.[0]?.transcript;
      if (spoken) {
        setWishInput(spoken);
        triggerWish(spoken, 0);
      }
    };
    rec.onerror = () => setIsListening(false);
    rec.onend = () => setIsListening(false);

    try {
      rec.start();
    } catch {
      setIsListening(false);
    }
  };

  return (
    <div className="app-shell">
      <a href="#main-content" className="skip-link">
        跳到主要内容
      </a>

      <header className="site-header">
        <div className="brand-mark">
          <span className="brand-dot">
            <WishIcon motif="sun-smile" size={20} accent="#F59E0B" ink="#3B2714" />
          </span>
          <span>心愿按钮工坊 · 800 React UI</span>
        </div>

        <nav className="header-nav" aria-label="主导航">
          <a
            href="#gallery-800"
            className="nav-pill"
            onClick={() => setCollection('mimetic')}
          >
            拟形状 300 款
          </a>
          <a
            href="#gallery-800"
            className="nav-pill"
            onClick={() => setCollection('all')}
          >
            全部 800 款
          </a>
          <button
            type="button"
            className="nav-pill"
            onClick={() => setSoundEnabled((v) => !v)}
            aria-pressed={soundEnabled}
          >
            {soundEnabled ? '音效开' : '已静音'}
          </button>
        </nav>
      </header>

      <main id="main-content" tabIndex={-1}>
        {/* ==================== SECTION 1: INTERACTIVE WISH STAGE ==================== */}
        <section className="wish-hero" aria-labelledby="hero-heading">
          <div className="hero-kicker">
            <WishIcon motif="star-four" size={18} accent="#F59E0B" ink="#3D261F" />
            <span>500 经典形态 + 300 拟形状（星星 / 月亮 / 太阳 / 云朵 / 动物 / 蜡笔娃）</span>
          </div>

          <h1 id="hero-heading" className="hero-title">
            说一句心愿，跳出一把按钮
          </h1>
          <p className="hero-subtitle">
            提到星星会跳出五角星，提到月亮会跳出弯月船，提到阳光与小动物，它们都会变成真实形状的小按钮蹦出来回应你。
          </p>

          <form className="wish-form" onSubmit={handleSubmit}>
            <label htmlFor="wish-field" className="visually-hidden">
              写下你的心愿
            </label>
            <input
              id="wish-field"
              type="text"
              className="wish-input"
              value={wishInput}
              onChange={(e) => setWishInput(e.target.value)}
              placeholder="比如：希望今晚看见星星和月亮，明天有个大太阳…"
              autoComplete="off"
            />
            {speechSupported && (
              <button
                type="button"
                className={`wish-mic-btn ${isListening ? 'wish-mic-btn--listening' : ''}`}
                onClick={handleVoiceWish}
                aria-label={isListening ? '正在聆听心愿' : '用语音说出心愿'}
                aria-pressed={isListening}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <rect x="9" y="3" width="6" height="11" rx="3" />
                  <path d="M5 11a7 7 0 0 0 14 0M12 18v3M8 21h8" strokeLinecap="round" />
                </svg>
              </button>
            )}
            <button type="submit" className="wish-submit-btn">
              放出按钮
            </button>
          </form>

          <div className="preset-row" aria-label="心愿灵感示例">
            {PRESET_WISHES.map((preset) => (
              <button
                key={preset}
                type="button"
                className="preset-chip"
                onClick={() => {
                  setWishInput(preset);
                  triggerWish(preset, 0);
                }}
              >
                “{preset}”
              </button>
            ))}
          </div>

          <div className="wish-stage-card">
            <div className="wish-stage-header">
              <p className="wish-echo-text" aria-live="polite">
                <strong>「{wishResult.wish}」</strong> — {wishResult.echoLine}
              </p>
              <div className="wish-stage-actions">
                <div className="segmented-pills" role="group" aria-label="弹出按钮类型">
                  <button
                    type="button"
                    className={`seg-btn ${wishPoolMode === 'mixed' ? 'seg-btn--active' : ''}`}
                    onClick={() => setWishPoolMode('mixed')}
                  >
                    混搭
                  </button>
                  <button
                    type="button"
                    className={`seg-btn ${wishPoolMode === 'mimetic' ? 'seg-btn--active' : ''}`}
                    onClick={() => setWishPoolMode('mimetic')}
                  >
                    只跳拟形状
                  </button>
                  <button
                    type="button"
                    className={`seg-btn ${wishPoolMode === 'classic' ? 'seg-btn--active' : ''}`}
                    onClick={() => setWishPoolMode('classic')}
                  >
                    经典形态
                  </button>
                </div>
                <button type="button" className="nav-pill" onClick={handleShuffleWish}>
                  换一批
                </button>
              </div>
            </div>

            <div className="wish-cloud" key={`${activeWish}-${wishRound}-${wishPoolMode}`}>
              {wishResult.buttons.map((btn, idx) => (
                <WishButton
                  key={`${btn.id}-${wishRound}`}
                  spec={btn}
                  popIn
                  popDelayMs={idx * 34}
                  onWishClick={handleWishButtonClick}
                >
                  {btn.displayLabel}
                </WishButton>
              ))}
            </div>

            <div className="wish-blessing-bar" aria-live="polite">
              {lastClicked ? (
                <div className="blessing-pill" key={`${lastClicked.id}-${collectedIds.length}`}>
                  <WishIcon
                    motif={lastClicked.motif}
                    size={20}
                    accent={lastClicked.palette.accent}
                    ink={lastClicked.palette.ink}
                    cheek={lastClicked.palette.cheek}
                  />
                  <span>{lastClicked.blessing}</span>
                  <button
                    type="button"
                    className="blessing-code-link"
                    onClick={() => setCodeModalSpec(lastClicked)}
                  >
                    复制组件代码
                  </button>
                </div>
              ) : (
                <span className="wish-echo-text">
                  轻点任意一枚按钮，听听它送给你的小回音 ✨（已点亮 {collectedIds.length} 枚）
                </span>
              )}
            </div>
          </div>
        </section>

        {/* ==================== SECTION 2: COMPLETE 800 REACT BUTTON CATALOG ==================== */}
        <section id="gallery-800" className="gallery-section" aria-labelledby="gallery-heading">
          <div className="gallery-head">
            <div>
              <h2 id="gallery-heading" className="gallery-title">
                {collection === 'mimetic'
                  ? '300 款拟形状治愈按钮专场（30 种实物轮廓）'
                  : collection === 'classic'
                    ? '500 款经典形态治愈按钮'
                    : '800 款治愈系 React 按钮全集'}
              </h2>
              <p className="gallery-desc">
                当前展示 <strong>{filteredCatalog.length}</strong> / {baseCollectionList.length} 款 · 点击试玩动效，点「代码」一键复制 React JSX
              </p>
            </div>

            <div className="gallery-controls">
              <div className="segmented-pills" role="group" aria-label="切换按钮合集">
                <button
                  type="button"
                  className={`seg-btn ${collection === 'mimetic' ? 'seg-btn--active' : ''}`}
                  onClick={() => {
                    setCollection('mimetic');
                    setSelectedShape('all');
                  }}
                >
                  拟形状 300
                </button>
                <button
                  type="button"
                  className={`seg-btn ${collection === 'classic' ? 'seg-btn--active' : ''}`}
                  onClick={() => {
                    setCollection('classic');
                    setSelectedSilhouette('all');
                  }}
                >
                  经典 500
                </button>
                <button
                  type="button"
                  className={`seg-btn ${collection === 'all' ? 'seg-btn--active' : ''}`}
                  onClick={() => {
                    setCollection('all');
                    setSelectedShape('all');
                    setSelectedSilhouette('all');
                  }}
                >
                  全部 800
                </button>
              </div>

              {collection === 'mimetic' && (
                <>
                  <label htmlFor="silhouette-filter" className="visually-hidden">
                    按 30 种拟物形状筛选
                  </label>
                  <select
                    id="silhouette-filter"
                    className="control-select"
                    value={selectedSilhouette}
                    onChange={(e) => setSelectedSilhouette(e.target.value as MimeticSilhouette | 'all')}
                  >
                    <option value="all">全部拟形状（30 种）</option>
                    {(Object.keys(MIMETIC_SILHOUETTE_META) as MimeticSilhouette[]).map((sil) => (
                      <option key={sil} value={sil}>
                        {MIMETIC_SILHOUETTE_META[sil].label}（10 款）
                      </option>
                    ))}
                  </select>
                </>
              )}

              {collection === 'classic' && (
                <>
                  <label htmlFor="shape-filter" className="visually-hidden">
                    按按钮形态筛选
                  </label>
                  <select
                    id="shape-filter"
                    className="control-select"
                    value={selectedShape}
                    onChange={(e) => setSelectedShape(e.target.value as ButtonShape | 'all')}
                  >
                    <option value="all">全部形态（20 种）</option>
                    {(Object.keys(SHAPE_LABELS) as ButtonShape[]).map((sh) => (
                      <option key={sh} value={sh}>
                        {SHAPE_LABELS[sh]} ({sh})
                      </option>
                    ))}
                  </select>
                </>
              )}

              <label htmlFor="catalog-search" className="visually-hidden">
                搜索按钮名称或编号
              </label>
              <input
                id="catalog-search"
                type="search"
                className="control-input"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="搜星星、月亮、太阳、鲸鱼、蘑菇…"
              />
            </div>
          </div>

          <div className="theme-tabs" role="group" aria-label="按主题世界筛选">
            <button
              type="button"
              className="theme-tab"
              aria-pressed={selectedTheme === 'all'}
              onClick={() => setSelectedTheme('all')}
            >
              <span>全部世界</span>
              <span className="theme-count">{baseCollectionList.length}</span>
            </button>
            {THEME_METAS.map((theme) => (
              <button
                key={theme.id}
                type="button"
                className="theme-tab"
                aria-pressed={selectedTheme === theme.id}
                onClick={() => setSelectedTheme(theme.id)}
              >
                <span className="theme-dot" style={{ backgroundColor: theme.dotColor }} aria-hidden="true" />
                <span>{theme.name}</span>
                <span className="theme-count">
                  {collection === 'mimetic' ? 30 : collection === 'classic' ? 50 : 80}
                </span>
              </button>
            ))}
          </div>

          {filteredCatalog.length === 0 ? (
            <div className="empty-state">
              没有找到匹配的按钮，试试清空搜索词或切换形状筛选吧。
            </div>
          ) : (
            <ul className="specimen-grid" role="list">
              {filteredCatalog.map((spec) => (
                <li
                  key={spec.id}
                  className={`specimen-card ${spec.kind === 'mimetic' ? 'specimen-card--mimetic' : ''}`}
                >
                  <div className="specimen-stage">
                    <WishButton spec={spec} onWishClick={handleWishButtonClick} />
                  </div>
                  <div className="specimen-footer">
                    <div className="specimen-meta">
                      <span className="specimen-num">#{String(spec.index).padStart(3, '0')}</span>
                      <span className="specimen-name" title={spec.name}>
                        {spec.name}
                      </span>
                    </div>
                    <button
                      type="button"
                      className="specimen-code-btn"
                      onClick={() => setCodeModalSpec(spec)}
                      aria-label={`查看 ${spec.name} 的 React 代码`}
                    >
                      代码
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </main>

      <footer className="site-footer">
        心愿按钮工坊 · 800 款简洁治愈系 React 按钮 UI 组件库（500 经典形态 + 300 拟形状按钮）
      </footer>

      <CodeDialog
        spec={codeModalSpec}
        onClose={() => setCodeModalSpec(null)}
        onWishClick={handleWishButtonClick}
      />
    </div>
  );
}

export default App;
