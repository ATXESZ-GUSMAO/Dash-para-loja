import { Card } from '../ui/index';

export function Sparkline({ data, color = '#8b5cf6' }) {
    const min = Math.min(...data);
    const max = Math.max(...data);
    const range = max - min || 1;
    const width = 100;
    const height = 30;

    const points = data.map((val, i) => {
        const x = (i / (data.length - 1)) * width;
        const y = height - ((val - min) / range) * height;
        return `${x},${y}`;
    }).join(' ');

    return (
        <svg width="100%" height={height} viewBox={`0 0 ${width} ${height}`} className="overflow-visible">
            <polyline
                fill="none"
                stroke={color}
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                points={points}
                className="drop-shadow-sm"
            />
        </svg>
    );
}

export function MetricCard({ title, value, icon: Icon, trend, trendValue, colorClass, chartData }) {
    return (
        <Card className="p-6 flex flex-col gap-4 group hover:border-brand-500/30">
            <div className="flex items-center justify-between">
                <div className={`p-3 rounded-2xl ${colorClass} text-white shadow-lg shadow-brand-500/20 group-hover:scale-110 transition-all duration-500`}>
                    <Icon size={20} strokeWidth={2.5} />
                </div>
                {trend && (
                    <div className={`flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-black ${trend === 'up' ? 'bg-emerald-500/10 text-emerald-600' : 'bg-rose-500/10 text-rose-600'}`}>
                        {trend === 'up' ? '▲' : '▼'} {trendValue}
                    </div>
                )}
            </div>
            <div className="flex items-end justify-between gap-4 mt-2">
                <div>
                    <p className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest leading-none mb-2">{title}</p>
                    <h3 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">
                        {value}
                    </h3>
                </div>
                {chartData && (
                    <div className="w-20 mb-1 opacity-60 group-hover:opacity-100 transition-opacity">
                        <Sparkline data={chartData} color={trend === 'up' ? '#10b981' : '#f43f5e'} />
                    </div>
                )}
            </div>
        </Card>
    );
}

export function SalesChart({ data }) {
    const max = Math.max(...data) || 1;

    return (
        <div className="w-full h-56 flex items-end justify-between gap-3 mt-8">
            {data.map((val, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-4 group relative">
                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[10px] font-bold py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
                        {val}
                    </div>
                    <div
                        className="w-full bg-slate-100 dark:bg-surface-800/50 group-hover:bg-brand-500/10 rounded-2xl transition-all duration-500 relative flex flex-col justify-end overflow-hidden"
                        style={{ height: '100%' }}
                    >
                        <div
                            className="w-full bg-gradient-to-t from-brand-600 to-brand-400 rounded-2xl shadow-[0_0_20px_rgba(139,92,246,0.2)] transition-all duration-700 ease-out"
                            style={{ height: `${(val / max) * 100}%` }}
                        />
                    </div>
                    <span className="text-[9px] font-black text-slate-400 uppercase tracking-tighter">M{i + 1}</span>
                </div>
            ))}
        </div>
    );
}
