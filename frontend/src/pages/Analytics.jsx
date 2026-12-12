
import React, { useEffect, useState } from 'react'
import {
  Users,
  Stethoscope,
  CalendarDays,
  IndianRupee,
  TrendingUp,
  Activity,
  RefreshCw,
  AlertCircle
} from 'lucide-react'

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  Legend
} from 'recharts'

const API_URL = 'http://localhost:5000/api/analytics'

const COLORS = ['#22D3C5', '#818CF8', '#F59E0B', '#F472B6', '#38BDF8', '#A78BFA']

function formatCurrency(value) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(value || 0)
}

function KpiCard({ title, value, icon: Icon, subtitle }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-slate-900/70 p-5 shadow-lg">
      <div className="flex items-center justify-between">
        <p className="text-sm text-slate-400">{title}</p>
        <div className="rounded-xl bg-teal-400/10 p-3">
          <Icon className="h-5 w-5 text-teal-300" />
        </div>
      </div>
      <h2 className="mt-4 text-3xl font-bold text-white">{value}</h2>
      <p className="mt-2 text-xs text-slate-500">{subtitle}</p>
    </div>
  )
}

function ChartCard({ title, children }) {
  return (
    <section className="rounded-2xl border border-white/10 bg-slate-900/70 p-5 shadow-lg">
      <h3 className="mb-5 text-lg font-semibold text-white">{title}</h3>
      <div className="h-72 w-full">{children}</div>
    </section>
  )
}

function EmptyChart() {
  return (
    <div className="flex h-full items-center justify-center text-sm text-slate-500">
      No chart data available
    </div>
  )
}

export default function Analytics() {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const fetchAnalytics = async () => {
    try {
      setLoading(true)
      setError('')

      const response = await fetch(API_URL)
      const result = await response.json()

      if (!response.ok || !result.success) {
        throw new Error(result.message || result.error || 'Unable to load analytics')
      }

      setData(result)
    } catch (err) {
      setError(err.message || 'Unable to connect to analytics API')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchAnalytics()
  }, [])

  if (loading) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center text-teal-300">
        <RefreshCw className="mr-3 h-5 w-5 animate-spin" />
        Loading Snowflake analytics...
      </div>
    )
  }

  if (error) {
    return (
      <div className="mx-auto my-16 max-w-2xl rounded-2xl border border-red-400/20 bg-red-950/30 p-8 text-center">
        <AlertCircle className="mx-auto mb-3 h-10 w-10 text-red-400" />
        <h2 className="text-xl font-semibold text-white">Analytics unavailable</h2>
        <p className="mt-2 text-sm text-red-200">{error}</p>
        <button
          onClick={fetchAnalytics}
          className="mt-5 rounded-xl bg-teal-400 px-5 py-2 font-semibold text-slate-950"
        >
          Retry
        </button>
      </div>
    )
  }

  const kpis = data?.kpis || {}

  const patientGender = data?.patientGender || []
  const patientConditions = data?.patientConditions || []
  const appointmentStatus = data?.appointmentStatus || []
  const monthlyAppointments = data?.monthlyAppointments || []
  const revenueByService = data?.revenueByService || []
  const billingStatus = data?.billingStatus || []
  const doctorWorkload = data?.doctorWorkload || []

  return (
    <div className="min-h-screen bg-slate-950 px-4 py-8 text-white sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-teal-300">
              NexusCare Intelligence
            </p>
            <h1 className="mt-2 text-3xl font-bold sm:text-4xl">
              Analytics Dashboard
            </h1>
            <p className="mt-2 text-sm text-slate-400">
              Hospital insights powered by Snowflake
            </p>
          </div>

          <button
            onClick={fetchAnalytics}
            className="flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-slate-900 px-4 py-3 text-sm font-medium hover:border-teal-300/50"
          >
            <RefreshCw className="h-4 w-4" />
            Refresh data
          </button>
        </div>

        {/* KPI Cards */}
        <div className="mb-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          <KpiCard
            title="Total Patients"
            value={kpis.patients ?? 0}
            icon={Users}
            subtitle="Patients in hospital database"
          />
          <KpiCard
            title="Total Doctors"
            value={kpis.doctors ?? 0}
            icon={Stethoscope}
            subtitle="Registered doctors"
          />
          <KpiCard
            title="Appointments"
            value={kpis.appointments ?? 0}
            icon={CalendarDays}
            subtitle="Total recorded appointments"
          />
          <KpiCard
            title="Total Revenue"
            value={formatCurrency(kpis.revenue)}
            icon={IndianRupee}
            subtitle={`Paid: ${formatCurrency(kpis.paidRevenue)}`}
          />
        </div>

        {/* Revenue summary */}
        <div className="mb-8 grid gap-5 md:grid-cols-2">
          <div className="rounded-2xl border border-teal-400/20 bg-gradient-to-br from-teal-500/15 to-slate-900 p-6">
            <div className="flex items-center gap-3 text-teal-300">
              <TrendingUp className="h-5 w-5" />
              <span className="text-sm font-medium">Paid Revenue</span>
            </div>
            <p className="mt-3 text-3xl font-bold">
              {formatCurrency(kpis.paidRevenue)}
            </p>
          </div>

          <div className="rounded-2xl border border-amber-400/20 bg-gradient-to-br from-amber-500/10 to-slate-900 p-6">
            <div className="flex items-center gap-3 text-amber-300">
              <Activity className="h-5 w-5" />
              <span className="text-sm font-medium">Outstanding Revenue</span>
            </div>
            <p className="mt-3 text-3xl font-bold">
              {formatCurrency(kpis.outstandingRevenue)}
            </p>
          </div>
        </div>

        {/* Patient charts */}
        <div className="mb-8 grid gap-6 lg:grid-cols-2">

          <ChartCard title="Patient Gender Distribution">
            {patientGender.length ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={patientGender}
                    dataKey="VALUE"
                    nameKey="NAME"
                    cx="50%"
                    cy="50%"
                    outerRadius={90}
                    label
                  >
                    {patientGender.map((entry, index) => (
                      <Cell key={entry.NAME} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            ) : <EmptyChart />}
          </ChartCard>

          <ChartCard title="Patient Conditions">
            {patientConditions.length ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={patientConditions} layout="vertical" margin={{ left: 15 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                  <XAxis type="number" stroke="#94A3B8" />
                  <YAxis
                    type="category"
                    dataKey="NAME"
                    width={110}
                    stroke="#94A3B8"
                    tick={{ fontSize: 11 }}
                  />
                  <Tooltip />
                  <Bar dataKey="VALUE" fill="#22D3C5" radius={[0, 6, 6, 0]} />
                </BarChart>
              </ResponsiveContainer>
            ) : <EmptyChart />}
          </ChartCard>
        </div>

        {/* Appointment charts */}
        <div className="mb-8 grid gap-6 lg:grid-cols-2">

          <ChartCard title="Monthly Appointment Trends">
            {monthlyAppointments.length ? (
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={monthlyAppointments}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                  <XAxis dataKey="MONTH" stroke="#94A3B8" />
                  <YAxis stroke="#94A3B8" />
                  <Tooltip />
                  <Line
                    type="monotone"
                    dataKey="APPOINTMENTS"
                    stroke="#22D3C5"
                    strokeWidth={3}
                    dot={{ r: 5 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            ) : <EmptyChart />}
          </ChartCard>

          <ChartCard title="Appointment Status">
            {appointmentStatus.length ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={appointmentStatus}
                    dataKey="VALUE"
                    nameKey="NAME"
                    cx="50%"
                    cy="50%"
                    outerRadius={90}
                    label
                  >
                    {appointmentStatus.map((entry, index) => (
                      <Cell key={entry.NAME} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            ) : <EmptyChart />}
          </ChartCard>
        </div>

        {/* Revenue charts */}
        <div className="mb-8 grid gap-6 lg:grid-cols-2">

          <ChartCard title="Revenue by Medical Service">
            {revenueByService.length ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={revenueByService}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                  <XAxis dataKey="NAME" stroke="#94A3B8" tick={{ fontSize: 10 }} />
                  <YAxis stroke="#94A3B8" />
                  <Tooltip formatter={(value) => formatCurrency(value)} />
                  <Bar dataKey="REVENUE" fill="#818CF8" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            ) : <EmptyChart />}
          </ChartCard>

          <ChartCard title="Billing Status">
            {billingStatus.length ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={billingStatus}
                    dataKey="VALUE"
                    nameKey="NAME"
                    cx="50%"
                    cy="50%"
                    outerRadius={90}
                    label
                  >
                    {billingStatus.map((entry, index) => (
                      <Cell key={entry.NAME} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => formatCurrency(value)} />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            ) : <EmptyChart />}
          </ChartCard>
        </div>

        {/* Doctor workload */}
        <section className="overflow-hidden rounded-2xl border border-white/10 bg-slate-900/70">
          <div className="border-b border-white/10 p-5">
            <h3 className="text-lg font-semibold">Doctor Workload</h3>
            <p className="mt-1 text-sm text-slate-400">
              Appointment distribution by doctor
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-800/70 text-slate-400">
                <tr>
                  <th className="px-5 py-4">Doctor</th>
                  <th className="px-5 py-4">Appointments</th>
                </tr>
              </thead>
              <tbody>
                {doctorWorkload.map((doctor, index) => (
                  <tr key={`${doctor.NAME}-${index}`} className="border-t border-white/5">
                    <td className="px-5 py-4 font-medium text-white">{doctor.NAME}</td>
                    <td className="px-5 py-4 text-teal-300">{doctor.APPOINTMENTS}</td>
                  </tr>
                ))}

                {!doctorWorkload.length && (
                  <tr>
                    <td colSpan="2" className="px-5 py-8 text-center text-slate-500">
                      No doctor workload data available
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        <p className="mt-6 text-center text-xs text-slate-500">
          Analytics data retrieved from NexusCare Snowflake database.
        </p>

      </div>
    </div>
  )
}
