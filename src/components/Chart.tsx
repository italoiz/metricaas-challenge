'use client'

import { Area, AreaChart, CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Button } from "./Button";
import { IconBarChart } from "./IconBarChart";
import { IconDownload } from "./IconDownload";
import { IconTrendUp } from "./IconTrendUp";

export function Chart() {
  return (
    <div className="w-full bg-white p-6 rounded-2xl">
      <div className="w-full inline-flex items-center gap-4">
        <div className="inline-flex gap-1 pr-4 border-r border-[#EAECF0]">
          <Button active iconLeft={<IconTrendUp />}>Linhas</Button>
          <Button iconLeft={<IconBarChart />}>Barras</Button>
        </div>

        <div className="inline-flex gap-1 pr-4 border-r border-[#EAECF0]">
          <Button active>Dias</Button>
          <Button>Semanas</Button>
          <Button>Meses</Button>
          <Button>Trimestres</Button>
          <Button>Anos</Button>
        </div>

        <div className="inline-flex gap-1">
          <Button iconLeft={<IconDownload />}>Exportar</Button>
        </div>
      </div>

      <div className="w-full">
        <div className="mt-6 h-[376px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={[
                { month: 'Jan', value: 400, date: '19 jan, 2025' },
                { month: 'Fev', value: 300, date: '19 fev, 2025' },
                { month: 'Mar', value: 600, date: '19 mar, 2025' },
                { month: 'Abr', value: 800, date: '19 abr, 2025' },
                { month: 'Mai', value: 500, date: '19 mai, 2025' },
                { month: 'Jun', value: 700, date: '19 jun, 2025' },
                { month: 'Jul', value: 900, date: '19 jul, 2025' },
                { month: 'Ago', value: 650, date: '19 ago, 2025' },
                { month: 'Set', value: 750, date: '19 set, 2025' },
                { month: 'Out', value: 850, date: '19 out, 2025' },
                { month: 'Nov', value: 950, date: '19 nov, 2025' },
                { month: 'Dez', value: 1000, date: '19 dez, 2025' }
              ]}
              margin={{
                top: 0,
                right: 0,
                left: 12,
                bottom: 0,
              }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.1} />
              
              <XAxis 
                dataKey="month"
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#9CA3AF', fontSize: 12 }}
                dy={10}
              />

              <YAxis 
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#9CA3AF', fontSize: 12 }}
                tickFormatter={(value) => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value)}
                domain={[0, 1000]}
                ticks={[0, 200, 400, 600, 800, 1000]}
              />

              <Tooltip
                content={({ active, payload, label }) => {
                  if (active && payload && payload.length) {
                    const data = payload[0].payload;

                    return (
                      <div className="bg-white p-4 rounded-lg shadow-lg border border-gray-200 inline-flex flex-col gap-1">
                        <div className="text-sm text-[#344054] text-center font-medium">{data.date}</div>

                        <div className="text-2xl font-bold text-[#2E90FA] text-center">
                          {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(data.value)}
                        </div>

                        <div className="text-sm text-green-500 flex items-center gap-1">
                          <span>↗</span>
                          <span>12% vs 30 dias atrás</span>
                        </div>
                      </div>
                    );
                  }

                  return null;
                }}
                cursor={{ stroke: '#2E90FA', strokeWidth: 1, strokeDasharray: '5 5' }}
              />

              <Area 
                type="monotone" 
                dataKey="value" 
                stroke="#2E90FA" 
                strokeWidth={4}
                fill="rgba(46, 144, 250, 0.20)"
                dot={false}
                activeDot={{ r: 6, fill: '#2E90FA' }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}