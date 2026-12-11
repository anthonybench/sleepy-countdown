import type { CSSProperties, ReactNode } from 'react';
import type { CountdownType } from './types';
import './styles/frame.css';

interface CountdownFrameProps {
  title?: ReactNode;
  description?: ReactNode;
  footer?: ReactNode;
  type: CountdownType;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}

/**
 * Shared layout mandated by the spec: title at the top, muted description below
 * it, a fixed-size timer area underneath, and an optional footer (the target date). Every variant — and the end
 * message — render inside this same frame, so the timer area keeps a constant
 * size regardless of resolution, type, or whether the countdown has ended.
 */
export function CountdownFrame({
  title,
  description,
  footer,
  type,
  className,
  style,
  children,
}: CountdownFrameProps) {
  const classes = ['sleepy-countdown', `sleepy-countdown--${type}`, className]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={classes} style={style}>
      {title != null && <div className="sleepy-countdown__title">{title}</div>}
      {description != null && (
        <div className="sleepy-countdown__description">{description}</div>
      )}
      <div className="sleepy-countdown__timer">{children}</div>
      {footer != null && <div className="sleepy-countdown__target">{footer}</div>}
    </div>
  );
}
