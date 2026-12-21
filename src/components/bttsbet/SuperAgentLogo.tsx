/* VISIONA — Super Agent IA BTTSPredict. Logo robot mignon ultra réaliste
   (couronne dorée, yeux cyan, ballon lumineux), décision propriétaire 2026-12-21. */
export const SUPER_AGENT_NAME = 'VISIONA'

export default function SuperAgentLogo({ size = 48, className }: { size?: number; className?: string }) {
  return (
    <img
      src="/visiona-logo.webp"
      width={size}
      height={size}
      className={className}
      alt="VISIONA, Super Agent IA BTTSPredict"
      draggable={false}
      style={{ display: 'block', borderRadius: '50%', objectFit: 'cover' }}
    />
  )
}
