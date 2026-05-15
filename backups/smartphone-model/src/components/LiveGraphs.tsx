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
      <h2>Telemetry Stream</h2>

      <ChartBlock title="Power output (mW)">
        <ResponsiveContainer width="100%" height={140}>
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
              dataKey="power"
              stroke="#ffb347"
              strokeWidth={2}
              dot={false}
              isAnimationActive={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </ChartBlock>

      <ChartBlock title="Voltage & strain">
        <ResponsiveContainer width="100%" height={140}>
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
            />
            <Line
              type="monotone"
              dataKey="strain"
              stroke="#39ff14"
              strokeWidth={1.5}
              dot={false}
              isAnimationActive={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </ChartBlock>
    </aside>
  )
}

function ChartBlock({
  title,
  children,
}: {
  title: string
  children: ReactNode
}) {
  return (
    <div style={{ flex: 1, minHeight: 0, marginBottom: 12 }}>
      <h3 style={{ color: '#5a7a99', marginBottom: 6 }}>{title}</h3>
      {children}
    </div>
  )
}
