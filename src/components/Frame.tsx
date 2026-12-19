import type { ReactNode } from 'react'

export default function Frame({ children }: { children: ReactNode }) {
  return (
    <div className="frame">
      <div className="frame-inner">{children}</div>
    </div>
  )
}
