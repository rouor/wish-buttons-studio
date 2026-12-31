# 心愿按钮工坊 (Wish Buttons Studio) · 800 款治愈系 React UI 组件库

专为「说一句心愿，跳出多样按钮」场景设计的 React + TypeScript 按钮组件库（黑客松协作版）：
- **500 款经典形态按钮**：20 种形态 × 12 种质感 × 10 种微动效 × 110 款手绘 SVG 插画
- **300 款拟形状按钮**：30 种真实矢量轮廓（五角星、弯月亮、大太阳、土星、云朵、彩虹、树叶、花朵、四叶草、3 款蜡笔娃娃头、扇贝、小鲸鱼、纸船、小猫头、小兔头、蝴蝶、雪山、橡果、小蘑菇、小茶杯、小暖屋、爱心、气球、糖果、皇冠、星爆、对话泡）

## 1. 本地启动预览

```bash
npm install
npm run dev
```

## 2. 接入黑客松主项目

将 `src/components`、`src/data`、`src/styles/buttons.css`、`src/types`、`src/utils` 复制到你的主项目 `src/` 下（零第三方 UI 库依赖，仅需 React 18/19）：

```tsx
import './styles/buttons.css';
import { WishButton, generateButtonsForWish } from './index';

export function WishDemo({ userWish }: { userWish: string }) {
  // 根据用户输入的一句心愿，自动匹配跳出 15 枚拟形状 + 经典混搭按钮
  // 第 4 个参数可选: 'mixed' | 'mimetic' (只跳拟形状) | 'classic'
  const { buttons } = generateButtonsForWish(userWish, 0, 15, 'mixed');

  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16 }}>
      {buttons.map((btn, i) => (
        <WishButton
          key={btn.id}
          spec={btn}
          popIn
          popDelayMs={i * 35}
          onWishClick={(item) => console.log('点亮心愿:', item.blessing)}
        >
          {btn.displayLabel}
        </WishButton>
      ))}
    </div>
  );
}
```

### 单独使用任意一枚按钮（共 800 个预设 ID）

```tsx
<WishButton preset="mim-star-01">摘星星</WishButton>
<WishButton preset="mim-moon-02">弯月亮</WishButton>
<WishButton preset="mim-sun-01">晒太阳</WishButton>
<WishButton preset="mim-kid-curly-01">笑一下</WishButton>
<WishButton preset="kid-10">喵呜贴贴</WishButton>
```
