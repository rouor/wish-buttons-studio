import React, { useEffect, useRef, useState } from 'react';
import { THEME_META_BY_ID } from '../data/buttonCatalog';
import type { WishButtonSpec } from '../types/button';
import { MIMETIC_SILHOUETTE_META } from './MimeticSilhouettes';
import { WishButton, buildButtonCodeSnippet } from './WishButton';

interface CodeDialogProps {
  spec: WishButtonSpec | null;
  onClose: () => void;
  onWishClick: (spec: WishButtonSpec) => void;
}

export const CodeDialog: React.FC<CodeDialogProps> = ({ spec, onClose, onWishClick }) => {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (spec && !dialog.open) {
      dialog.showModal();
      setCopied(false);
    } else if (!spec && dialog.open) {
      dialog.close();
    }
  }, [spec]);

  const handleBackdropClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    if (e.target === dialogRef.current) {
      onClose();
    }
  };

  const handleCopy = async () => {
    if (!spec) return;
    try {
      await navigator.clipboard.writeText(buildButtonCodeSnippet(spec));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const theme = spec ? THEME_META_BY_ID[spec.category] : null;
  const snippet = spec ? buildButtonCodeSnippet(spec) : '';

  return (
    <dialog
      ref={dialogRef}
      className="code-dialog"
      onCancel={onClose}
      onClick={handleBackdropClick}
      aria-labelledby="code-dialog-title"
    >
      {spec && theme && (
        <div className="dialog-inner">
          <div className="dialog-top">
            <div>
              <h2 id="code-dialog-title" className="dialog-title">
                #{String(spec.index).padStart(3, '0')} {spec.name}
              </h2>
              <p className="dialog-sub">
                预设 ID：<code>{spec.id}</code> · {theme.name}（{theme.enName}）
              </p>
            </div>
            <button
              type="button"
              className="dialog-close"
              onClick={onClose}
              aria-label="关闭代码预览"
            >
              ×
            </button>
          </div>

          <div className="dialog-preview">
            <WishButton spec={spec} onWishClick={onWishClick} />
            <span className="dialog-sub">点击上方按钮可体验微动效与清脆音效</span>
          </div>

          <div className="dialog-tags">
            {spec.kind === 'mimetic' && spec.silhouette ? (
              <>
                <span className="dialog-tag">
                  拟形状：{MIMETIC_SILHOUETTE_META[spec.silhouette].label} ({spec.silhouette})
                </span>
                <span className="dialog-tag">画风：{spec.finish}</span>
                <span className="dialog-tag">动效：{spec.motion}</span>
              </>
            ) : (
              <>
                <span className="dialog-tag">形态：{spec.shape}</span>
                <span className="dialog-tag">质感：{spec.craft}</span>
                <span className="dialog-tag">动效：{spec.motion}</span>
                <span className="dialog-tag">插画：{spec.motif}</span>
                <span className="dialog-tag">布局：{spec.iconPosition}</span>
              </>
            )}
          </div>

          <pre className="dialog-code">
            <code>{snippet}</code>
          </pre>

          <div className="dialog-actions">
            <button type="button" className="nav-pill" onClick={onClose}>
              关闭
            </button>
            <button type="button" className="nav-pill nav-pill--active" onClick={handleCopy}>
              {copied ? '已复制 JSX ✓' : '复制 React 代码'}
            </button>
          </div>
        </div>
      )}
    </dialog>
  );
};
