type DualLabelProps = {
  plain: string
  tech?: string
  title?: string
}

export function DualLabel({ plain, tech, title }: DualLabelProps) {
  return (
    <span className="dual-label" title={title ?? tech}>
      <span className="dual-label-plain">{plain}</span>
      {tech && <span className="dual-label-tech">{tech}</span>}
    </span>
  )
}

type ReadoutProps = {
  plainLabel: string
  techLabel?: string
  value: string
  warn?: boolean
  hint?: string
}

export function Readout({ plainLabel, techLabel, value, warn, hint }: ReadoutProps) {
  return (
    <div className="metric" title={hint}>
      <label>
        <DualLabel plain={plainLabel} tech={techLabel} />
      </label>
      <strong className={warn ? 'warn' : undefined}>{value}</strong>
    </div>
  )
}
