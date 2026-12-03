import { JobHunterLogo } from '@deepseek-ai/dsh-client-ui-primitives/client'
import type { SidebarBrandMarkOwnerProps } from '@deepseek-ai/dsh-client-ui-sidebar/client'

/**
 * Render the Job Hunter mark with the presentation requested by its host surface.
 * @param props - Host-supplied mark presentation.
 * @returns the Job Hunter emblem mark.
 */
export function OfficialBrandMark({ size }: SidebarBrandMarkOwnerProps) {
  return <JobHunterLogo size={size} />
}

/**
 * Render the Job Hunter name artwork without its independently slotted mark.
 * @returns the Job Hunter wordmark.
 */
export function OfficialBrandName() {
  return (
    <span style={{ fontWeight: 600, letterSpacing: '0.03em', color: 'var(--dsw-alias-label-primary)' }}>
      Job Hunter
    </span>
  )
}
