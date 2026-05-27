import React from 'react';
import { F1ComponentKey } from '../types';
import { ShieldCheck, UserCheck, Wind, Flame, Cpu } from 'lucide-react';

interface F1CarDigitalTwinProps {
  activeSection: F1ComponentKey;
  onSelectSection: (key: F1ComponentKey) => void;
}

export default function F1CarDigitalTwin({ activeSection, onSelectSection }: F1CarDigitalTwinProps) {
  // Hotspot definitions
  const hotspots = [
    {
      id: 'monocoque' as F1ComponentKey,
      name: '车身单体壳',
      subName: '碳纤维复合材料',
      desc: '1.5mm超轻量极限钢铁强度结构',
      x: '50%',
      y: '58%',
      icon: <ShieldCheck className="w-4 h-4" />,
      color: 'border-red-500 text-red-400 bg-red-950/80',
    },
    {
      id: 'seat' as F1ComponentKey,
      name: '定制生物安全舱',
      subName: '3D打印人机界面',
      desc: '非牛顿流体温控动态定型防过载座椅',
      x: '50%',
      y: '45%',
      icon: <UserCheck className="w-4 h-4" />,
      color: 'border-emerald-500 text-emerald-400 bg-emerald-950/80',
    },
    {
      id: 'aerodynamics' as F1ComponentKey,
      name: '主动前后翼片',
      subName: '毫米级气动形变检测',
      desc: '在极速、颠簸下主动抑制气动颤振',
      x: '50%',
      y: '12%',
      icon: <Wind className="w-4 h-4" />,
      color: 'border-blue-500 text-blue-400 bg-blue-950/80',
    },
    {
      id: 'fuel' as F1ComponentKey,
      name: '可持续生物燃油核心',
      subName: '100%零碳排燃料物理化学体系',
      desc: '2026新规核心：环碳中和与能量极速释发',
      x: '50%',
      y: '74%',
      icon: <Flame className="w-4 h-4" />,
      color: 'border-orange-500 text-orange-400 bg-orange-950/80',
    },
    {
      id: 'biometric' as F1ComponentKey,
      name: '皮肤电子传感器群',
      subName: '脑机接口 & 柔性生物微感器',
      desc: '汗液、ECG肌肉电极与防冲击传感器网络',
      x: '38%',
      y: '38%',
      icon: <Cpu className="w-4 h-4" />,
      color: 'border-purple-500 text-purple-400 bg-purple-950/80',
    },
  ];

  return (
    <div className="relative w-full h-[320px] md:h-[480px] bg-slate-950/70 border border-slate-800 rounded-2xl overflow-hidden p-6 flex flex-col md:flex-row items-center justify-between shadow-2xl">
      {/* Background Technic Grids */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(30,41,59,0.1)_1px,transparent_1px),linear-gradient(to_bottom,rgba(30,41,59,0.1)_1px,transparent_1px)] bg-[size:24px_24px]" />
      <div className="absolute top-0 left-0 w-full h-1 bg-red-500/80 animate-grid-scan opacity-20 pointer-events-none" />

      {/* SVG Tech F1 Render Panel */}
      <div className="relative w-full md:w-[50%] h-full flex items-center justify-center">
        {/* SVG wireframe F1 - elegant, clean design */}
        <svg
          viewBox="0 0 400 800"
          className="w-full h-full max-h-[440px] drop-shadow-[0_0_20px_rgba(239,68,68,0.15)]"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* F1 Car Outline */}
          <g stroke="rgba(71, 85, 105, 0.4)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            {/* Front Wing */}
            <path d="M 60 120 L 160 110 L 200 120 L 240 110 L 340 120 L 340 90 L 320 90 L 320 115 L 240 102 L 160 102 L 80 115 L 80 90 L 60 90 Z" />
            <line x1="200" y1="120" x2="200" y2="160" strokeWidth="2.5" stroke="rgba(148,163,184,0.3)" />

            {/* Nosecone */}
            <path d="M 180 120 L 185 240 L 175 300 L 225 300 L 215 240 L 220 120 Z" />
            
            {/* Front Suspension & Steering Rods */}
            <line x1="180" y1="180" x2="90" y2="190" strokeWidth="2" />
            <line x1="220" y1="180" x2="310" y2="190" strokeWidth="2" />
            <line x1="182" y1="210" x2="90" y2="190" strokeWidth="1" />
            <line x1="218" y1="210" x2="310" y2="190" strokeWidth="1" />

            {/* Front Wheels */}
            <rect x="50" y="140" width="40" height="100" rx="6" fill="#090d16" stroke="rgba(148,163,184,0.4)" />
            <rect x="310" y="140" width="40" height="100" rx="6" fill="#090d16" stroke="rgba(148,163,184,0.4)" />

            {/* Main Cockpit Sidepods */}
            <path d="M 175 300 Q 140 330 130 400 T 140 540 Q 150 630 170 650 L 230 650 Q 250 630 260 540 T 270 400 Q 260 330 225 300 Z" fill="#090d16" />

            {/* Helmet & Halo Structure */}
            <circle cx="200" cy="410" r="15" fill="#1e293b" stroke="rgba(239, 68, 68, 0.6)" strokeWidth="2" />
            {/* Halo ring */}
            <path d="M 175 380 Q 200 350 225 380 L 215 445 L 185 445 Z" stroke="rgba(148,163,184,0.6)" strokeWidth="1.5" />

            {/* Seats area */}
            <path
              d="M 185 425 L 215 425 L 218 470 L 225 500 L 175 500 L 182 470 Z"
              fill={activeSection === 'seat' ? 'rgba(16, 185, 129, 0.15)' : 'transparent'}
              stroke={activeSection === 'seat' ? '#10b981' : 'rgba(148,163,184,0.2)'}
              strokeWidth={activeSection === 'seat' ? '2' : '1'}
            />

            {/* Engine intake / airbox */}
            <path d="M 190 460 Q 200 450 210 460 L 215 540 Q 200 550 185 540 Z" />

            {/* Rear Suspension */}
            <line x1="160" y1="640" x2="70" y2="650" strokeWidth="2" />
            <line x1="240" y1="640" x2="330" y2="650" strokeWidth="2" />

            {/* Rear Wheels */}
            <rect x="40" y="590" width="50" height="120" rx="6" fill="#090d16" stroke="rgba(148,163,184,0.4)" />
            <rect x="310" y="590" width="50" height="120" rx="6" fill="#090d16" stroke="rgba(148,163,184,0.4)" />

            {/* Rear Wing */}
            <rect x="130" y="705" width="140" height="35" rx="2" fill="#020617" stroke="rgba(148,163,184,0.4)" />
            <line x1="130" y1="722" x2="270" y2="722" stroke="rgba(239,68,68,0.4)" strokeWidth="2" />
          </g>

          {/* Highlight overlays on active parts */}
          {activeSection === 'aerodynamics' && (
            <g>
              {/* Front wing highlight */}
              <path d="M 55 125 L 160 115 L 200 125 L 240 115 L 345 125" stroke="#3b82f6" strokeWidth="4" className="animate-pulse" />
              {/* Rear wing highlight */}
              <rect x="128" y="703" width="144" height="39" rx="3" stroke="#3b82f6" strokeWidth="2.5" fill="none" className="animate-pulse" />
            </g>
          )}

          {activeSection === 'monocoque' && (
            <path
              d="M 175 300 Q 140 330 130 400 T 140 540 Q 150 630 170 650 L 230 650 Q 250 630 260 540 T 270 400 Q 260 330 225 300 Z"
              stroke="#ef4444"
              strokeWidth="2.5"
              fill="rgba(239, 68, 68, 0.1)"
              className="animate-pulse"
            />
          )}

          {activeSection === 'fuel' && (
            <g>
              <rect x="180" y="550" width="40" height="90" rx="8" stroke="#f97316" strokeWidth="2" fill="rgba(249, 115, 22, 0.2)" className="animate-pulse" />
              <path d="M 200 560 L 200 630" stroke="#f97316" strokeWidth="2" strokeDasharray="4 4" />
            </g>
          )}

          {activeSection === 'biometric' && (
            <g>
              {/* Flexible sensor circles near safety zone */}
              <circle cx="160" cy="360" r="6" fill="#a855f7" className="animate-ping" />
              <circle cx="160" cy="360" r="4" fill="#a855f7" />
              <circle cx="240" cy="360" r="6" fill="#a855f7" className="animate-ping" />
              <circle cx="240" cy="360" r="4" fill="#a855f7" />
              <circle cx="180" cy="400" r="4" fill="#a855f7" />
              <circle cx="220" cy="400" r="4" fill="#a855f7" />
            </g>
          )}

          {/* Interactive Click Areas / Hotspot Target Overlays */}
          {hotspots.map((spot) => (
            <g key={spot.id} className="cursor-pointer" onClick={() => onSelectSection(spot.id)}>
              {/* Transparent hit area box */}
              {spot.id === 'aerodynamics' && <circle cx="200" cy="115" r="30" fill="transparent" />}
              {spot.id === 'seat' && <circle cx="200" cy="420" r="35" fill="transparent" />}
              {spot.id === 'monocoque' && <circle cx="200" cy="310" r="30" fill="transparent" />}
              {spot.id === 'fuel' && <circle cx="200" cy="600" r="35" fill="transparent" />}
              {spot.id === 'biometric' && <circle cx="160" cy="370" r="25" fill="transparent" />}
            </g>
          ))}
        </svg>

        {/* Floating hotspot label markers on top of car image */}
        {hotspots.map((spot) => {
          const isActive = activeSection === spot.id;
          return (
            <button
              id={`hotspot-btn-${spot.id}`}
              key={spot.id}
              onClick={() => onSelectSection(spot.id)}
              className={`absolute -translate-x-1/2 -translate-y-1/2 p-2 rounded-full border cursor-pointer hover:scale-110 transition-all z-20 ${
                isActive
                  ? 'bg-slate-900 border-yellow-400 ring-2 ring-yellow-400 shadow-[0_0_15px_rgba(234,179,8,0.5)]'
                  : 'bg-slate-950/90 border-slate-700 text-slate-400 hover:border-slate-500 hover:text-white'
              }`}
              style={{ left: spot.x, top: spot.y }}
              title={`${spot.name} - 点击切换`}
            >
              <div className="flex items-center justify-center">
                {spot.icon}
              </div>
            </button>
          );
        })}
      </div>

      {/* Explanatory Control Room Info Block */}
      <div className="w-full md:w-[45%] flex flex-col justify-center space-y-4">
        <div className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-red-500 animate-ping" />
          <span className="font-mono text-xs text-rose-400 uppercase tracking-widest">
            Formula 1 Telemetry Room / 数字化控制台
          </span>
        </div>

        <h3 className="font-display font-medium text-2xl tracking-tight text-white">
          F1极限材料商业转化数字孪生
        </h3>
        
        <p className="text-slate-300 text-sm leading-relaxed">
          点击赛车左侧各科技核心节点，进行虚拟工程学仿真，并深度探索碳纤维复合材料、非牛顿仿生包裹座椅、气动力微形变前后翼、100%可持续生物燃料，以及高敏感皮肤电子学的商用转化大盘。
        </p>

        {/* Quick Horizontal Selector */}
        <div className="grid grid-cols-2 gap-2 pt-2">
          {hotspots.map((s) => {
            const isSel = activeSection === s.id;
            return (
              <button
                id={`quick-sel-${s.id}`}
                key={s.id}
                onClick={() => onSelectSection(s.id)}
                className={`text-left p-2 rounded-lg border text-xs transition-all flex flex-col justify-between ${
                  isSel
                    ? 'bg-slate-900/90 border-red-500 ring-1 ring-red-500 text-white'
                    : 'bg-slate-950/40 border-slate-800 text-slate-400 hover:bg-slate-900/40'
                }`}
              >
                <span className="font-display font-medium block truncate text-[11px]">
                  {s.name}
                </span>
                <span className="font-mono text-[9px] text-slate-500 mt-1 block truncate">
                  {s.subName}
                </span>
              </button>
            );
          })}
        </div>

        {/* Bottom Metadata Info Card */}
        <div className="p-3 bg-slate-900/60 border border-slate-800/80 rounded-xl flex items-center gap-3">
          <div className="p-2.5 rounded-lg bg-red-950/50 border border-red-900/40 text-red-500 font-mono text-xs font-bold shrink-0">
            2026 REGS
          </div>
          <div>
            <div className="text-[11px] font-mono text-red-400">赛制核心规范更新</div>
            <div className="text-xs text-slate-400">转为100%可持续生物替代燃油，并对定制座椅、窄气动结构及微量压感检测提出更高集成度要求。</div>
          </div>
        </div>
      </div>
    </div>
  );
}
