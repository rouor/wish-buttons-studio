import type {
  ButtonMotion,
  MimeticFinish,
  MimeticSilhouette,
  PaletteSpec,
  ThemeCategory,
  WishButtonSpec,
} from '../types/button';

interface MimeticGroupSeed {
  silhouette: MimeticSilhouette;
  category: ThemeCategory;
  motif: string;
  palettes: PaletteSpec[];
  names: string[];
  labels: string[];
  blessings: string[];
}

const FINISH_CYCLE: MimeticFinish[] = [
  'cartoon-bold',
  'crayon-sketch',
  'clay-soft',
  'kawaii-face',
  'sticker-cut',
  'watercolor-wash',
  'cartoon-bold',
  'kawaii-face',
  'crayon-sketch',
  'clay-soft',
];

const MOTION_CYCLE: ButtonMotion[] = [
  'jelly',
  'wiggle',
  'bloom',
  'nod',
  'lift',
  'sway',
  'glow',
  'peek',
  'press-3d',
  'shimmer',
];

const SUN_PALETTES: PaletteSpec[] = [
  { bg: '#FFE68C', bg2: '#FFC94D', ink: '#4A2E0E', accent: '#F59E0B', border: '#4A2E0E', shadow: '#E09F24', cheek: '#FF8A7A' },
  { bg: '#FFF3C4', bg2: '#FFDD78', ink: '#523210', accent: '#FB923C', border: '#6E4114', shadow: '#E8B243', cheek: '#FF9888' },
  { bg: '#FFE0B5', bg2: '#FFBE78', ink: '#4D2612', accent: '#F97316', border: '#4D2612', shadow: '#DE8E4B', cheek: '#FF7E75' },
  { bg: '#FEF9D7', bg2: '#FAE68C', ink: '#3F3312', accent: '#EAB308', border: '#5E4B16', shadow: '#D9BC45', cheek: '#FFA38C' },
  { bg: '#FFECE0', bg2: '#FFD0B3', ink: '#4C2819', accent: '#F26B5B', border: '#5E3220', shadow: '#E39A7E', cheek: '#FF8585' },
];

const BOT_PALETTES: PaletteSpec[] = [
  { bg: '#DDF5DC', bg2: '#B5E6B4', ink: '#1D3E24', accent: '#4D9A5D', border: '#244F2E', shadow: '#7BC285', cheek: '#FF9FB2' },
  { bg: '#ECF9D8', bg2: '#CFEBA5', ink: '#2B3F18', accent: '#76A83F', border: '#3D5922', shadow: '#9EC76D', cheek: '#FFA68E' },
  { bg: '#FFE8F0', bg2: '#FBC5D8', ink: '#4C2032', accent: '#EC709B', border: '#6B2D47', shadow: '#E89AB6', cheek: '#FF8FA8' },
  { bg: '#FFF6D6', bg2: '#FAE396', ink: '#423514', accent: '#E0A824', border: '#5E4C1B', shadow: '#DEC164', cheek: '#FF9E92' },
  { bg: '#DDF6EE', bg2: '#B2E8D8', ink: '#163D34', accent: '#32967A', border: '#1F574A', shadow: '#74C4AE', cheek: '#FFA2A8' },
];

const SKY_PALETTES: PaletteSpec[] = [
  { bg: '#FFE999', bg2: '#FFD15C', ink: '#3D2B10', accent: '#F59E0B', border: '#3D2B10', shadow: '#D9A536', cheek: '#FF9B9B' },
  { bg: '#303766', bg2: '#46508E', ink: '#FFF9E8', accent: '#FFD166', border: '#A7B1F2', shadow: '#1C2142', cheek: '#FFA8C0' },
  { bg: '#E6E9FF', bg2: '#C7CEFF', ink: '#242759', accent: '#6B72E8', border: '#34387D', shadow: '#9BA3E8', cheek: '#FFA6C4' },
  { bg: '#F0E6FF', bg2: '#D8C2FF', ink: '#332054', accent: '#8E6CEF', border: '#4C327A', shadow: '#B59BF0', cheek: '#FFA8CA' },
  { bg: '#233152', bg2: '#334775', ink: '#FFF7E0', accent: '#93C5FD', border: '#8AB8F2', shadow: '#151E33', cheek: '#F9A8D4' },
];

const KID_PALETTES: PaletteSpec[] = [
  { bg: '#FFF3E6', bg2: '#FFE2C7', ink: '#42241D', accent: '#F26B5B', border: '#42241D', shadow: '#E8A58E', cheek: '#FF8A9E' },
  { bg: '#FFF7E8', bg2: '#FDE8C4', ink: '#3F2A1A', accent: '#F4A261', border: '#4C321E', shadow: '#E3B982', cheek: '#FF9292' },
  { bg: '#FFF5EC', bg2: '#FDE6D4', ink: '#253B24', accent: '#6AB06A', border: '#2D4A2C', shadow: '#9AC99A', cheek: '#FF94A4' },
  { bg: '#FFF6EE', bg2: '#FCE6D8', ink: '#20354D', accent: '#5B9DF0', border: '#274363', shadow: '#97BFEB', cheek: '#FF9BB2' },
  { bg: '#FFF4F2', bg2: '#FDE1DF', ink: '#3E2247', accent: '#C07AD9', border: '#522E5E', shadow: '#D3A6E3', cheek: '#FF94B4' },
];

const SEA_PALETTES: PaletteSpec[] = [
  { bg: '#DCF2FF', bg2: '#B0E0FF', ink: '#153954', accent: '#2D9CDB', border: '#1C4E73', shadow: '#7EC0EB', cheek: '#FF9E9E' },
  { bg: '#DCF7F4', bg2: '#B0ECE4', ink: '#133F3E', accent: '#26A69A', border: '#1B5958', shadow: '#73CFC4', cheek: '#FFA49A' },
  { bg: '#FFEBE6', bg2: '#FFD0C4', ink: '#4C2424', accent: '#F28482', border: '#6E3636', shadow: '#E6A097', cheek: '#FF9292' },
  { bg: '#E6EEFF', bg2: '#C2D5FF', ink: '#1C2E57', accent: '#4C7BF4', border: '#29427A', shadow: '#93AFF0', cheek: '#FFA8C5' },
  { bg: '#EEF9FF', bg2: '#C7ECFC', ink: '#163A4D', accent: '#38BDF8', border: '#225975', shadow: '#8BD0F0', cheek: '#FFA3B4' },
];

const BIO_PALETTES: PaletteSpec[] = [
  { bg: '#FFF0E5', bg2: '#FBD5BC', ink: '#44281B', accent: '#E5805B', border: '#543322', shadow: '#E5A385', cheek: '#FF98A8' },
  { bg: '#FFF8E3', bg2: '#FAE4A8', ink: '#463014', accent: '#E8B03C', border: '#5C3F19', shadow: '#E0BA6A', cheek: '#FFA29A' },
  { bg: '#FFF2F7', bg2: '#FBD6E6', ink: '#4A2133', accent: '#E678A3', border: '#662E46', shadow: '#E6A2BC', cheek: '#FF8EB0' },
  { bg: '#FFFFFF', bg2: '#F2EDE4', ink: '#3B2F28', accent: '#F29CA8', border: '#4A3C34', shadow: '#D8CEBF', cheek: '#FF9CAA' },
  { bg: '#EAF5FF', bg2: '#C9E3FF', ink: '#213452', accent: '#5E93EB', border: '#2E4770', shadow: '#9ABCF0', cheek: '#FFA6BC' },
];

const EAR_PALETTES: PaletteSpec[] = [
  { bg: '#F4EAE0', bg2: '#E2CEBA', ink: '#3E2A1B', accent: '#B87B49', border: '#543925', shadow: '#C4A07A', cheek: '#E89680' },
  { bg: '#ECEFE0', bg2: '#D4DBBA', ink: '#2E3620', accent: '#7A8E50', border: '#44522E', shadow: '#A4B282', cheek: '#E8A084' },
  { bg: '#FBEAE0', bg2: '#F0CCB8', ink: '#47261A', accent: '#CC6B49', border: '#663827', shadow: '#D89B82', cheek: '#F09686' },
  { bg: '#F9F0D8', bg2: '#EEDAA6', ink: '#423217', accent: '#C99538', border: '#634B22', shadow: '#D6B678', cheek: '#EC9A82' },
  { bg: '#FFE8E4', bg2: '#F7C6BE', ink: '#4A2320', accent: '#DE6B5E', border: '#69332E', shadow: '#DE988E', cheek: '#FF9494' },
];

const HEA_PALETTES: PaletteSpec[] = [
  { bg: '#FFFDF9', bg2: '#EDF6F8', ink: '#1E3C40', accent: '#56A3A6', border: '#2C595E', shadow: '#9BCACA', cheek: '#FFA6A8' },
  { bg: '#E6F5F4', bg2: '#C5E8E6', ink: '#1D3D3F', accent: '#4D9B9E', border: '#2A595C', shadow: '#8AC2C2', cheek: '#FFA4A8' },
  { bg: '#F9F3EC', bg2: '#EDE0D1', ink: '#423127', accent: '#C49570', border: '#5E4638', shadow: '#D4B699', cheek: '#FF9B9B' },
  { bg: '#F2F0FC', bg2: '#DDD9F7', ink: '#2E2B4D', accent: '#8780C9', border: '#464173', shadow: '#B2ACE0', cheek: '#FFA8C2' },
  { bg: '#FFF2F0', bg2: '#FCDAD6', ink: '#4A2A27', accent: '#E58A84', border: '#6E3F3B', shadow: '#E8B0AC', cheek: '#FF9494' },
];

const LOV_PALETTES: PaletteSpec[] = [
  { bg: '#FFE6F0', bg2: '#FCC2DA', ink: '#4C1D32', accent: '#E86898', border: '#6E2A47', shadow: '#EB9BB9', cheek: '#FF88B0' },
  { bg: '#FFF0DF', bg2: '#FCD4AE', ink: '#4A2A16', accent: '#F2884B', border: '#6E3D20', shadow: '#EDAF82', cheek: '#FF9494' },
  { bg: '#F3EBFF', bg2: '#DFCEFF', ink: '#352052', accent: '#996FF0', border: '#4F2F78', shadow: '#BDA2F2', cheek: '#FFA4C6' },
  { bg: '#E4F8F2', bg2: '#BCECE0', ink: '#194037', accent: '#3BB093', border: '#255E50', shadow: '#82D1BC', cheek: '#FFA0B2' },
  { bg: '#FFF6D8', bg2: '#FBE39A', ink: '#473212', accent: '#E6A622', border: '#69491A', shadow: '#E5BE62', cheek: '#FF9A9A' },
];

const FUN_PALETTES: PaletteSpec[] = [
  { bg: '#FFE39C', bg2: '#FFC959', ink: '#3B2212', accent: '#FF7547', border: '#3B2212', shadow: '#DE7738', cheek: '#FF8585' },
  { bg: '#D2F2FF', bg2: '#9EE2FF', ink: '#1A2E47', accent: '#389BFF', border: '#1A2E47', shadow: '#4893E6', cheek: '#FF96AC' },
  { bg: '#DAF9DA', bg2: '#AEEFAEE0', ink: '#1D3A22', accent: '#35B561', border: '#1D3A22', shadow: '#50B572', cheek: '#FF9A9A' },
  { bg: '#FFE0EC', bg2: '#FFB8D2', ink: '#471C2D', accent: '#F0598C', border: '#471C2D', shadow: '#E07097', cheek: '#FF82A0' },
  { bg: '#EAE0FF', bg2: '#CEBAFF', ink: '#2F1E4D', accent: '#8059E6', border: '#2F1E4D', shadow: '#8C6CDB', cheek: '#FFA0BC' },
];

const MIMETIC_GROUPS: MimeticGroupSeed[] = [
  /* 1. SUNSHINE (30) */
  {
    silhouette: 'sun',
    category: 'sunshine',
    motif: 'sun-smile',
    palettes: SUN_PALETTES,
    names: ['暖阳大太阳', '蜡笔小太阳', '奶油软太阳', '笑眯眯太阳', '贴纸太阳花', '水彩晨光日', '金灿灿太阳', '害羞小太阳', '涂鸦暖日轮', '晴空小太阳'],
    labels: ['晒太阳', '大晴天', '暖呼呼', '早安呀', '好天气', '暖光', '发光吧', '抱暖阳', '明朗', '晴朗'],
    blessings: ['大太阳公公把最暖的光全照在你身上啦', '太阳形心愿按钮已激活：今天一定大晴天！'],
  },
  {
    silhouette: 'suncloud',
    category: 'sunshine',
    motif: 'sun-cloud',
    palettes: SUN_PALETTES,
    names: ['云边露太阳', '蜡笔晴云朵', '蓬松晴天云', '微笑晴云宝', '白边晴云贴', '水彩朝霞云', '暖风太阳云', '萌脸晴云朵', '手绘晴空云', '棉花晴天云'],
    labels: ['放晴啦', '云开晴', '晴转甜', '晒云朵', '微风晴', '好心情', '暖云', '云边光', '晴空', '慢飘'],
    blessings: ['云朵悄悄让出一条缝，阳光立马探头对你笑啦', '晴天云把你的坏情绪全晒成棉花糖啦'],
  },
  {
    silhouette: 'rainbow-arc',
    category: 'sunshine',
    motif: 'rainbow',
    palettes: SUN_PALETTES,
    names: ['彩虹小拱桥', '蜡笔七彩虹', '软糖彩虹桥', '微笑彩虹拱', '贴纸彩虹桥', '水彩雨后虹', '暖橙彩虹门', '萌趣彩虹桥', '涂鸦彩虹弯', '晴日彩虹拱'],
    labels: ['见彩虹', '好运桥', '雨后晴', '跨彩虹', '七彩梦', '晴虹', '甜彩虹', '走好运', '彩色天', '奇迹'],
    blessings: ['一道甜甜的彩虹拱桥已经架在你的心愿上空啦', '雨后的好天气与好运气正在向你奔来'],
  },

  /* 2. BOTANICAL (30) */
  {
    silhouette: 'leaf',
    category: 'botanical',
    motif: 'leaf-single',
    palettes: BOT_PALETTES,
    names: ['嫩绿小树叶', '蜡笔青叶子', '露珠软树叶', '笑脸绿叶子', '白边树叶贴', '水彩新绿叶', '森系春芽叶', '萌萌小叶片', '手绘青草叶', '暖阳绿树叶'],
    labels: ['发新芽', '深呼吸', '绿意+', '慢慢长', '迎春风', '清风叶', '生机', '一片绿', '自在', '常青'],
    blessings: ['一片带着晨露的新叶轻轻落在你的心愿上', '像小叶子一样舒展自己，慢慢长大就好'],
  },
  {
    silhouette: 'flower',
    category: 'botanical',
    motif: 'daisy',
    palettes: BOT_PALETTES,
    names: ['六瓣小白花', '蜡笔小雏菊', '奶油软小花', '笑眯眯花朵', '白边小花贴', '水彩樱花瓣', '春日繁花钮', '害羞小花朵', '涂鸦花园花', '向阳小花盘'],
    labels: ['开花啦', '送你花', '闻花香', '花开', '小确幸', '绽放', '满园春', '甜花', '好花期', '可爱'],
    blessings: ['一朵圆滚滚的六瓣小花在你指尖悄悄绽放了', '送你一朵小红花，奖励认真生活的你'],
  },
  {
    silhouette: 'clover',
    category: 'botanical',
    motif: 'clover',
    palettes: BOT_PALETTES,
    names: ['四叶幸运草', '蜡笔幸运草', '软糯四叶草', '笑脸四叶草', '白边幸运贴', '水彩青幸运', '草地四叶草', '萌萌幸运叶', '手绘好运草', '满格幸运草'],
    labels: ['幸运草', '好运来', '幸运+1', '捡好运', '顺利', '如愿', '心想成', '转运', '碰好运', '平安'],
    blessings: ['叮！你亲手摘下了一片稀有的四叶幸运草', '四片叶子分别装满健康、快乐、勇敢与好运'],
  },

  /* 3. CELESTIAL (30) */
  {
    silhouette: 'star',
    category: 'celestial',
    motif: 'star-four',
    palettes: SKY_PALETTES,
    names: ['胖胖五角星', '蜡笔金星星', '棉花糖星星', '眨眼小星星', '白边星星贴', '水彩星光粒', '夜空亮星星', '笑脸幸运星', '涂鸦许愿星', '摘颗小星星'],
    labels: ['摘星星', '许愿星', '闪闪亮', '星愿', '好梦', '发光', '幸运星', '星光', '愿望成', '亮晶晶'],
    blessings: ['这颗胖乎乎的五角星正为你眨着眼睛发光呢', '接住这颗坠落到你掌心的许愿星吧'],
  },
  {
    silhouette: 'moon',
    category: 'celestial',
    motif: 'moon-crescent',
    palettes: SKY_PALETTES,
    names: ['弯弯小月亮', '蜡笔月牙船', '软糯弯月亮', '微笑月牙儿', '白边月亮贴', '水彩银月光', '摇篮弯月亮', '困困小月亮', '涂鸦星月船', '晚安弯月亮'],
    labels: ['晚安', '弯月亮', '好梦', '月光', '揽月', '安睡', '乘月', '月色美', '轻梦', '温柔夜'],
    blessings: ['弯弯的月亮船轻轻摇晃，载着你的心愿驶进好梦', '今晚的月光特别温柔，专门照亮你的窗台'],
  },
  {
    silhouette: 'saturn',
    category: 'celestial',
    motif: 'saturn',
    palettes: SKY_PALETTES,
    names: ['环绕小土星', '蜡笔星球仪', '糖果小土星', '微笑小星球', '白边星球贴', '水彩银河星', '星环漫游球', '萌脸小行星', '涂鸦宇宙星', '浪漫土星环'],
    labels: ['去太空', '环游星', '小星球', '宇宙爱', '星环', '漫游', '奇遇', '银河', '漂浮', '星轨'],
    blessings: ['你的小土星绕着轨道转了一圈，带回了宇宙的偏爱', '在自己的小小星球上，一切都可以按你的节奏来'],
  },

  /* 4. CRAYON KID FACES (30) */
  {
    silhouette: 'kid-curly',
    category: 'crayon-kids',
    motif: 'kid-curly',
    palettes: KID_PALETTES,
    names: ['蜡笔卷毛娃', '红脸蛋卷毛', '软萌卷毛宝', '大笑卷毛娃', '贴纸卷毛娃', '水彩卷毛宝', '晴天卷毛娃', '圆脸卷毛宝', '油画棒卷毛', '暖心卷毛娃'],
    labels: ['笑一下', '超开心', '红扑扑', '真棒呀', '抱抱你', '无忧虑', '童真', '笑哈哈', '可爱', '好心情'],
    blessings: ['红扑扑脸蛋的蜡笔卷毛娃朝你咧嘴笑：今天也要超级开心！', '像孩子拿起蜡笔一样，把心愿涂成最喜欢的颜色吧'],
  },
  {
    silhouette: 'kid-pigtails',
    category: 'crayon-kids',
    motif: 'kid-pigtails',
    palettes: KID_PALETTES,
    names: ['蜡笔双马尾', '哈哈双马尾', '软团双马尾', '甜笑双马尾', '贴纸双马尾', '水彩双马尾', '元气双马尾', '雀跃双马尾', '涂鸦双马尾', '苹果肌马尾'],
    labels: ['哈哈笑', '蹦蹦跳', '开心果', '贴贴呀', '快乐+', '纯真', '甜甜的', '耶成功', '好欢喜', '天天笑'],
    blessings: ['双马尾小朋友晃着小揪揪为你鼓掌：你的愿望一定会实现！', '愿你永远拥有这种毫无保留的清脆笑声'],
  },
  {
    silhouette: 'kid-sprout',
    category: 'crayon-kids',
    motif: 'kid-sprout',
    palettes: KID_PALETTES,
    names: ['头顶发芽娃', '蜡笔发芽宝', '春芽小娃娃', '乖巧发芽宝', '贴纸发芽娃', '水彩芽芽娃', '长高发芽宝', '好奇发芽娃', '涂鸦嫩芽娃', '开心发芽宝'],
    labels: ['发芽啦', '慢慢长', '好神奇', '长高高', '平安', '健康', '小嫩芽', '充满爱', '萌芽', '棒棒的'],
    blessings: ['小朋友头顶的小嫩芽晃了晃，替你的心愿吸足了阳光！', '愿平安、健康和好奇心每天都在头顶冒新芽'],
  },

  /* 5. OCEAN (30) */
  {
    silhouette: 'shell',
    category: 'ocean',
    motif: 'shell',
    palettes: SEA_PALETTES,
    names: ['海岸大扇贝', '蜡笔小贝壳', '珍珠软扇贝', '微笑小贝壳', '白边贝壳贴', '水彩粉扇贝', '海滩拾贝壳', '害羞小贝壳', '涂鸦海扇贝', '蔚蓝贝壳宝'],
    labels: ['捡贝壳', '听海声', '藏珍珠', '海风', '浅滩', '拾贝', '海边', '清凉', '闪光贝', '浪花'],
    blessings: ['把扇贝贴近耳朵，就能听见大海轻声回应你的心愿', '这枚贝壳里替你藏了一颗圆润发亮的小珍珠'],
  },
  {
    silhouette: 'whale',
    category: 'ocean',
    motif: 'whale',
    palettes: SEA_PALETTES,
    names: ['喷水小鲸鱼', '蜡笔蓝鲸鱼', '软弹小鲸鱼', '微笑胖鲸鱼', '白边鲸鱼贴', '水彩深海鲸', '乘浪小鲸鱼', '可爱鲸鱼宝', '涂鸦喷泉鲸', '星海小鲸鱼'],
    labels: ['小鲸鱼', '喷彩虹', '游大海', '自在游', '鲸歌', '海阔', '去远方', '自由', '跃浪', '温柔海'],
    blessings: ['胖胖的小鲸鱼欢快地喷出一道彩虹水花，为你的心愿喝彩！', '愿你像大海里的鲸鱼一样自由、温柔又辽阔'],
  },
  {
    silhouette: 'boat',
    category: 'ocean',
    motif: 'paper-boat',
    palettes: SEA_PALETTES,
    names: ['折纸小帆船', '蜡笔纸小船', '软白小帆船', '微笑纸帆船', '白边帆船贴', '水彩晴海船', '顺风小纸船', '萌趣小船儿', '涂鸦航海船', '起航小纸船'],
    labels: ['启航啦', '顺风', '小纸船', '去旅行', '看海', '漂向你', '扬帆', '好风来', '出发', '远航'],
    blessings: ['折好的小纸船已经载着你的心愿顺风启航啦', '风平浪静，顺风顺水，好消息正乘船而来'],
  },

  /* 6. CREATURES (30) */
  {
    silhouette: 'cat',
    category: 'creatures',
    motif: 'kitten',
    palettes: BIO_PALETTES,
    names: ['软萌小猫头', '蜡笔橘猫头', '奶呼呼猫猫', '微笑小猫咪', '白边猫头贴', '水彩布偶猫', '蹭蹭小猫头', '眯眼小猫咪', '涂鸦喵星人', '呼噜小猫头'],
    labels: ['喵呜', '摸摸猫', '贴贴', '呼噜噜', '抱小猫', '晒太阳', '乖乖', '蹭好运', '软萌', '治愈喵'],
    blessings: ['小猫咪轻轻蹭了蹭你的手背，发出治愈的呼噜声', '喵！你的心愿已经由喵星大使盖爪通过啦'],
  },
  {
    silhouette: 'bunny',
    category: 'creatures',
    motif: 'bunny',
    palettes: BIO_PALETTES,
    names: ['长耳小白兔', '蜡笔兔耳朵', '糯米小白兔', '微笑小兔头', '白边兔兔贴', '水彩垂耳兔', '蹦跳长耳兔', '害羞粉耳兔', '涂鸦小奶兔', '元气小兔头'],
    labels: ['兔兔跳', '加油鸭', '竖耳朵', '软绵绵', '抱兔兔', '元气', '乖巧', '甜萝卜', '开心跳', '可爱兔'],
    blessings: ['长耳小兔竖起粉耳朵认真听完了你的心愿，连跳三下为你加油！', '软糯的小白兔给你送来满满元气'],
  },
  {
    silhouette: 'butterfly',
    category: 'creatures',
    motif: 'butterfly',
    palettes: BIO_PALETTES,
    names: ['展翅小蝴蝶', '蜡笔花蝴蝶', '轻盈梦蝴蝶', '微笑小彩蝶', '白边蝴蝶贴', '水彩粉蝴蝶', '落肩小蝴蝶', '翩跹彩蝴蝶', '涂鸦春蝴蝶', '好运小蝴蝶'],
    labels: ['蝴蝶来', '轻盈飞', '落肩头', '翩翩舞', '破茧', '自由飞', '遇见美', '花间蝶', '蜕变', '春讯'],
    blessings: ['一只彩翼小蝴蝶轻轻停在你肩头，带来春天的消息', '愿你像蝴蝶一样轻盈自在，飞向属于自己的花海'],
  },

  /* 7. EARTH (30) */
  {
    silhouette: 'mountain',
    category: 'earth',
    motif: 'mountain',
    palettes: EAR_PALETTES,
    names: ['雪顶小山峰', '蜡笔远山丘', '松软小青山', '微笑小山峰', '白边山峰贴', '水彩青绿山', '日照金山峰', '萌趣小山头', '涂鸦连绵山', '安心小山峰'],
    labels: ['见群山', '稳当当', '登高', '山野风', '踏实', '靠山', '青青山', '去露营', '远方山', '松弛'],
    blessings: ['安静温柔的小山峰稳稳托住了你，不用急，慢慢走', '山高水长，你想要的风景都会在前方等你'],
  },
  {
    silhouette: 'acorn',
    category: 'earth',
    motif: 'acorn',
    palettes: EAR_PALETTES,
    names: ['胖胖小橡果', '蜡笔秋橡果', '圆润小坚果', '微笑小橡果', '白边橡果贴', '水彩林橡果', '丰收小橡果', '萌萌小果子', '涂鸦松鼠果', '暖棕小橡果'],
    labels: ['小橡果', '藏好运', '丰收啦', '秋实', '小确幸', '慢慢存', '扎根', '收获', '甜果', '安心'],
    blessings: ['一颗饱满的小橡果里，藏着一整片未来森林的力量', '愿你默默积累的每一份努力，都结出甘甜果实'],
  },
  {
    silhouette: 'mushroom',
    category: 'earth',
    motif: 'pine',
    palettes: EAR_PALETTES,
    names: ['红点小蘑菇', '蜡笔森蘑菇', '胖伞小蘑菇', '微笑蘑菇君', '白边蘑菇贴', '水彩雨蘑菇', '童话小蘑菇', '害羞小蘑菇', '涂鸦草蘑菇', '冒头小蘑菇'],
    labels: ['小蘑菇', '雨后冒', '童话森', '可爱+', '悄悄长', '好运伞', '躲躲雨', '森系', '萌冒头', '野趣'],
    blessings: ['雨后的森林草地上，一颗可爱的波点小蘑菇为你撑起小伞', '小小的童话奇迹正在身边悄悄冒头'],
  },

  /* 8. HEALING (30) */
  {
    silhouette: 'cloud',
    category: 'healing',
    motif: 'cloud-smile',
    palettes: HEA_PALETTES,
    names: ['棉花糖白云', '蜡笔软白云', '蓬松云朵枕', '笑眯眯白云', '白边云朵贴', '水彩柔雾云', '慢飘小白云', '打盹云朵宝', '涂鸦晴白云', '轻盈白棉花'],
    labels: ['躺云朵', '深呼吸', '慢下来', '没关系', '歇一歇', '放轻松', '轻飘飘', '云舒', '好安宁', '软绵绵'],
    blessings: ['这朵蓬松的棉花糖白云已经接住你啦，放心靠一会儿吧', '允许自己慢下来，像天上的云一样自在飘荡'],
  },
  {
    silhouette: 'teacup',
    category: 'healing',
    motif: 'teacup',
    palettes: HEA_PALETTES,
    names: ['暖手小茶杯', '蜡笔热茶杯', '陶瓷暖茶杯', '微笑小茶杯', '白边茶杯贴', '水彩清茶杯', '午后热茶杯', '暖呼呼杯子', '涂鸦甜茶杯', '慢饮小茶杯'],
    labels: ['喝热茶', '暖暖手', '歇会儿', '慢生活', '润润心', '好茶', '清静', '松弛感', '暖意', '舒心'],
    blessings: ['端起这杯冒着热气的小茶，把今天的紧绷都慢慢融化', '此刻的安静与温暖，就是最踏实的幸福'],
  },
  {
    silhouette: 'house',
    category: 'healing',
    motif: 'window-light',
    palettes: HEA_PALETTES,
    names: ['温暖小房子', '蜡笔小木屋', '亮灯小暖屋', '微笑小房子', '白边小屋贴', '水彩童话屋', '回家小暖屋', '安心小窝窝', '涂鸦烟囱屋', '避风小房子'],
    labels: ['小暖屋', '回暖家', '好安心', '小窝', '被爱着', '亮灯啦', '安稳', '归处', '暖融融', '团圆'],
    blessings: ['小房子的烟囱飘起暖烟，有一盏温暖的灯始终为你亮着', '愿你心有归处，四季安稳，温暖常伴'],
  },

  /* 9. LOVELY THINGS (30) */
  {
    silhouette: 'heart',
    category: 'lovely',
    motif: 'heart-warm',
    palettes: LOV_PALETTES,
    names: ['软乎乎爱心', '蜡笔小红心', '棉花糖爱心', '微笑暖红心', '白边爱心贴', '水彩粉红心', '心动大红心', '害羞小爱心', '涂鸦暖心心', '满格爱意心'],
    labels: ['喜欢你', '满心爱', '心动', '抱抱', '被宠爱', '甜甜的', '暖心', '真美好', '爱自己', '欢喜'],
    blessings: ['扑通扑通！一颗软乎乎的小爱心带着满格偏爱奔向你', '愿你被世界温柔相待，也永远好好爱自己'],
  },
  {
    silhouette: 'balloon',
    category: 'lovely',
    motif: 'balloon',
    palettes: LOV_PALETTES,
    names: ['飘飘氢气球', '蜡笔彩气球', '亮晶晶气球', '微笑小气球', '白边气球贴', '水彩粉气球', '放飞心愿球', '轻盈小气球', '涂鸦甜气球', '晴空气球宝'],
    labels: ['放气球', '飘起来', '轻盈', '好消息', '飞高高', '期待', '去远方', '惊喜', '快乐飞', '如愿'],
    blessings: ['气球牵着你的心愿轻轻飞上晴朗天空，烦恼全部变轻啦', '好消息正像彩色气球一样飘进你的视野'],
  },
  {
    silhouette: 'candy',
    category: 'lovely',
    motif: 'lollipop',
    palettes: LOV_PALETTES,
    names: ['糖纸小糖果', '蜡笔水果糖', '奶香软糖果', '微笑小甜糖', '白边糖果贴', '水彩蜜糖纸', '好运牛轧糖', '甜甜糖果宝', '涂鸦彩虹糖', '开心小糖果'],
    labels: ['加点甜', '吃颗糖', '甜滋滋', '好运糖', '开心糖', '蜜糖', '超甜', '小奖励', '幸福甜', '糖分+'],
    blessings: ['剥开这颗亮晶晶的糖果纸，把一整天都调成微甜模式', '生活偶有小波折，先含一颗好运糖吧'],
  },

  /* 10. PLAYFUL CARTOON (30) */
  {
    silhouette: 'starburst',
    category: 'cartoon',
    motif: 'confetti',
    palettes: FUN_PALETTES,
    names: ['漫画星爆章', '蜡笔砰砰花', '弹弹惊喜爆', '笑脸星爆章', '白边波普爆', '水彩礼花爆', '能量大爆发', '萌趣彩蛋爆', '涂鸦哇塞爆', '超级赞星爆'],
    labels: ['哇塞!', '能量+', '超赞', '砰惊喜', '灵感来', '冲鸭', '太棒啦', '暴击甜', '彩蛋', '搞定!'],
    blessings: ['砰！漫画礼花炸开，你的心愿瞬间充满超级好运能量！', '哇塞！你触发了隐藏款超幸运暴击按钮！'],
  },
  {
    silhouette: 'crown',
    category: 'cartoon',
    motif: 'crown-mini',
    palettes: FUN_PALETTES,
    names: ['金色小皇冠', '蜡笔小王冠', '奶油小皇冠', '微笑小皇冠', '白边皇冠贴', '水彩星皇冠', '冠军小皇冠', '傲娇小皇冠', '涂鸦宝贝冠', '闪耀小皇冠'],
    labels: ['最棒啦', '小冠军', '闪闪发', '戴皇冠', '厉害呀', '满分', '主角光', '赢啦', '超厉害', '闪耀'],
    blessings: ['这顶闪亮小皇冠稳稳落在你头上：今天你就是最棒的主角！', '不用怀疑自己，你已经做得超级出色啦'],
  },
  {
    silhouette: 'speech',
    category: 'cartoon',
    motif: 'speech-heart',
    palettes: FUN_PALETTES,
    names: ['漫画云泡泡', '蜡笔悄悄话', '软弹对话泡', '微笑话泡泡', '白边泡泡贴', '水彩回音泡', '告白小泡泡', '萌趣弹幕泡', '涂鸦好话泡', '许愿对话泡'],
    labels: ['说心愿', '好耶!', '听见啦', '没问题', '安排!', '一定成', '悄悄话', '点赞', '加油呀', '收到!'],
    blessings: ['漫画泡泡响亮地喊出一句：收到你的心愿，立刻安排！', '宇宙已经秒回你的悄悄话：一定会如愿以偿！'],
  },
];

function buildMimeticCatalog(): WishButtonSpec[] {
  const result: WishButtonSpec[] = [];
  let index = 501;

  for (let gIdx = 0; gIdx < MIMETIC_GROUPS.length; gIdx++) {
    const group = MIMETIC_GROUPS[gIdx];
    for (let i = 0; i < 10; i++) {
      const num = String(i + 1).padStart(2, '0');
      const finish = FINISH_CYCLE[i % FINISH_CYCLE.length];
      const motion = MOTION_CYCLE[(i + gIdx) % MOTION_CYCLE.length];
      const palette = group.palettes[i % group.palettes.length];
      const tilt = finish === 'sticker-cut' || finish === 'crayon-sketch' ? ((i % 5) - 2) * 1.4 : 0;

      result.push({
        id: `mim-${group.silhouette}-${num}`,
        index: index++,
        kind: 'mimetic',
        name: group.names[i],
        label: group.labels[i],
        category: group.category,
        shape: 'pill',
        silhouette: group.silhouette,
        finish,
        craft: finish === 'crayon-sketch' ? 'crayon-wax' : finish === 'clay-soft' ? 'clay-puff' : 'cartoon-ink',
        motion,
        motif: group.motif,
        iconPosition: 'only',
        palette,
        tilt,
        size: i % 5 === 0 ? 'lg' : 'md',
        sparkle: i % 4 === 0,
        blessing: group.blessings[i % group.blessings.length],
      });
    }
  }

  return result;
}

export const MIMETIC_BUTTON_CATALOG: WishButtonSpec[] = buildMimeticCatalog();
