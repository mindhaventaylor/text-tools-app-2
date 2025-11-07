'use client';

import { motion } from 'framer-motion';

interface BarChartData {
  name: string;
  value: number;
  color: string;
}

interface SimpleBarChartProps {
  data: BarChartData[];
  height?: number;
}

export default function SimpleBarChart({ data, height = 250 }: SimpleBarChartProps) {
  const maxValue = Math.max(...data.map(d => d.value));

  return (
    <div className="w-full" style={{ height }}>
      <div className="flex items-end justify-around h-full pb-8 px-4">
        {data.map((item, index) => (
          <div key={index} className="flex flex-col items-center flex-1 mx-2">
            <motion.div
              className="w-full rounded-t-lg relative"
              style={{
                backgroundColor: item.color,
                height: `${(item.value / maxValue) * 100}%`,
                minHeight: '20px'
              }}
              initial={{ height: 0 }}
              animate={{ height: `${(item.value / maxValue) * 100}%` }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
            >
              <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 text-xs font-semibold text-text">
                {item.value}
              </div>
            </motion.div>
            <div className="text-xs font-medium text-text-secondary mt-2 text-center">
              {item.name}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
