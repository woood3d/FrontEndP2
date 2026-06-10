import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend,
  BarChart, Bar,
} from 'recharts'

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899']

export function GraficaLineas({ data, dataKey, xKey = 'mes', titulo }) {
  return (
    <div className="rounded-xl bg-white p-5 shadow">
      <h3 className="mb-4 text-sm font-semibold text-gray-700">{titulo}</h3>
      <ResponsiveContainer width="100%" height={260}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis dataKey={xKey} tick={{ fontSize: 12 }} />
          <YAxis tick={{ fontSize: 12 }} />
          <Tooltip />
          <Line type="monotone" dataKey={dataKey} stroke="#3b82f6" strokeWidth={2} dot={{ r: 4 }} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}

export function GraficaPastel({ data, dataKey = 'cantidad', nameKey = 'tipo', titulo }) {
  return (
    <div className="rounded-xl bg-white p-5 shadow">
      <h3 className="mb-4 text-sm font-semibold text-gray-700">{titulo}</h3>
      <ResponsiveContainer width="100%" height={280}>
        <PieChart>
          <Pie data={data} dataKey={dataKey} nameKey={nameKey} cx="50%" cy="50%" outerRadius={90} label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}>
            {data.map((_, i) => (
              <Cell key={i} fill={COLORS[i % COLORS.length]} />
            ))}
          </Pie>
          <Legend />
          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
    </div>
  )
}

export function GraficaBarrasHorizontales({ data, dataKey, nameKey = 'categoria', titulo, color = '#f59e0b' }) {
  return (
    <div className="rounded-xl bg-white p-5 shadow">
      <h3 className="mb-4 text-sm font-semibold text-gray-700">{titulo}</h3>
      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={data} layout="vertical">
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis type="number" tick={{ fontSize: 12 }} domain={[0, 100]} />
          <YAxis dataKey={nameKey} type="category" tick={{ fontSize: 12 }} width={120} />
          <Tooltip formatter={(v) => `${v}%`} />
          <Bar dataKey={dataKey} fill={color} radius={[0, 4, 4, 0]} barSize={20} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}

export function GraficaBarrasVerticales({ data, dataKey = 'revisiones', nameKey = 'nombre', titulo, color = '#8b5cf6' }) {
  return (
    <div className="rounded-xl bg-white p-5 shadow">
      <h3 className="mb-4 text-sm font-semibold text-gray-700">{titulo}</h3>
      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={data} layout="vertical">
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis type="number" tick={{ fontSize: 12 }} />
          <YAxis dataKey={nameKey} type="category" tick={{ fontSize: 12 }} width={140} />
          <Tooltip />
          <Bar dataKey={dataKey} fill={color} radius={[0, 4, 4, 0]} barSize={18} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
