import type { MimeticSilhouette, ThemeCategory, WishButtonSpec } from '../types/button';
import {
  BUTTON_CATALOG,
  CLASSIC_BUTTON_CATALOG,
  MIMETIC_BUTTON_CATALOG,
  THEME_METAS,
} from './buttonCatalog';

export type WishPoolMode = 'mixed' | 'mimetic' | 'classic';

export interface WishResult {
  wish: string;
  matchedThemes: ThemeCategory[];
  echoLine: string;
  buttons: Array<WishButtonSpec & { displayLabel: string }>;
}

export const PRESET_WISHES: string[] = [
  '希望今晚看见星星和月亮，明天有个大太阳',
  '愿家人和小朋友平安健康，每天笑口常开',
  '想去海边捡贝壳看鲸鱼，放一只小纸船',
  '想要慢慢发芽，开出小花，捡到四叶草',
  '想养一只小猫和小兔子，在暖屋喝热茶',
  '愿好运气球飘过来，遇见彩虹和甜糖果',
];

const SILHOUETTE_KEYWORDS: Array<{ silhouette: MimeticSilhouette; words: string[] }> = [
  { silhouette: 'star', words: ['星', '流星', '许愿星', 'star'] },
  { silhouette: 'moon', words: ['月', '晚安', '夜', '梦', 'moon'] },
  { silhouette: 'sun', words: ['太阳', '阳光', '晴', '暖', 'sun'] },
  { silhouette: 'suncloud', words: ['晴天', '放晴', '多云'] },
  { silhouette: 'rainbow-arc', words: ['彩虹', '雨后', 'rainbow'] },
  { silhouette: 'saturn', words: ['宇宙', '星球', '太空', '银河', '土星'] },
  { silhouette: 'leaf', words: ['叶', '发芽', '绿', '树'] },
  { silhouette: 'flower', words: ['花', '开花', '春天', '雏菊', '樱花'] },
  { silhouette: 'clover', words: ['幸运', '好运', '四叶草', '顺利'] },
  { silhouette: 'kid-curly', words: ['孩子', '小朋友', '宝宝', '笑', '童'] },
  { silhouette: 'kid-pigtails', words: ['开心', '笑口常开', '快乐', '纯真'] },
  { silhouette: 'kid-sprout', words: ['健康', '平安', '长大', '家人'] },
  { silhouette: 'shell', words: ['贝壳', '海边', '沙滩', '珍珠'] },
  { silhouette: 'whale', words: ['鲸', '海', '自由', '海洋'] },
  { silhouette: 'boat', words: ['船', '旅行', '远方', '出发', '顺风'] },
  { silhouette: 'cat', words: ['猫', '喵', '宠物'] },
  { silhouette: 'bunny', words: ['兔', '可爱', '软萌'] },
  { silhouette: 'butterfly', words: ['蝴蝶', '蜕变', '轻盈'] },
  { silhouette: 'mountain', words: ['山', '踏实', '稳', '露营'] },
  { silhouette: 'acorn', words: ['丰收', '果', '秋', '工作', '收获'] },
  { silhouette: 'mushroom', words: ['森林', '蘑菇', '童话'] },
  { silhouette: 'cloud', words: ['云', '休息', '放松', '慢', '不焦虑'] },
  { silhouette: 'teacup', words: ['茶', '咖啡', '暖', '治愈', '平静'] },
  { silhouette: 'house', words: ['家', '回家', '屋', '安稳', '团圆'] },
  { silhouette: 'heart', words: ['爱', '喜欢', '恋爱', '温柔', '抱抱'] },
  { silhouette: 'balloon', words: ['气球', '飞', '期待', '惊喜'] },
  { silhouette: 'candy', words: ['甜', '糖', '开心'] },
  { silhouette: 'starburst', words: ['加油', '冲', '厉害', '灵感', '神奇'] },
  { silhouette: 'crown', words: ['成功', '冠军', '第一', '棒', '赢'] },
  { silhouette: 'speech', words: ['心愿', '愿望', '说', '悄悄话'] },
];

function hashString(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

/**
 * Extracts clean, natural 2-6 character button phrases from the user's wish
 * without awkward mid-word slicing, so popped buttons gently echo the wish.
 */
function extractWishEchoPhrases(wish: string): string[] {
  const cleaned = wish
    .replace(/[，。！？、；：“”‘’（）()~～,.!?;:\s]+/g, ' ')
    .replace(/(并且|还有|以及|一起|每天|都能|可以|能够)/g, ' $1')
    .replace(/(和|与)/g, ' ')
    .trim();

  const segments = cleaned.split(/\s+/).filter(Boolean);
  const phrases: string[] = [];

  for (const seg of segments) {
    const stripped = seg
      .replace(/^(我希望|希望|愿|想要|想|让我|祝|期待|明天有个|今晚看见|明天|今晚|有个|一个|个|能|会|是个)/, '')
      .trim();
    if (stripped.length >= 2 && stripped.length <= 5) {
      phrases.push(stripped);
    } else if (stripped.length > 5 && stripped.length <= 8) {
      phrases.push(stripped.slice(-3));
    }
  }

  return Array.from(new Set(phrases)).slice(0, 3);
}

export function generateButtonsForWish(
  wish: string,
  round = 0,
  count = 16,
  poolMode: WishPoolMode = 'mixed',
): WishResult {
  const trimmed = wish.trim();
  const lower = trimmed.toLowerCase();

  // Score each of the 10 themes
  const scores: Array<{ id: ThemeCategory; score: number }> = THEME_METAS.map((theme) => {
    let score = 0;
    for (const kw of theme.keywords) {
      if (lower.includes(kw)) {
        score += kw.length >= 2 ? 3 : 2;
      }
    }
    return { id: theme.id, score };
  });
  scores.sort((a, b) => b.score - a.score);

  // Direct silhouette matches (e.g., "星星" -> star, "月亮" -> moon, "太阳" -> sun)
  const matchedSilhouettes = SILHOUETTE_KEYWORDS.filter((entry) =>
    entry.words.some((w) => lower.includes(w)),
  ).map((e) => e.silhouette);

  const seed = hashString(`${trimmed}#${round}#${poolMode}`);
  let matchedThemes: ThemeCategory[] = scores.filter((s) => s.score > 0).map((s) => s.id);

  if (matchedThemes.length === 0) {
    const allIds = THEME_METAS.map((t) => t.id);
    matchedThemes = [
      allIds[seed % allIds.length],
      allIds[(seed + 3) % allIds.length],
      allIds[(seed + 6) % allIds.length],
    ];
  } else if (matchedThemes.length === 1) {
    const complementMap: Record<ThemeCategory, ThemeCategory[]> = {
      sunshine: ['celestial', 'crayon-kids', 'botanical'],
      botanical: ['sunshine', 'creatures', 'earth'],
      celestial: ['sunshine', 'healing', 'lovely'],
      'crayon-kids': ['sunshine', 'cartoon', 'lovely'],
      ocean: ['celestial', 'sunshine', 'healing'],
      creatures: ['botanical', 'crayon-kids', 'healing'],
      earth: ['botanical', 'healing', 'sunshine'],
      healing: ['sunshine', 'celestial', 'botanical'],
      lovely: ['cartoon', 'sunshine', 'crayon-kids'],
      cartoon: ['crayon-kids', 'lovely', 'sunshine'],
    };
    matchedThemes = [matchedThemes[0], ...complementMap[matchedThemes[0]].slice(0, 2)];
  } else {
    matchedThemes = matchedThemes.slice(0, 4);
  }

  const picked: WishButtonSpec[] = [];
  const usedIds = new Set<string>();
  const usedClassicShapes = new Set<string>();
  const usedSilhouettes = new Set<string>();

  const pickMimetic = (target: number) => {
    // 1. First pick directly matched silhouettes (star, moon, sun, cat, whale...)!
    for (const sil of matchedSilhouettes) {
      if (picked.length >= target) break;
      const group = MIMETIC_BUTTON_CATALOG.filter((b) => b.silhouette === sil);
      if (group.length > 0) {
        const chosen = group[(seed + round * 3) % group.length];
        if (!usedIds.has(chosen.id)) {
          picked.push(chosen);
          usedIds.add(chosen.id);
          usedSilhouettes.add(sil);
        }
      }
    }

    // 2. Then pick from matched themes with unseen silhouettes
    const themeMimetics = MIMETIC_BUTTON_CATALOG.filter((b) => matchedThemes.includes(b.category));
    for (let step = 0; step < themeMimetics.length && picked.length < target; step++) {
      const item = themeMimetics[(seed + round * 7 + step * 11) % themeMimetics.length];
      if (!usedIds.has(item.id) && item.silhouette && !usedSilhouettes.has(item.silhouette)) {
        picked.push(item);
        usedIds.add(item.id);
        usedSilhouettes.add(item.silhouette);
      }
    }

    // 3. Fill remaining mimetic slots with diverse surprise silhouettes from all 30 shapes
    for (let step = 0; step < MIMETIC_BUTTON_CATALOG.length && picked.length < target; step++) {
      const item = MIMETIC_BUTTON_CATALOG[(seed + round * 13 + step * 17) % MIMETIC_BUTTON_CATALOG.length];
      if (!usedIds.has(item.id) && item.silhouette && !usedSilhouettes.has(item.silhouette)) {
        picked.push(item);
        usedIds.add(item.id);
        usedSilhouettes.add(item.silhouette);
      }
    }
  };

  const pickClassic = (target: number) => {
    const primary = CLASSIC_BUTTON_CATALOG.filter((b) => matchedThemes.includes(b.category));
    for (let step = 0; step < primary.length && picked.length < target; step++) {
      const item = primary[(seed + round * 13 + step * 19) % primary.length];
      if (!usedIds.has(item.id) && !usedClassicShapes.has(item.shape)) {
        picked.push(item);
        usedIds.add(item.id);
        usedClassicShapes.add(item.shape);
      }
    }
    for (let step = 0; step < CLASSIC_BUTTON_CATALOG.length && picked.length < target; step++) {
      const item = CLASSIC_BUTTON_CATALOG[(seed + round * 23 + step * 29) % CLASSIC_BUTTON_CATALOG.length];
      if (!usedIds.has(item.id)) {
        picked.push(item);
        usedIds.add(item.id);
      }
    }
  };

  if (poolMode === 'mimetic') {
    pickMimetic(count);
  } else if (poolMode === 'classic') {
    pickClassic(count);
  } else {
    // Mixed mode: ~60% true mimetic silhouettes + ~40% classic forms, gently interleaved!
    const mimeticTarget = Math.min(Math.ceil(count * 0.62), count);
    pickMimetic(mimeticTarget);
    const mimeticList = [...picked];
    picked.length = 0;
    pickClassic(count - mimeticList.length);
    const classicList = [...picked];
    picked.length = 0;

    // Interleave so mimetic shapes & classic pills dance together organically
    let m = 0;
    let c = 0;
    while (m < mimeticList.length || c < classicList.length) {
      if (m < mimeticList.length) picked.push(mimeticList[m++]);
      if (m < mimeticList.length && (m + c) % 3 === 1) picked.push(mimeticList[m++]);
      if (c < classicList.length) picked.push(classicList[c++]);
    }
  }

  const echoPhrases = extractWishEchoPhrases(trimmed);
  const buttons = picked.map((btn, idx) => {
    const canEcho =
      idx < echoPhrases.length &&
      (btn.kind === 'mimetic' ? echoPhrases[idx].length <= 3 : btn.iconPosition !== 'only');
    return {
      ...btn,
      displayLabel: canEcho ? echoPhrases[idx] : btn.label,
    };
  });

  const themeNames = matchedThemes
    .slice(0, 3)
    .map((id) => THEME_METAS.find((t) => t.id === id)?.name)
    .filter(Boolean)
    .join(' · ');

  const modeLabel =
    poolMode === 'mimetic' ? '纯拟形状' : poolMode === 'classic' ? '经典形态' : '拟形状 + 经典混搭';

  return {
    wish: trimmed,
    matchedThemes,
    echoLine: `已为你唤醒「${themeNames}」的 ${buttons.length} 枚${modeLabel}按钮（总库 ${BUTTON_CATALOG.length} 款）`,
    buttons,
  };
}
