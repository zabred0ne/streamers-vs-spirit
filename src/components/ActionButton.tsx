import type { ReactNode } from 'react';

export type ActionButtonVariant = 'primary' | 'danger' | 'secondary';

interface ActionButtonProps {
  children: ReactNode;
  variant?: ActionButtonVariant;
  wide?: boolean;
  href?: string;
  onClick?: () => void;
  type?: 'button' | 'submit';
  showCopyIcon?: boolean;
  className?: string;
}

const BRACKET_ASSETS: Record<ActionButtonVariant, { left: string; right: string }> = {
  primary: {
    left: './assets/btn-bracket-cyan-left.svg',
    right: './assets/btn-bracket-cyan-right.svg',
  },
  danger: {
    left: './assets/btn-bracket-red-left.svg',
    right: './assets/btn-bracket-red-right.svg',
  },
  secondary: {
    left: './assets/btn-bracket-slate-left.svg',
    right: './assets/btn-bracket-slate-right.svg',
  },
};

export function ActionButton({
  children,
  variant = 'primary',
  wide = false,
  href,
  onClick,
  type = 'button',
  showCopyIcon = false,
  className = '',
}: ActionButtonProps) {
  const brackets = BRACKET_ASSETS[variant];
  const classes = [
    'action-button',
    `action-button--${variant}`,
    wide ? 'action-button--wide' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const content = (
    <>
      <span className="action-button__frame" aria-hidden="true">
        <span className="action-button__bg" />
        <span className="action-button__bracket action-button__bracket--left">
          <img
            src={brackets.left}
            alt=""
            width={4}
            height={48}
            className="action-button__bracket-img"
          />
        </span>
        <span className="action-button__bracket action-button__bracket--right">
          <img
            src={brackets.right}
            alt=""
            width={4}
            height={48}
            className="action-button__bracket-img"
          />
        </span>
        <span className="action-button__glow" />
      </span>

      <span className="action-button__label">{children}</span>
      {showCopyIcon && (
        <span className="action-button__icon" aria-hidden="true">
          <img
            src="./assets/icon-copy.svg"
            alt=""
            width={16}
            height={16}
            className="action-button__icon-img"
          />
        </span>
      )}
    </>
  );

  if (href) {
    return (
      <a href={href} className={classes}>
        {content}
      </a>
    );
  }

  return (
    <button type={type} className={classes} onClick={onClick}>
      {content}
    </button>
  );
}
