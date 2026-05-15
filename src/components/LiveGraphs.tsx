import type { ReactNode } from 'react'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from 'recharts'
import { useLabStore } from '../store/useLabStore'
import { DualLabel } from './DualLabel'

const chartStyle = {
  fontSize: 10,
  fill: '#5a7a99',
  fontFamily: 'JetBrains Mono, monospace',
}

export function LiveGraphs() {
  const history = useLabStore((s) => s.history)
  const data = history.map((s, i) => ({
    i,
    power: s.power,
    voltage: s.voltage,
    strain: s.strain * 100,
  }))

  return (
    <aside className="lab-panel chart-panel">
      <h2>Live charts</h2>
      <p className="panel-hint small chart-intro">
        Watch energy rise when you interact. Orange = power, blue = voltage, green = flex in the
        material.
      </p>

      <ChartBlock
        plain="Power over time"
        tech="mW"
        caption="How much electricity is being generated each moment"
      >
        <ResponsiveContainer width="100%" height={130}>
          <LineChart data={data} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
            <CartesianGrid stroke="rgba(0,212,255,0.08)" strokeDasharray="3 3" />
            <XAxis dataKey="i" hide />
            <YAxis tick={chartStyle} axisLine={false} tickLine={false} width={36} />
            <Tooltip
              formatter={(v: number) => [`${v.toFixed(2)} mW`, 'Power']}
              contentStyle={{
                background: '#061018',
                border: '1px solid rgba(0,212,255,0.3)',
                fontSize: 11,
              }}
            />
            <Line
              type="monotone"
              dataKey="power"
              stroke="#ffb347"
              strokeWidth={2}
              dot={false}
              isAnimationActive={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </ChartBlock>

      <ChartBlock
        plain="Voltage & squeeze"
        tech="V · strain %"
        caption="Signal strength and how much the piezo layer is flexing"
      >
        <ResponsiveContainer width="100%" height={130}>
          <LineChart data={data} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
            <CartesianGrid stroke="rgba(0,212,255,0.08)" strokeDasharray="3 3" />
            <XAxis dataKey="i" hide />
            <YAxis tick={chartStyle} axisLine={false} tickLine={false} width={36} />
            <Tooltip
              contentStyle={{
                background: '#061018',
                border: '1px solid rgba(0,212,255,0.3)',
                fontSize: 11,
              }}
            />
            <Line
              type="monotone"
              dataKey="voltage"
              stroke="#00d4ff"
              strokeWidth={2}
              dot={false}
              isAnimationActive={false}
              name="Voltage (V)"
            />
            <Line
              type="monotone"
              dataKey="strain"
              stroke="#39ff14"
              strokeWidth={1.5}
              dot={false}
              isAnimationActive={false}
              name="Squeeze (%)"
            />
          </LineChart>
        </ResponsiveContainer>
      </ChartBlock>
    </aside>
  )
}

function ChartBlock({
  plain,
  tech,
  caption,
  children,
}: {
  plain: string
  tech: string
  caption: string
  children: ReactNode
}) {
  return (
    <div className="chart-block">
      <h3>
        <DualLabel plain={plain} tech={tech} />
      </h3>
      <p className="panel-hint small">{caption}</p>
      {children}
    </div>
  )
}
