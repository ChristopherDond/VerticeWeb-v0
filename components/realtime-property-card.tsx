"use client"

import { BarChart, Bar, XAxis, ResponsiveContainer, Tooltip, Cell } from "recharts"
import { motion, AnimatePresence } from "framer-motion"
import { useState, useEffect } from "react"
import { Handshake, Sparkles } from "lucide-react"

const defaultHourlyData = [
  { hour: "0h", matches: 120 },
  { hour: "2h", matches: 80 },
  { hour: "4h", matches: 45 },
  { hour: "6h", matches: 90 },
  { hour: "8h", matches: 280 },
  { hour: "10h", matches: 420 },
  { hour: "12h", matches: 380 },
  { hour: "14h", matches: 450 },
  { hour: "16h", matches: 520 },
  { hour: "18h", matches: 480 },
  { hour: "20h", matches: 350 },
  { hour: "22h", matches: 220 },
]

const defaultTopSearches = [
  { page: "Investidores-anjo", matches: 245 },
  { page: "Mentores de vendas", matches: 189 },
  { page: "Sócios estratégicos", matches: 156 },
  { page: "Especialistas em marketing", matches: 98 },
]

export function RealtimePropertyCard() {
  const [activeMembers, setActiveMembers] = useState(847)
  const [connections, setConnections] = useState(3420)
  const [hourlyData, setHourlyData] = useState(defaultHourlyData)
  const [topSearches, setTopSearches] = useState(defaultTopSearches)
  const [highlightedBar, setHighlightedBar] = useState(8)

  const maxMatches = Math.max(...hourlyData.map((d) => d.matches))

  // Animate member count
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveMembers((prev) => prev + Math.floor(Math.random() * 10) - 3)
      setConnections((prev) => prev + Math.floor(Math.random() * 5))
    }, 2000)
    return () => clearInterval(interval)
  }, [])

  // Animate bar highlight
  useEffect(() => {
    const interval = setInterval(() => {
      setHighlightedBar((prev) => (prev + 1) % hourlyData.length)
    }, 1500)
    return () => clearInterval(interval)
  }, [hourlyData.length])

  // Update hourly data periodically
  useEffect(() => {
    const interval = setInterval(() => {
      setHourlyData((prev) =>
        prev.map((item) => ({
          ...item,
          matches: Math.max(30, item.matches + Math.floor(Math.random() * 40) - 20),
        })),
      )
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  // Update top searches periodically
  useEffect(() => {
    const interval = setInterval(() => {
      setTopSearches((prev) =>
        prev.map((item) => ({
          ...item,
          matches: Math.max(50, item.matches + Math.floor(Math.random() * 20) - 10),
        })),
      )
    }, 2500)
    return () => clearInterval(interval)
  }, [])

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      viewport={{ once: true }}
      className="w-full rounded-2xl bg-white p-6"
      style={{
        boxShadow:
          "rgba(76, 29, 149, 0.06) 0px 0px 0px 1px, rgba(42, 51, 69, 0.04) 0px 1px 1px -0.5px, rgba(42, 51, 70, 0.04) 0px 3px 3px -1.5px, rgba(42, 51, 70, 0.04) 0px 6px 6px -3px, rgba(76, 29, 149, 0.04) 0px 12px 12px -6px, rgba(76, 29, 149, 0.04) 0px 24px 24px -12px",
      }}
    >
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <h3 className="text-lg font-semibold text-slate-900">Atividade da plataforma</h3>
          <span className="relative flex h-3 w-3">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-violet-400 opacity-75" />
            <span className="relative inline-flex h-3 w-3 rounded-full bg-violet-500" />
          </span>
        </div>
        <span className="text-sm text-slate-500">Ao vivo</span>
      </div>

      <div className="mb-6 grid grid-cols-2 gap-4">
        <motion.div
          className="rounded-xl bg-gradient-to-br from-violet-100 to-purple-200 p-4 text-black"
          whileHover={{ scale: 1.02 }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          <div className="flex items-center gap-2 mb-1">
            <Sparkles className="w-4 h-4 opacity-60" />
            <p className="text-sm opacity-80">Membros ativos</p>
          </div>
          <AnimatePresence mode="wait">
            <motion.p
              key={activeMembers}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="text-3xl font-bold"
            >
              {activeMembers.toLocaleString("pt-BR")}
            </motion.p>
          </AnimatePresence>
        </motion.div>
        <motion.div
          className="rounded-xl bg-gradient-to-br from-blue-100 to-indigo-200 p-4 text-black"
          whileHover={{ scale: 1.02 }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          <div className="flex items-center gap-2 mb-1">
            <Handshake className="w-4 h-4 opacity-60" />
            <p className="text-sm opacity-80">Conexões feitas</p>
          </div>
          <AnimatePresence mode="wait">
            <motion.p
              key={connections}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="text-3xl font-bold"
            >
              {connections.toLocaleString("pt-BR")}
            </motion.p>
          </AnimatePresence>
        </motion.div>
      </div>

      <div className="mb-6">
        <p className="mb-3 text-sm font-medium text-slate-700">Matches hoje</p>
        <div className="h-32">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={hourlyData}>
              <XAxis
                dataKey="hour"
                tick={{ fontSize: 10, fill: "#64748b" }}
                axisLine={false}
                tickLine={false}
                interval={1}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "white",
                  border: "1px solid #e2e8f0",
                  borderRadius: "8px",
                }}
              />
              <Bar dataKey="matches" radius={[4, 4, 0, 0]}>
                {hourlyData.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={index === highlightedBar ? "#7c3aed" : entry.matches === maxMatches ? "#a78bfa" : "#e2e8f0"}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div>
        <p className="mb-3 text-sm font-medium text-slate-700">Buscas em alta</p>
        <div className="space-y-2">
          {topSearches.map((search, index) => (
            <motion.div
              key={index}
              className="flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ backgroundColor: "#f1f5f9", x: 4 }}
            >
              <span className="text-sm text-slate-600">{search.page}</span>
              <AnimatePresence mode="wait">
                <motion.span
                  key={search.matches}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-sm font-medium text-slate-900"
                >
                  {search.matches}
                </motion.span>
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  )
}
