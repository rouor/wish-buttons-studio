import type {
  ButtonCraft,
  ButtonMotion,
  ButtonShape,
  IconPosition,
  PaletteSpec,
  ThemeCategory,
  ThemeMeta,
  WishButtonSpec,
} from '../types/button';
import { MIMETIC_BUTTON_CATALOG } from './mimeticCatalog';

export const THEME_METAS: ThemeMeta[] = [
  {
    id: 'sunshine',
    name: '日光暖阳',
    enName: 'Sunshine',
    tagline: '把窗台上的晴天折进一枚按钮',
    dotColor: '#F59E0B',
    softBg: '#FFF8E7',
    inkColor: '#4A3114',
    motif: 'sun-smile',
    keywords: ['太阳', '阳光', '晴天', '暖', '光', '亮', '早上', '向日葵', '希望', '开心', '快乐', '温暖', '彩虹', 'sun', 'bright', 'warm'],
  },
  {
    id: 'botanical',
    name: '草木植语',
    enName: 'Botanical',
    tagline: '悄悄发芽、慢慢开花的绿色小信号',
    dotColor: '#4D9A5D',
    softBg: '#F1F9F1',
    inkColor: '#1E3F27',
    motif: 'sprout',
    keywords: ['花', '草', '树', '植物', '发芽', '春天', '森林', '叶', '绿', '成长', '种', '自然', '花园', '田野', 'plant', 'flower', 'grow'],
  },
  {
    id: 'celestial',
    name: '日月星辰',
    enName: 'Celestial',
    tagline: '银河、晚风与不急不缓的月光票根',
    dotColor: '#6366F1',
    softBg: '#F2F3FF',
    inkColor: '#252654',
    motif: 'moon-crescent',
    keywords: ['星', '月', '夜', '梦', '宇宙', '银河', '晚安', '睡', '浪漫', '奇迹', '流星', '天', '云', 'moon', 'star', 'dream'],
  },
  {
    id: 'crayon-kids',
    name: '蜡笔童颜',
    enName: 'Crayon Kids',
    tagline: '像孩子用油画棒画下的圆滚滚笑脸',
    dotColor: '#F26B5B',
    softBg: '#FFF3F0',
    inkColor: '#462621',
    motif: 'kid-curly',
    keywords: ['孩子', '宝宝', '小孩', '童年', '笑', '笑脸', '可爱', '家人', '父母', '妈妈', '爸爸', '画', '蜡笔', '纯真', '平安', '健康', 'kid', 'smile'],
  },
  {
    id: 'ocean',
    name: '蔚蓝海洋',
    enName: 'Ocean',
    tagline: '浪花、纸船、漂流瓶与清爽咸风',
    dotColor: '#2A9DF4',
    softBg: '#EEF8FF',
    inkColor: '#163B57',
    motif: 'wave',
    keywords: ['海', '浪', '风', '自由', '水', '蓝', '岛', '船', '鱼', '游泳', '旅行', '远方', '度假', '贝壳', 'sea', 'ocean', 'travel'],
  },
  {
    id: 'creatures',
    name: '灵动生灵',
    enName: 'Creatures',
    tagline: '小猫肉垫、小鸟落肩与草丛萤火',
    dotColor: '#E07A5F',
    softBg: '#FDF5F0',
    inkColor: '#442A1D',
    motif: 'cat-paw',
    keywords: ['猫', '狗', '鸟', '蝴蝶', '兔', '动物', '宠物', '小狐狸', '可爱', '陪伴', '朋友', '毛茸茸', '生灵', 'cat', 'bird', 'pet'],
  },
  {
    id: 'earth',
    name: '厚土大地',
    enName: 'Earth',
    tagline: '群山、陶土、年轮与脚踏实地的松弛',
    dotColor: '#B57B4C',
    softBg: '#F9F4EC',
    inkColor: '#3E2B1C',
    motif: 'mountain',
    keywords: ['山', '大地', '土', '回家', '家', '踏实', '稳', '路', '工作', '事业', '丰收', '秋', '木', '石头', '露营', 'mountain', 'earth', 'home'],
  },
  {
    id: 'healing',
    name: '治愈日常',
    enName: 'Healing',
    tagline: '热茶、纸飞机、创可贴与轻轻呼气',
    dotColor: '#56A3A6',
    softBg: '#F0F9F9',
    inkColor: '#1D3D3F',
    motif: 'teacup',
    keywords: ['治愈', '平静', '放松', '休息', '不焦虑', '慢慢', '温柔', '抱抱', '茶', '咖啡', '生活', '幸福', '安稳', '勇敢', 'heal', 'calm', 'peace'],
  },
  {
    id: 'lovely',
    name: '美好之物',
    enName: 'Lovely Things',
    tagline: '丝带、铃铛、糖果与闪闪发光的小确幸',
    dotColor: '#E56B9A',
    softBg: '#FFF2F7',
    inkColor: '#4B1F32',
    motif: 'ribbon',
    keywords: ['爱', '喜欢', '礼物', '幸运', '好运', '钱', '暴富', '甜', '美', '遇见', '恋爱', '惊喜', '心愿', '成功', 'love', 'lucky', 'gift'],
  },
  {
    id: 'cartoon',
    name: '卡通奇趣',
    enName: 'Playful Cartoon',
    tagline: '弹弹软糖、立体街机钮与小彩蛋',
    dotColor: '#FF7849',
    softBg: '#FFF6ED',
    inkColor: '#3E2414',
    motif: 'smiley-stamp',
    keywords: ['玩', '有趣', '神奇', '魔法', '冲', '加油', '厉害', '创意', '灵感', '酷', '卡通', '游戏', '好玩', 'fun', 'magic', 'play'],
  },
];

interface ThemeSeed {
  category: ThemeCategory;
  prefix: string;
  motifs: string[];
  palettes: PaletteSpec[];
  shapes: ButtonShape[];
  crafts: ButtonCraft[];
  motions: ButtonMotion[];
  names: string[];
  labels: string[];
  sublabels: string[];
  blessings: string[];
}

const THEME_SEEDS: ThemeSeed[] = [
  /* 1. SUNSHINE (50) */
  {
    category: 'sunshine',
    prefix: 'sun',
    motifs: ['sun-smile', 'sun-rays', 'sun-cloud', 'sunrise', 'sunflower', 'dandelion', 'rainbow', 'honey', 'window-light', 'lantern'],
    palettes: [
      { bg: '#FFF4CC', bg2: '#FFE394', ink: '#4A3114', accent: '#F59E0B', border: '#4A3114', shadow: '#E5A93B', cheek: '#FF9E80' },
      { bg: '#FFF9E6', bg2: '#FFEBB3', ink: '#573612', accent: '#FB923C', border: '#9A6324', shadow: '#F2C166', cheek: '#FFA89A' },
      { bg: '#FFECD2', bg2: '#FFD6A5', ink: '#4B2814', accent: '#F97316', border: '#4B2814', shadow: '#E89B63', cheek: '#FF8577' },
      { bg: '#FEF9DB', bg2: '#FCE8A6', ink: '#3F3416', accent: '#EAB308', border: '#6B551A', shadow: '#DFBE54', cheek: '#FFAB91' },
      { bg: '#FFFDF5', bg2: '#FFF0C2', ink: '#472F13', accent: '#F59E0B', border: '#D98A1F', shadow: '#F3C776', cheek: '#FFA38A' },
    ],
    shapes: ['pill', 'cloud', 'stamp', 'arcade', 'coin', 'scallop', 'sticker', 'arch', 'ticket', 'split-pill', 'squircle', 'pebble', 'bubble', 'tag', 'floating-orb', 'crayon-box', 'stacked', 'bookmark', 'notebook', 'leaf'],
    crafts: ['cartoon-ink', 'clay-puff', 'flat-soft', 'paper-press', 'crayon-wax', 'watercolor', 'risograph', 'stitched', 'chalk-soft', 'sea-glass'],
    motions: ['glow', 'bloom', 'jelly', 'lift', 'shimmer', 'wiggle', 'press-3d', 'sway', 'peek', 'nod'],
    names: [
      '晨光暖枕', '晒太阳钮', '金黄向日葵', '窗口日照', '云边晴天', '蜂蜜甜滴', '蒲公英风', '彩虹弯桥', '小灯笼暖', '日出地平',
      '奶油吐司光', '橘子汽水晴', '午后打盹', '暖橙印章', '麦浪阳光', '初晴邮票', '太阳笑脸币', '金色泡泡', '晴朗票根', '光斑书签',
      '暖风挂牌', '蜜桃晚霞', '日光玻璃', '太阳帽檐', '小太阳弹跳', '晴空贴纸', '阳光便签', '暖融融键', '晨露折射', '向阳拱门',
      '柠檬日光', '温暖回响', '明朗对话框', '金色软糖', '晴天鹅卵石', '暖阳双拼', '日光织布', '晨曦叠影', '太阳蜡笔框', '明媚小窗',
      '朝霞微风', '琥珀光束', '暖茶日光', '小晴天徽章', '日光漂浮球', '暖心光环', '晴空花边', '向阳叶子', '太阳手账贴', '明日大晴',
    ],
    labels: [
      '晒晒太阳', '明天大晴', '暖融融的', '接住阳光', '向阳生长', '吹蒲公英', '遇见彩虹', '加点甜度', '窗边发光', '点亮暖灯',
      '好心情+', '晴朗出发', '暖风吹来', '微笑一下', '收集光斑', '日出可见', '元气满满', '金光闪闪', '心情放晴', '晒走烦恼',
      '温暖如初', '拥抱晴天', '温柔发光', '早安太阳', '晴空万里', '暖意上线', '光线正好', '蜜糖时刻', '阳光满怀', '心里有光',
      '追光而行', '午后晴朗', '小确幸光', '暖阳相伴', '自带光芒', '晴天约定', '暖呼呼的', '向光而去', '光阴温柔', '明媚如你',
      '朝气蓬勃', '日光收藏', '暖色心情', '晴日小票', '晒晒被子', '暖阳落肩', '花开见晴', '灿烂此刻', '风和日丽', '一切明亮',
    ],
    sublabels: ['SUNNY', 'WARM', 'GLOW', '08:00', 'LIGHT', 'GOLD', 'HAPPY', 'CLEAR', 'HOPE', 'DAY'],
    blessings: [
      '今天的云已经替你让开啦，晒一会儿太阳吧',
      '这束温暖的光，刚刚精准落在了你的心愿上',
      '愿你像向日葵一样，总能一眼望见好天气',
      '把烦恼摊开晒一晒，它们很快就会变轻',
      '你的心愿已经被放进最暖的窗台了',
    ],
  },

  /* 2. BOTANICAL (50) */
  {
    category: 'botanical',
    prefix: 'bot',
    motifs: ['sprout', 'clover', 'daisy', 'tulip', 'ginkgo', 'leaf-single', 'cactus', 'sakura', 'berry-branch', 'pine'],
    palettes: [
      { bg: '#ECF8EC', bg2: '#D3F0D5', ink: '#1E3F27', accent: '#4D9A5D', border: '#275734', shadow: '#8AC994', cheek: '#F6A5B5' },
      { bg: '#F4FAEC', bg2: '#DFEECB', ink: '#2B3E1C', accent: '#75A843', border: '#3E5E24', shadow: '#A8CA7D', cheek: '#F5B58B' },
      { bg: '#FFF4F6', bg2: '#FDE0E7', ink: '#4A2431', accent: '#EC7D99', border: '#753B4E', shadow: '#EFA6B9', cheek: '#FF9EB5' },
      { bg: '#FBF7E6', bg2: '#F4E7B6', ink: '#3D351A', accent: '#D8A82A', border: '#5D4E1D', shadow: '#DCC06A', cheek: '#F49D88' },
      { bg: '#EFF8F4', bg2: '#CEEBE0', ink: '#183C34', accent: '#36947A', border: '#215A4C', shadow: '#7BC4B0', cheek: '#F7A9A8' },
    ],
    shapes: ['leaf', 'pill', 'stamp', 'tag', 'squircle', 'pebble', 'bookmark', 'scallop', 'sticker', 'arch', 'ticket', 'split-pill', 'crayon-box', 'arcade', 'coin', 'cloud', 'bubble', 'stacked', 'notebook', 'floating-orb'],
    crafts: ['flat-soft', 'paper-press', 'cartoon-ink', 'watercolor', 'stitched', 'crayon-wax', 'clay-puff', 'risograph', 'chalk-soft', 'woodblock'],
    motions: ['bloom', 'sway', 'lift', 'jelly', 'wiggle', 'peek', 'glow', 'press-3d', 'shimmer', 'nod'],
    names: [
      '破土小嫩芽', '四叶幸运草', '白雏菊花盘', '春日郁金香', '金秋银杏扇', '森系绿叶钮', '胖胖仙人掌', '樱吹雪花瓣', '小红果枝桠', '山间小松树',
      '青苔鹅卵石', '植物标本签', '种子小信封', '花房玻璃窗', '雨后嫩叶', '薄荷清风丸', '草坪野餐垫', '森林邮票', '干花书签', '绿意软糖',
      '春芽弹跳键', '蕨类卷曲', '花园入场券', '青苹果叶子', '苔藓缝线钮', '花瓣印章', '清晨露珠叶', '橄榄枝平和', '竹节青青', '手绘花草框',
      '抹茶小方糕', '蒲公英草地', '盆栽小挂牌', '花蜜泡泡', '山茶微甜', '青草味便签', '森呼吸双拼', '原野风铃叶', '草木叠影', '花开拱门',
      '种子发芽币', '森林对话泡', '枝头新绿', '暖春贴纸', '草帽花环', '松果小印', '绿意浮球', '田野风车花', '安静生长钮', '万物可爱',
    ],
    labels: [
      '悄悄发芽', '幸运+1', '开朵小花', '春天来了', '落叶温柔', '深呼吸绿', '浇浇水吧', '樱花落肩', '摘颗小红果', '去森林里',
      '慢慢长大', '种下心愿', '万物生长', '绿意盎然', '闻闻花香', '自带春风', '自在舒展', '向春而行', '留住春光', '生机勃勃',
      '花期将至', '收集落叶', '松弛如草', '静待花开', '一片新绿', '花园漫步', '清风拂叶', '枝繁叶茂', '草木知心', '轻轻绽放',
      '小芽冒头', '森系治愈', '花开满路', '沾点幸运', '绿荫乘凉', '自然醒来', '春和景明', '微风草香', '结出甜果', '安心扎根',
      '一叶知秋', '花间小憩', '青草软软', '树洞倾听', '花语传情', '野蛮生长', '林间慢走', '点缀春天', '绿意收藏', '岁岁常青',
    ],
    sublabels: ['BLOOM', 'LEAF', 'SPRING', 'SEED', 'GREEN', 'FLORA', 'GROW', 'LUCK', 'MOSS', 'BUD'],
    blessings: [
      '你的心愿已经埋进松软的泥土里，正在悄悄冒芽',
      '送你一片四叶草，愿好事不请自来',
      '不用急着开花，扎根的每一天都很了不起',
      '森林里的风正带着你的愿望穿过树梢',
      '已经替你的心愿浇好水啦，静待满树繁花',
    ],
  },

  /* 3. CELESTIAL (50) */
  {
    category: 'celestial',
    prefix: 'sky',
    motifs: ['moon-crescent', 'star-four', 'shooting-star', 'saturn', 'constellation', 'full-moon', 'star-cluster', 'eclipse', 'night-cloud', 'comet'],
    palettes: [
      { bg: '#2B3058', bg2: '#3B4275', ink: '#FFF8E7', accent: '#FFD166', border: '#9DA7E8', shadow: '#1B1F3B', cheek: '#FFADBC' },
      { bg: '#EFF1FF', bg2: '#DDE2FF', ink: '#252654', accent: '#6C73E8', border: '#3A3E82', shadow: '#A7AEEC', cheek: '#FFA8C5' },
      { bg: '#F4EEFF', bg2: '#E5D8FF', ink: '#31214F', accent: '#8E6CEF', border: '#4C3678', shadow: '#BCA6F2', cheek: '#FFAFCC' },
      { bg: '#212B45', bg2: '#2E3D63', ink: '#F7F3E3', accent: '#93C5FD', border: '#7AA7E8', shadow: '#131A2C', cheek: '#F9A8D4' },
      { bg: '#FFF9EC', bg2: '#F5E9FF', ink: '#2E2B52', accent: '#7B74E6', border: '#433E7A', shadow: '#C3BDF0', cheek: '#FFB3C6' },
    ],
    shapes: ['pill', 'coin', 'ticket', 'stamp', 'cloud', 'arch', 'squircle', 'sticker', 'floating-orb', 'bookmark', 'split-pill', 'pebble', 'arcade', 'scallop', 'crayon-box', 'bubble', 'tag', 'stacked', 'notebook', 'leaf'],
    crafts: ['starlight-tint', 'flat-soft', 'cartoon-ink', 'sea-glass', 'watercolor', 'clay-puff', 'paper-press', 'crayon-wax', 'risograph', 'stitched'],
    motions: ['glow', 'shimmer', 'lift', 'sway', 'bloom', 'jelly', 'wiggle', 'peek', 'press-3d', 'nod'],
    names: [
      '弯月摇篮', '四角星光', '流星许愿丸', '土星光环钮', '连线星座图', '满月笑脸币', '碎星银河粒', '日食小开关', '晚安云朵枕', '扫帚小彗星',
      '星河入场券', '月光邮票', '银河书签', '北极星指南', '蓝调黄昏窗', '摘星贴纸', '梦境软胶囊', '星辰蜡笔框', '暮色漂浮球', '星空弹跳键',
      '月牙挂牌', '星星糖果罐', '天鹅座信笺', '宇宙双拼钮', '微光云朵', '星轨鹅卵石', '银河对话泡', '星夜叠影卡', '满天繁星钮', '月相小花边',
      '晚风星尘', '深蓝梦航', '紫罗兰极光', '月亮邮差', '流星雨票根', '星愿手账页', '银白月桂叶', '小行星徽章', '星辉透明玻璃', '夜空缝线钮',
      '枕着星星睡', '星月同辉', '银河慢车票', '流星落袋', '宇宙温柔波', '月光小拱门', '星光闪烁印', '夜航明灯', '星云棉花糖', '万事胜意星',
    ],
    labels: [
      '摘颗星星', '今晚好梦', '对流星许愿', '环游土星', '点亮星座', '月圆人安', '撒一把星光', '切换夜色', '枕云入睡', '追赶彗星',
      '银河来信', '星辰作伴', '美梦成真', '晚安世界', '宇宙偏爱', '满眼星河', '星光不负', '月色真美', '漫步太空', '许愿成功',
      '星月相随', '点点微光', '奔赴星海', '好运降临', '心有明月', '星夜温柔', '穿过银河', '收藏星光', '睡个好觉', '奇迹发生',
      '星途坦荡', '月光洒满', '闪闪发光', '梦里见呀', '星轨交汇', '揽月入怀', '夜色轻柔', '宇宙回音', '星愿启程', '银河漫游',
      '守望星空', '星河滚烫', '月落肩头', '繁星闪烁', '静谧良夜', '星光护航', '遥望银河', '一颗幸运星', '星梦奇缘', '晚风安神',
    ],
    sublabels: ['STAR', 'MOON', 'DREAM', 'ORBIT', 'NOVA', 'NIGHT', 'WISH', 'GLOW', 'SKY', 'COSMOS'],
    blessings: [
      '刚才划过的那颗流星，已经悄悄签收了你的心愿',
      '月亮替你把愿望挂在了最亮的那片云上',
      '愿你每个夜晚都有好梦，醒来时满眼星光',
      '宇宙很大，但你的小小愿望刚好被听见了',
      '这颗星星今晚专门为你亮着',
    ],
  },

  /* 4. CRAYON KID FACES (50) */
  {
    category: 'crayon-kids',
    prefix: 'kid',
    motifs: [
      'kid-curly', 'kid-pigtails', 'kid-sprout', 'kid-wink', 'kid-sunhat',
      'kid-glasses', 'kid-sleepy', 'kid-star-eyes', 'kid-freckles', 'kid-catbeanie',
      'kid-flower-ear', 'kid-wonder', 'kid-hoodie', 'kid-gaptooth', 'kid-bubble',
      'kid-cloudhair', 'kid-crown', 'kid-shy', 'kid-beret', 'kid-heartcheek',
    ],
    palettes: [
      { bg: '#FFF7F2', bg2: '#FFE6DC', ink: '#42251F', accent: '#F27059', border: '#42251F', shadow: '#F4A593', cheek: '#FF8FA3' },
      { bg: '#FFFBEF', bg2: '#FCEEC7', ink: '#3F2B1D', accent: '#F4A261', border: '#4F3421', shadow: '#E8BC83', cheek: '#FF9797' },
      { bg: '#F4FAF2', bg2: '#DCF1D7', ink: '#253B24', accent: '#6AB06A', border: '#2E4C2D', shadow: '#9FD09F', cheek: '#FF9AA2' },
      { bg: '#F2F8FF', bg2: '#D9EBFF', ink: '#21354D', accent: '#5B9DF0', border: '#284566', shadow: '#9BC4F5', cheek: '#FFA3B5' },
      { bg: '#FDF4FF', bg2: '#F3DEFA', ink: '#3E2247', accent: '#C07AD9', border: '#543061', shadow: '#D8ACE8', cheek: '#FF9AB8' },
    ],
    shapes: ['crayon-box', 'sticker', 'coin', 'bubble', 'cloud', 'pebble', 'stamp', 'pill', 'squircle', 'floating-orb', 'scallop', 'tag', 'ticket', 'arcade', 'split-pill', 'stacked', 'notebook', 'arch', 'bookmark', 'leaf'],
    crafts: ['crayon-wax', 'cartoon-ink', 'paper-press', 'flat-soft', 'clay-puff', 'stitched', 'watercolor', 'risograph', 'chalk-soft', 'woodblock'],
    motions: ['nod', 'wiggle', 'jelly', 'peek', 'bloom', 'lift', 'press-3d', 'sway', 'glow', 'shimmer'],
    names: [
      '卷毛红脸蛋', '双马尾哈哈', '头顶发芽宝', '眨眼吐舌头', '草帽晴天娃', '圆眼镜乖宝', '打盹小团子', '星星眼小孩', '小雀斑咧嘴', '猫耳帽萌娃',
      '耳边簪花娃', '哇哦好奇宝', '雨衣兜帽娃', '缺牙大笑宝', '吹泡泡小孩', '云朵蓬蓬头', '小皇冠宝贝', '害羞探头娃', '小画家贝雷', '爱心苹果肌',
      '蜡笔笑脸贴', '涂鸦幼儿园', '彩铅红扑扑', '油画棒团子', '捏捏小胖脸', '童真泡泡话', '蜡笔邮票娃', '童颜小徽章', '笑眯眯挂牌', '蜡笔双拼娃',
      '涂鸦日记本', '软糯棉花娃', '歪头杀小孩', '暖心小太阳娃', '青草地奔跑', '蓝天涂鸦脸', '樱桃红脸颊', '彩虹蜡笔盒', '糖果笑脸印', '午睡小枕头',
      '放学回家娃', '数星星小孩', '踩水坑开心', '举高高宝贝', '小手拉大手', '永远像小孩', '童话折纸娃', '画本里的笑', '无忧无虑宝', '纯粹开心果',
    ],
    labels: [
      '笑一下嘛', '超开心的', '头顶发芽', '眨眨眼睛', '去晒太阳', '认真许愿', '呼呼大睡', '眼里有光', '哈哈大笑', '喵呜贴贴',
      '送你朵花', '哇好神奇', '不怕下雨', '露齿大笑', '吹个泡泡', '软乎乎的', '今天最棒', '有点害羞', '画个心愿', '满脸欢喜',
      '捏捏脸蛋', '像小孩一样', '无忧无虑', '蹦蹦跳跳', '纯真满分', '红扑扑的', '开心冒泡', '快乐长大', '平安顺遂', '保持童心',
      '乖乖吃饭', '早点睡觉', '抱一抱呀', '手拉着手', '天天开心', '童真不灭', '笑口常开', '软萌治愈', '画满晴天', '小小骄傲',
      '好奇满满', '自由奔跑', '甜到心里', '幸福发芽', '永远可爱', '轻轻一吻', '满分笑容', '治愈瞬间', '童年味道', '世界真好',
    ],
    sublabels: ['SMILE', 'CRAYON', 'KID', 'BLUSH', 'GIGGLE', 'PURE', 'JOY', 'YAY', 'DRAW', 'LOVE'],
    blessings: [
      '圆滚滚的蜡笔小朋友朝你挥了挥手：愿你每天都这么开心！',
      '保持一颗像蜡笔画一样简单纯真的心吧',
      '小朋友把最红的一支蜡笔借给你，把愿望涂满啦',
      '笑一笑，好运就会顺着红扑扑的脸颊跑进来',
      '愿你永远被温柔宠爱，像无忧无虑的小孩',
    ],
  },

  /* 5. OCEAN (50) */
  {
    category: 'ocean',
    prefix: 'sea',
    motifs: ['wave', 'shell', 'paper-boat', 'whale', 'jellyfish', 'starfish', 'drift-bottle', 'bubbles', 'lighthouse', 'coral'],
    palettes: [
      { bg: '#EAF6FF', bg2: '#CCE8FF', ink: '#163B57', accent: '#2D9CDB', border: '#1D4F73', shadow: '#8AC8F0', cheek: '#FF9E9E' },
      { bg: '#EBF9F7', bg2: '#C7EFE9', ink: '#144140', accent: '#26A69A', border: '#1C5B5A', shadow: '#7ED4CA', cheek: '#FFA89A' },
      { bg: '#F1F5FF', bg2: '#D8E3FF', ink: '#1D2F59', accent: '#4C7BF4', border: '#2A437A', shadow: '#9CB6F5', cheek: '#FFB0C8' },
      { bg: '#FFF7F2', bg2: '#E7F5FF', ink: '#1E3C52', accent: '#F28482', border: '#2E5673', shadow: '#A4D0ED', cheek: '#FF9E9E' },
      { bg: '#F5FBFF', bg2: '#DAF0FA', ink: '#173A4C', accent: '#38BDF8', border: '#225975', shadow: '#95D6F2', cheek: '#FFA6B8' },
    ],
    shapes: ['scallop', 'pill', 'pebble', 'cloud', 'ticket', 'stamp', 'sticker', 'coin', 'squircle', 'bookmark', 'arch', 'bubble', 'tag', 'split-pill', 'arcade', 'crayon-box', 'stacked', 'notebook', 'floating-orb', 'leaf'],
    crafts: ['sea-glass', 'watercolor', 'cartoon-ink', 'clay-puff', 'flat-soft', 'paper-press', 'crayon-wax', 'risograph', 'stitched', 'chalk-soft'],
    motions: ['sway', 'lift', 'jelly', 'shimmer', 'bloom', 'wiggle', 'peek', 'glow', 'press-3d', 'nod'],
    names: [
      '白浪卷卷钮', '扇贝花边卡', '折纸小帆船', '鲸鱼喷喷泉', '透亮水母伞', '橘色小海星', '心愿漂流瓶', '咕噜海泡泡', '海岸小灯塔', '浅海珊瑚枝',
      '海玻璃鹅卵', '咸味海风票', '潮汐邮票', '浪花贴纸', '碧海软胶囊', '沙滩脚印牌', '珍珠贝壳币', '蔚蓝小拱门', '海洋手账签', '气泡弹跳键',
      '水波双拼钮', '海鸥对话泡', '蓝白条纹签', '深海蜡笔框', '浪尖浮球钮', '夏威夷浅滩', '海盐冰淇淋', '静谧海湾卡', '潮落捡贝壳', '港口微风叶',
      '海面碎金光', '晴蓝叠影卡', '珊瑚礁缝线', '冲浪板书签', '蓝色玻璃珠', '鲸歌回响钮', '椰风小岛券', '海雾轻柔贴', '潜入蔚蓝钮', '帆影点点',
      '浪花轻拍岸', '潮汐日历签', '海豚跃起丸', '海盐苏打水', '漂流信封钮', '远航罗盘海', '海边日落窗', '贝壳风铃响', '水波粼粼币', '自由如海风',
    ],
    labels: [
      '听海浪声', '捡枚贝壳', '纸船启航', '鲸鱼跃起', '漂浮一下', '海星眨眼', '寄漂流瓶', '吐个泡泡', '灯塔指路', '漫步珊瑚',
      '吹吹海风', '去海边吧', '自由如风', '潜入蔚蓝', '海盐微甜', '浪花拍岸', '乘风破浪', '看一次海', '心如止水', '扬帆远航',
      '潮起潮落', '海阔天空', '岛屿假期', '海面发光', '随波晃荡', '清凉一夏', '蓝天碧海', '寄给大海', '海风轻拂', '温柔潮汐',
      '拾起珍珠', '帆影轻轻', '听见鲸歌', '踏浪而行', '海盐汽水', '蔚蓝心情', '漂向远方', '海边散步', '浪尖起舞', '安稳泊岸',
      '阳光海滩', '星落大海', '水清沙白', '自在游弋', '海鸥伴飞', '潮声助眠', '海洋拥抱', '清爽出发', '逐浪而行', '奔赴山海',
    ],
    sublabels: ['OCEAN', 'WAVE', 'TIDE', 'SHELL', 'SAIL', 'BLUE', 'BREEZE', 'SEA', 'CORAL', 'DRIFT'],
    blessings: [
      '你的心愿已经装进透明漂流瓶，顺着温暖洋流出发啦',
      '海风把你的忧虑吹散在浪花里了',
      '大鲸鱼替你把愿望托上了海面，闪闪发光',
      '愿你拥有像大海一样辽阔而自由的心情',
      '海边灯塔亮起来了，好消息正在靠岸',
    ],
  },

  /* 6. CREATURES (50) */
  {
    category: 'creatures',
    prefix: 'bio',
    motifs: ['cat-paw', 'kitten', 'bird', 'butterfly', 'bunny', 'snail', 'fox', 'duckling', 'sheep', 'firefly'],
    palettes: [
      { bg: '#FFF5EF', bg2: '#FDE3D2', ink: '#442A1D', accent: '#E5805B', border: '#543423', shadow: '#E8A88C', cheek: '#FF9EAA' },
      { bg: '#FFF9EC', bg2: '#FCE8BC', ink: '#463116', accent: '#EAB348', border: '#5C411C', shadow: '#E5C072', cheek: '#FFA69E' },
      { bg: '#F4F8FF', bg2: '#DCE9FF', ink: '#223352', accent: '#6495ED', border: '#2E4670', shadow: '#A1BEF2', cheek: '#FFA8BE' },
      { bg: '#F3FAF2', bg2: '#D8F0D6', ink: '#213B22', accent: '#6BB068', border: '#2E522F', shadow: '#9CD19A', cheek: '#FFA6B4' },
      { bg: '#FFF4F8', bg2: '#FCE0EC', ink: '#4A2233', accent: '#E67AA3', border: '#662F46', shadow: '#EBA6C0', cheek: '#FF94B2' },
    ],
    shapes: ['pill', 'cloud', 'sticker', 'bubble', 'pebble', 'squircle', 'coin', 'floating-orb', 'stamp', 'arcade', 'tag', 'scallop', 'crayon-box', 'ticket', 'split-pill', 'stacked', 'bookmark', 'arch', 'notebook', 'leaf'],
    crafts: ['cartoon-ink', 'clay-puff', 'flat-soft', 'crayon-wax', 'stitched', 'paper-press', 'watercolor', 'risograph', 'chalk-soft', 'woodblock'],
    motions: ['peek', 'jelly', 'wiggle', 'nod', 'lift', 'bloom', 'sway', 'press-3d', 'glow', 'shimmer'],
    names: [
      '粉色猫肉垫', '奶呼呼小猫', '枝头胖小鸟', '蝴蝶停肩上', '长耳小白兔', '慢慢小蜗牛', '暖橘小狐狸', '摇摆小黄鸭', '云朵绵羊咩', '夏夜小萤火',
      '毛茸茸软钮', '小爪印邮票', '宠物小挂牌', '鸟鸣对话泡', '兔耳弹跳键', '猫咪蹭蹭贴', '蝶舞花边钮', '蜗牛不着急', '狐狸尾巴扫', '小鸭戏水丸',
      '数绵羊晚安', '萤火虫提灯', '小动物双拼', '动物园票根', '肉垫鹅卵石', '小鸟书签签', '毛绒缝线钮', '童话森林兽', '软萌小徽章', '蜡笔小猫框',
      '呼噜呼噜键', '小兔萝卜田', '蝴蝶结小鸟', '青蛙荷叶跳', '小狗摇尾巴', '刺猬圆滚滚', '锦鲤游过来', '蜜蜂采甜蜜', '生灵手账贴', '暖心叠影兽',
      '森林小伙伴', '猫猫晒太阳', '小鸟报喜窗', '萤火漂浮球', '乖巧蹲蹲钮', '绵羊绒软垫', '蝴蝶彩纸签', '小鹿林间跃', '自然伙伴币', '万物皆有灵',
    ],
    labels: [
      '按按猫爪', '抱抱小猫', '听鸟唱歌', '蝴蝶飞来', '兔兔加油', '慢慢走呀', '遇见狐狸', '嘎嘎开心', '数只绵羊', '提灯萤火',
      '毛茸茸的', '来贴贴呀', '好事报喜', '翩翩起舞', '竖起耳朵', '不急不慌', '聪明机灵', '悠闲戏水', '软绵绵的', '点亮夏夜',
      '呼噜呼噜', '蹭蹭好运', '自由飞翔', '轻盈落肩', '蹦蹦跳跳', '稳步向前', '温暖陪伴', '鸭力全消', '好梦绵绵', '微光引路',
      '可爱暴击', '撒娇一下', '春风捎信', '破茧成蝶', '乖巧等待', '悠然自得', '小狐狸笑', '摇摇摆摆', '云朵抱抱', '草丛闪光',
      '治愈陪伴', '喵星来信', '清脆啾啾', '好运落脚', '满格元气', '步履从容', '暖橘毛绒', '轻松自在', '软萌安睡', '生灵祝福',
    ],
    sublabels: ['MEOW', 'PAW', 'CHIRP', 'FLUTTER', 'HOP', 'SLOW', 'FOX', 'DUCK', 'FLUFF', 'GLOW'],
    blessings: [
      '一只圆滚滚的小猫用粉肉垫替你按下了同意键',
      '枝头的小鸟衔走了你的心愿，飞向最晴朗的方向',
      '小蜗牛说：慢一点也没关系，好风景都会等你',
      '夏夜的小萤火虫正排成队，照亮你接下来的路',
      '毛茸茸的小伙伴们决定一起守护你这个愿望',
    ],
  },

  /* 7. EARTH (50) */
  {
    category: 'earth',
    prefix: 'ear',
    motifs: ['mountain', 'hills', 'pebbles', 'tent', 'wood-ring', 'wheat', 'acorn', 'terrace', 'compass', 'footpath'],
    palettes: [
      { bg: '#F8F2E8', bg2: '#EBDEC9', ink: '#3E2B1C', accent: '#B87D4B', border: '#543A26', shadow: '#C9A882', cheek: '#E89984' },
      { bg: '#F4F5EC', bg2: '#E1E5CE', ink: '#2F3622', accent: '#7D8E52', border: '#465230', shadow: '#ABB789', cheek: '#E8A586' },
      { bg: '#FBF1EA', bg2: '#F2DAC9', ink: '#47281B', accent: '#C96D4B', border: '#663B2A', shadow: '#DBA088', cheek: '#F09D8B' },
      { bg: '#F3F2EE', bg2: '#E2DFD6', ink: '#35322C', accent: '#8C8272', border: '#524C42', shadow: '#B5AFA2', cheek: '#E6A091' },
      { bg: '#FCF6E6', bg2: '#F3E3BD', ink: '#423319', accent: '#C7963E', border: '#634D25', shadow: '#D9BD82', cheek: '#EC9E84' },
    ],
    shapes: ['pebble', 'squircle', 'tag', 'stamp', 'ticket', 'arch', 'pill', 'bookmark', 'stacked', 'notebook', 'crayon-box', 'coin', 'arcade', 'split-pill', 'sticker', 'scallop', 'cloud', 'bubble', 'floating-orb', 'leaf'],
    crafts: ['woodblock', 'paper-press', 'flat-soft', 'cartoon-ink', 'stitched', 'crayon-wax', 'clay-puff', 'watercolor', 'risograph', 'chalk-soft'],
    motions: ['lift', 'press-3d', 'sway', 'glow', 'jelly', 'bloom', 'wiggle', 'shimmer', 'peek', 'nod'],
    names: [
      '远山雪顶钮', '柔和丘陵线', '叠叠鹅卵石', '旷野小帐篷', '时光木年轮', '丰收金麦穗', '秋日小橡果', '梯田等高线', '旷野指南针', '林间小石径',
      '陶土手作块', '原木挂牌签', '山野邮票', '徒步入场券', '红泥小拱门', '大地软胶囊', '石板印章币', '禾风书签', '牛皮纸便签', '山岚双拼钮',
      '原野蜡笔框', '踏实按压键', '暖褐叠影卡', '粗布缝线钮', '秋风贴纸', '溪边圆石头', '大地对话泡', '稻田花边卡', '木刻质感钮', '山谷浮球签',
      '泥土芬芳叶', '旷野云朵钮', '松弛营地牌', '麦田守望签', '暖陶软枕键', '山泉清风丸', '稳稳落地钮', '四季流转币', '落叶归根签', '大地回音窗',
      '远足车票根', '山脊水彩钮', '质朴手账页', '岩石平衡石', '暖棕棉麻钮', '丰盈秋收印', '故乡泥土味', '长路漫漫签', '心安归处钮', '厚土载物',
    ],
    labels: [
      '去见群山', '翻过小丘', '稳稳当当', '旷野露营', '刻下年轮', '静待丰收', '藏颗橡果', '步步登高', '找准方向', '慢慢赶路',
      '脚踏实地', '回到大地', '心安归处', '山高水长', '松弛片刻', '闻闻泥土', '踏青出发', '秋实累累', '自在原野', '稳步向前',
      '山野清风', '不疾不徐', '厚积薄发', '林间漫游', '扎根泥土', '远方有路', '静听风声', '踏实生活', '收获满满', '大地温柔',
      '云淡风轻', '走过四季', '山川湖海', '安稳踏实', '质朴美好', '向山而行', '一岁一礼', '田野风来', '从容不迫', '归园田居',
      '拾级而上', '心有山海', '暖土生花', '步履不停', '岁月静好', '山间小住', '风吹麦浪', '安然若素', '万里晴川', '大地托举',
    ],
    sublabels: ['EARTH', 'PEAK', 'STONE', 'CAMP', 'RING', 'WHEAT', 'ACORN', 'TRAIL', 'NORTH', 'HOME'],
    blessings: [
      '大地稳稳托住了你的脚步，放心大胆往前走吧',
      '像一棵树的年轮一样，你的每次坚持都在悄悄算数',
      '风吹过麦田，把丰收的好消息带回你身边',
      '去见群山吧，心里的石头都会变得像鹅卵石一样温润',
      '愿你走过的每一条小路，都通向踏实与欢喜',
    ],
  },

  /* 8. HEALING (50) */
  {
    category: 'healing',
    prefix: 'hea',
    motifs: ['teacup', 'cloud-smile', 'paper-plane', 'bandaid', 'origami', 'envelope', 'windchime', 'candle', 'yarn', 'pillow'],
    palettes: [
      { bg: '#EEF8F8', bg2: '#D4EEED', ink: '#1D3D3F', accent: '#56A3A6', border: '#2A595C', shadow: '#94CBCB', cheek: '#FFADAD' },
      { bg: '#FBF7F2', bg2: '#F3E7DA', ink: '#423329', accent: '#C69774', border: '#5E493B', shadow: '#D9BC9F', cheek: '#FF9E9E' },
      { bg: '#F4F3FB', bg2: '#E3E0F7', ink: '#2F2C4C', accent: '#8A84C8', border: '#464270', shadow: '#B7B2E3', cheek: '#FFABC2' },
      { bg: '#FFF6F5', bg2: '#FDE4E1', ink: '#4A2B29', accent: '#E58F89', border: '#6E403D', shadow: '#ECB4B0', cheek: '#FF9898' },
      { bg: '#F2F8F3', bg2: '#DCECE0', ink: '#243B2A', accent: '#6FA37B', border: '#36593F', shadow: '#A5CBB0', cheek: '#FFA8AE' },
    ],
    shapes: ['pill', 'cloud', 'squircle', 'envelope' in {} ? 'pill' : 'ticket', 'stamp', 'pebble', 'bubble', 'tag', 'bookmark', 'notebook', 'sticker', 'arch', 'coin', 'scallop', 'crayon-box', 'split-pill', 'arcade', 'stacked', 'floating-orb', 'leaf'],
    crafts: ['clay-puff', 'flat-soft', 'paper-press', 'stitched', 'watercolor', 'sea-glass', 'cartoon-ink', 'crayon-wax', 'chalk-soft', 'risograph'],
    motions: ['lift', 'sway', 'glow', 'jelly', 'shimmer', 'bloom', 'wiggle', 'peek', 'press-3d', 'nod'],
    names: [
      '热茶袅袅钮', '微笑白云枕', '放飞纸飞机', '爱心创可贴', '千纸鹤祈愿', '火漆小信封', '夏日晴风铃', '微光香薰烛', '暖暖毛线团', '蓬松软抱枕',
      '深呼吸胶囊', '温柔邮票', '慢生活车票', '抱抱对话框', '安心鹅卵石', '治愈手账页', '缝线小手帕', '暖心书签签', '晴雨挂牌', '柔雾玻璃钮',
      '轻盈纸鹤币', '晚风拱门窗', '蜡笔治愈框', '软绵弹跳键', '微甜双拼丸', '静谧叠影卡', '小憩棉花云', '安心贴纸', '清风花边签', '心灯浮球钮',
      '泡杯洋甘菊', '给自己的信', '轻轻拍拍肩', '烦恼清空键', '午后懒洋洋', '柔光小台灯', '毛衣暖意钮', '风铃叮当响', '折一颗星星', '舒展一下叶',
      '不焦虑小卡', '允许休息钮', '温柔接住你', '平静水波丸', '慢半拍邮差', '暖被窝贴贴', '治愈系印章', '轻声对自己', '细水长流签', '平安喜乐钮',
    ],
    labels: [
      '喝杯热茶', '躺进云朵', '放飞烦恼', '贴上治愈', '折千纸鹤', '寄封暖信', '听听风铃', '点支香烛', '织点温柔', '歇一会儿',
      '深呼吸呀', '抱抱自己', '慢一点吧', '没关系的', '允许休息', '已经很棒', '轻装上阵', '内心平静', '温柔以待', '烦恼飞走',
      '安心入睡', '给自己光', '松松肩膀', '静待清风', '一切会好', '被爱包围', '小憩片刻', '松弛感+', '心平气和', '暖意流淌',
      '轻轻呼气', '放过自己', '好好生活', '此刻安好', '细水长流', '慢慢恢复', '人间值得', '温柔拥抱', '自在如常', '收下安宁',
      '卸下疲惫', '心里有暖', '静静发呆', '云轻风淡', '平安顺意', '舒心自在', '岁月温良', '向内生长', '安然无恙', '治愈满分',
    ],
    sublabels: ['CALM', 'TEA', 'REST', 'SOFT', 'HEAL', 'PEACE', 'WARM', 'BREATHE', 'CHIME', 'COZY'],
    blessings: [
      '先深呼吸一下，你已经做得足够好啦',
      '这张创可贴专治今天所有的疲惫与小委屈',
      '纸飞机已经把沉重的心情带向远方了',
      '风铃响了一声，提醒你此刻可以安心歇一歇',
      '愿这杯热茶般的温柔，一直陪在你手边',
    ],
  },

  /* 9. LOVELY THINGS (50) */
  {
    category: 'lovely',
    prefix: 'lov',
    motifs: ['ribbon', 'heart-warm', 'balloon', 'bell', 'lollipop', 'gift', 'prism', 'key-charm', 'music-note', 'feather'],
    palettes: [
      { bg: '#FFF2F6', bg2: '#FCDCE8', ink: '#4B1F32', accent: '#E86C9A', border: '#6E2B47', shadow: '#EFA3BF', cheek: '#FF8FB3' },
      { bg: '#FFF6EB', bg2: '#FDE2C4', ink: '#4A2B18', accent: '#F28B50', border: '#6E3F23', shadow: '#F2B68D', cheek: '#FF9898' },
      { bg: '#F7F2FF', bg2: '#E7DAFF', ink: '#362152', accent: '#9B72F2', border: '#4F3078', shadow: '#C3A8F5', cheek: '#FFA8C8' },
      { bg: '#EFFAF7', bg2: '#D0F2E8', ink: '#1B4239', accent: '#3EB497', border: '#265E50', shadow: '#8AD6C2', cheek: '#FFA3B5' },
      { bg: '#FFFBEB', bg2: '#FCEBB8', ink: '#473314', accent: '#E8A825', border: '#694B1C', shadow: '#E8C56B', cheek: '#FF9E9E' },
    ],
    shapes: ['scallop', 'sticker', 'ticket', 'pill', 'coin', 'tag', 'stamp', 'squircle', 'ribbon' in {} ? 'bookmark' : 'bookmark', 'arch', 'cloud', 'bubble', 'split-pill', 'arcade', 'floating-orb', 'pebble', 'crayon-box', 'stacked', 'notebook', 'leaf'],
    crafts: ['clay-puff', 'cartoon-ink', 'flat-soft', 'sea-glass', 'paper-press', 'stitched', 'watercolor', 'risograph', 'crayon-wax', 'chalk-soft'],
    motions: ['bloom', 'jelly', 'shimmer', 'lift', 'wiggle', 'glow', 'peek', 'sway', 'press-3d', 'nod'],
    names: [
      '蝴蝶结丝带', '暖暖小红心', '轻盈氢气球', '清脆幸运铃', '旋涡棒棒糖', '拆开小礼物', '七彩水晶棱', '心愿小钥匙', '跳跃小音符', '轻柔白羽毛',
      '甜蜜幸运券', '樱桃糖邮票', '心动小挂牌', '浪漫花边钮', '闪耀贴纸包', '礼物丝带签', '玻璃弹珠币', '幸福小拱门', '甜度满分丸', '惊喜弹跳键',
      '美好双拼钮', '悄悄话泡泡', '糖霜软枕卡', '手账美物贴', '蜡笔爱心框', '幸运漂浮球', '粉彩叠影卡', '蕾丝缝线钮', '八音盒发条', '彩虹糖果粒',
      '小确幸印章', '好运叮当响', '心锁开启键', '气球放飞云', '丝绸蝴蝶页', '蜂蜜小甜饼', '星光礼盒钮', '浪漫旋律签', '轻羽鹅卵石', '美好收藏夹',
      '幸运降临币', '心愿包装纸', '玫瑰金丝带', '草莓牛奶丸', '闪亮小惊喜', '心动节拍键', '美好事物窗', '甜甜梦境贴', '好运连连签', '一切美好物',
    ],
    labels: [
      '系上好运', '收下喜欢', '放飞气球', '摇响幸运', '加颗甜糖', '拆开惊喜', '折射彩虹', '打开心门', '哼段小调', '轻如羽毛',
      '好事发生', '满怀期待', '遇见美好', '甜蜜+1', '幸运爆棚', '心愿达成', '收获惊喜', '温柔心动', '闪闪发亮', '幸福冒泡',
      '好运连连', '值得被爱', '满载而归', '甜度刚好', '开启新篇', '浪漫上线', '美好如约', '礼物送达', '悦耳回音', '轻盈自在',
      '心动信号', '幸运加持', '美好集邮', '糖分补给', '奇迹钥匙', '喜悦翻倍', '欢喜雀跃', '如愿以偿', '光彩夺目', '收藏美好',
      '浪漫满屋', '好运签收', '甜蜜日常', '惊喜连连', '幸运眷顾', '爱意满满', '欢呼雀跃', '如沐春风', '珍藏此刻', '万般美好',
    ],
    sublabels: ['LOVE', 'LUCK', 'GIFT', 'SWEET', 'CHARM', 'BELL', 'NOTE', 'GEM', 'BOW', 'YAY'],
    blessings: [
      '叮铃铃！你的专属好运已经被丝带仔细系好啦',
      '拆开这份小礼物，里面装满了正在赶来的好消息',
      '这把小小钥匙，马上就要打开下一扇惊喜之门',
      '愿所有闪闪发光的美好之物，都悄悄向你靠近',
      '一颗甜甜的糖果已经放进你的心愿口袋里啦',
    ],
  },

  /* 10. PLAYFUL CARTOON (50) */
  {
    category: 'cartoon',
    prefix: 'fun',
    motifs: ['spark-bolt', 'smiley-stamp', 'magic-wand', 'crown-mini', 'speech-heart', 'confetti', 'marshmallow', 'ticket-star', 'clover-pop', 'flag-happy'],
    palettes: [
      { bg: '#FFE9B8', bg2: '#FFD67A', ink: '#3B2314', accent: '#FF7849', border: '#3B2314', shadow: '#E07A3B', cheek: '#FF8A8A' },
      { bg: '#DDF6FF', bg2: '#B5EAFF', ink: '#1B2E47', accent: '#3B9EFF', border: '#1B2E47', shadow: '#4B96E8', cheek: '#FF9AB0' },
      { bg: '#E3FBE3', bg2: '#C0F5C0', ink: '#1E3A24', accent: '#38B864', border: '#1E3A24', shadow: '#54B875', cheek: '#FF9E9E' },
      { bg: '#FFE6EE', bg2: '#FFC4D8', ink: '#471E2E', accent: '#F25C8E', border: '#471E2E', shadow: '#E5749B', cheek: '#FF85A2' },
      { bg: '#EFE8FF', bg2: '#D8C7FF', ink: '#2F1F4D', accent: '#835CE8', border: '#2F1F4D', shadow: '#9070DF', cheek: '#FFA3BE' },
    ],
    shapes: ['arcade', 'sticker', 'bubble', 'stacked', 'split-pill', 'crayon-box', 'stamp', 'ticket', 'cloud', 'coin', 'squircle', 'pill', 'floating-orb', 'scallop', 'tag', 'pebble', 'bookmark', 'arch', 'notebook', 'leaf'],
    crafts: ['cartoon-ink', 'risograph', 'clay-puff', 'crayon-wax', 'flat-soft', 'stitched', 'paper-press', 'chalk-soft', 'watercolor', 'sea-glass'],
    motions: ['press-3d', 'jelly', 'wiggle', 'peek', 'nod', 'bloom', 'lift', 'shimmer', 'glow', 'sway'],
    names: [
      '能量小闪电', '开心大笑章', '哔哔魔法棒', '迷你小皇冠', '爱心漫画泡', '彩纸礼花筒', '软弹棉花糖', '星光游乐券', '四叶加号块', '出发小彩旗',
      '咔哒街机钮', '翘角大贴纸', '漫画感弹框', '错位波普卡', '双色胶囊键', '手绘蜡笔钮', '奇趣小邮票', '游乐园门票', '弹弹云朵键', '卡通硬币章',
      '圆滚方块钮', '果冻软胶囊', '探头小彩蛋', '饼干花边钮', '快乐小挂牌', '跳跳鹅卵石', '元气小书签', '魔法传送门', '涂鸦便签条', '弹力绿叶子',
      '超级赞按压', '噗嗤冒泡键', '糖豆立体钮', '彩虹叠叠乐', '叮咚开关丸', '快乐加速器', '灵感爆米花', '好运扭蛋机', '魔法咒语牌', '趣味印泥章',
      '冲呀小火箭', '元气充能键', '笑哈哈彩蛋', '碰拳加油钮', '快乐发射台', '脑洞打开窗', '像素风软糖', '彩旗飘飘签', '童趣魔术盒', '今天超厉害',
    ],
    labels: [
      '能量满格', '哈哈戳我', '施个魔法', '今日冠军', '发射爱心', '放个礼花', '捏捏软糖', '快乐入场', '好运+99', '立刻出发',
      '按下去吧', '撕开贴纸', '说句好话', '双倍快乐', '一键开心', '灵感来了', '彩蛋掉落', '游乐时间', '弹一弹呀', '集赞一枚',
      '冲鸭加油', '软弹果冻', '哇塞触发', '咬口饼干', '挂上笑脸', '蹦一下吧', '做个记号', '打开奇遇', '记下灵感', '轻快起跳',
      '超级棒的', '咕噜冒泡', '扭个好运', '层层惊喜', '叮咚开机', '烦恼退散', '灵感爆发', '许愿加速', '咒语生效', '盖章通过',
      '火箭升空', '元气爆棚', '笑出声来', '击掌庆祝', '发射快乐', '脑洞大开', '软萌一击', '胜利插旗', '变出好运', '今天超赞',
    ],
    sublabels: ['POP!', 'BOOM', 'MAGIC', 'WIN', 'YAY!', 'FUN', 'PLAY', 'GO!', 'PLUS', 'BING'],
    blessings: [
      '咔哒！魔法开关已按下，快乐能量瞬间充满！',
      '砰！漫天五彩纸屑正在为你的心愿庆祝！',
      '小皇冠已经稳稳戴在你头上啦，今天你最棒',
      '扭蛋机滚出了一颗隐藏款超幸运金蛋！',
      '魔法棒轻轻一挥：愿你所想，统统有趣又顺意！',
    ],
  },
];

// Deterministic builder producing exactly 500 distinct, well-balanced buttons (50 per theme)
function buildButtonCatalog(): WishButtonSpec[] {
  const catalog: WishButtonSpec[] = [];
  let globalIndex = 1;

  for (let tIdx = 0; tIdx < THEME_SEEDS.length; tIdx++) {
    const seed = THEME_SEEDS[tIdx];

    for (let i = 0; i < 50; i++) {
      const shape = seed.shapes[(i * 3 + Math.floor(i / 20)) % seed.shapes.length];
      const craft = seed.crafts[(i * 5 + Math.floor(i / 10) * 2) % seed.crafts.length];
      const motion = seed.motions[(i * 7 + tIdx) % seed.motions.length];
      const motif = seed.motifs[i % seed.motifs.length];
      const palette = seed.palettes[(i + Math.floor(i / 10)) % seed.palettes.length];

      // Vary icon layout authentically based on shape so each button looks thoughtfully composed
      let iconPosition: IconPosition = 'left';
      if (shape === 'coin' || shape === 'arch') {
        iconPosition = i % 3 === 0 ? 'only' : 'top';
      } else if (shape === 'floating-orb') {
        iconPosition = 'badge';
      } else if (shape === 'stamp') {
        iconPosition = i % 2 === 0 ? 'top' : 'left';
      } else if (shape === 'ticket' || shape === 'bookmark') {
        iconPosition = i % 2 === 0 ? 'left' : 'right';
      } else if (i % 7 === 5) {
        iconPosition = 'right';
      } else if (i % 11 === 9) {
        iconPosition = 'badge';
      }

      const num = String(i + 1).padStart(2, '0');
      const tilt =
        shape === 'sticker' || craft === 'crayon-wax'
          ? ((i % 5) - 2) * 1.1
          : shape === 'stamp'
            ? ((i % 3) - 1) * 0.8
            : 0;

      const size: 'sm' | 'md' | 'lg' = i % 9 === 0 ? 'lg' : i % 7 === 0 ? 'sm' : 'md';
      const needsSublabel =
        shape === 'ticket' || shape === 'stamp' || shape === 'notebook' || (i % 8 === 3 && iconPosition !== 'only');

      catalog.push({
        id: `${seed.prefix}-${num}`,
        index: globalIndex++,
        kind: 'classic',
        name: seed.names[i],
        label: seed.labels[i],
        sublabel: needsSublabel ? seed.sublabels[i % seed.sublabels.length] : undefined,
        category: seed.category,
        shape,
        craft,
        motion,
        motif,
        iconPosition,
        palette,
        tilt,
        size,
        sparkle: i % 6 === 0,
        blessing: seed.blessings[i % seed.blessings.length],
      });
    }
  }

  return catalog;
}

export const CLASSIC_BUTTON_CATALOG: WishButtonSpec[] = buildButtonCatalog();

export const BUTTON_CATALOG: WishButtonSpec[] = [
  ...CLASSIC_BUTTON_CATALOG,
  ...MIMETIC_BUTTON_CATALOG,
];

export { MIMETIC_BUTTON_CATALOG };

export const BUTTON_BY_ID: Record<string, WishButtonSpec> = Object.fromEntries(
  BUTTON_CATALOG.map((item) => [item.id, item]),
);

export const THEME_META_BY_ID: Record<ThemeCategory, ThemeMeta> = Object.fromEntries(
  THEME_METAS.map((t) => [t.id, t]),
) as Record<ThemeCategory, ThemeMeta>;
