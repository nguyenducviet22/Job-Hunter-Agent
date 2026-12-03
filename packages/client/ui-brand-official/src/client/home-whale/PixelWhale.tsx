/** Home frame layer: a decorative Job Hunter emblem watermark below the Conversation content. */
import type { ReactNode } from 'react'
import type { GlobalStandardProps } from '@deepseek-ai/dsh-client-ui-slots/client'
import type { HeroFrameOwnerProps } from '@deepseek-ai/dsh-client-ui-conversation/client'
// Type-only: the `useTheme` standard prop merge.
import type {} from '@deepseek-ai/dsh-client-ui-theme/client'
import jobHunterLogoUrl from '../assets/job-hunter-logo.png'
import css from './PixelWhale.module.css'

/** Frame owner state, the theme standard prop, and the wrapped content. */
export type PixelWhaleProps = HeroFrameOwnerProps & Pick<GlobalStandardProps, 'useTheme'> & { children: ReactNode }

/**
 * Wrap the Conversation scroll body; while the home is shown, paint the Job Hunter emblem below the Conversation content.
 * @param props - the home state, the theme hook, and the wrapped scroll body.
 * @returns a layout-neutral frame around the children.
 */
export function PixelWhale({ hero, useTheme, children }: PixelWhaleProps) {
  useTheme(theme => theme.active)
  return (
    <div className={css.layer}>
      {hero && (
        <div className={css.watermarkWrap} data-home-whale="" aria-hidden="true">
          <img src={jobHunterLogoUrl} className={css.watermark} alt="" draggable={false} />
        </div>
      )}
      {children}
    </div>
  )
}
