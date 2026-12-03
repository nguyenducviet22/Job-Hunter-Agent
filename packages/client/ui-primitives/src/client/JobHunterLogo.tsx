import clsx from 'clsx'
import type { IconProps } from './icons/props.ts'
import jobHunterLogoUrl from './assets/job-hunter-logo.png'
import css from './JobHunterLogo.module.css'

export interface JobHunterLogoProps extends IconProps {
  /** Emphasized neon-emerald aura for hero surfaces. */
  glow?: boolean | undefined
}

/**
 * Render the Job Hunter emblem logo.
 * @param props.size - width and height in px (default 24).
 * @param props.className - extra class for layout placement.
 * @param props.glow - whether to apply the stronger hero aura.
 * @returns the Job Hunter logo image element.
 */
export function JobHunterLogo({ size = 24, className, glow = false }: JobHunterLogoProps) {
  return (
    <img
      src={jobHunterLogoUrl}
      width={size}
      height={size}
      className={clsx(css.logo, glow && css.glow, className)}
      alt=""
      aria-hidden="true"
      draggable={false}
    />
  )
}
