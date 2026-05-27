import React, { useState, useMemo } from 'react';
import { FuelRatioState, FuelMetrics } from '../types';
import { Flame, RefreshCw, BarChart2, ShieldAlert, CheckCircle } from 'lucide-react';

export default function SustainableFuelLab() {
  const [ratios, setRatios] = useState<FuelRatioState>({
    bioBiomass: 40,
    eMethanol: 35,
    cellulosicHydrocarbon: 25,
  });

  // Handle ratio adjustment with mutual normalization to sum up to 100%
  const handleRatioChange = (key: keyof FuelRatioState, value: number) => {
    setRatios((prev) => {
      const otherKeys = (Object.keys(prev) as Array<keyof FuelRatioState>).filter((k) => k !== key);
      const remainingValue = 100 - value;
      const sumOthers = prev[otherKeys[0]] + prev[otherKeys[1]];
      
      let val0 = 0;
      let val1 = 0;

      if (sumOthers > 0) {
        val0 = Math.round((prev[otherKeys[0]] / sumOthers) * remainingValue);
        val1 = remainingValue - val0;
      } else {
        val0 = Math.round(remainingValue / 2);
        val1 = remainingValue - val0;
      }

      return {
        ...prev,
        [key]: value,
        [otherKeys[0]]: Math.max(0, val0),
        [otherKeys[1]]: Math.max(0, val1),
      };
    });
  };

  const metrics = useMemo<FuelMetrics>(() => {
    const { bioBiomass, eMethanol, cellulosicHydrocarbon } = ratios;

    // F1 high compression ratio engine wants extremely high Octane (102 RON+)
    // EMethanol is very high octane, Biomass is slightly lower, Cellulosic is moderate
    const octane = 98 + (bioBiomass * 0.04) + (eMethanol * 0.11) + (cellulosicHydrocarbon * 0.05);

    // Energy density: Cellulosic is highly dense (42 MJ/kg), Biomass (38 MJ/kg), E-Methanol (32 MJ/kg)
    const energyDensity = (bioBiomass * 0.38) + (eMethanol * 0.29) + (cellulosicHydrocarbon * 0.44);

    // CO2 Reduction: E-Methanol uses captured carbon (100% reduction contribution), bioBiomass (88%), cellulosic (82%)
    const co2Reduction = (bioBiomass * 0.88) + (eMethanol * 0.99) + (cellulosicHydrocarbon * 0.82);

    // Thermal tolerance
    const engineTempTolerance = 750 + (bioBiomass * 1.2) + (eMethanol * 0.4) + (cellulosicHydrocarbon * 2.2);

    return {
      octane: Number(octane.toFixed(1)),
      energyDensity: Number(energyDensity.toFixed(1)),
      co2Reduction: Math.round(co2Reduction),
      engineTempTolerance: Math.round(engineTempTolerance),
    };
  }, [ratios]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* 1. Left controls */}
      <div className="lg:col-span-5 bg-slate-900/40 border border-slate-850 rounded-2xl p-5 flex flex-col justify-between">
        <div>
          <h4 className="font-display font-medium text-lg text-white mb-2 flex items-center gap-2">
            <Flame className="w-5 h-5 text-orange-400" />
            2026零碳可持续生物燃料配比
          </h4>
          <p className="text-xs text-slate-400 mb-4 leading-relaxed">
            国际汽联F1赛制将于2026年全面强制使用<strong>100%完全可持续合成燃油</strong>。通过下述三大合成原料路径建立化学平衡，挑战最强的热工输出与极端抗爆燃烧。
          </p>

          <div className="space-y-4">
            {/* Bio-Biomass */}
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-300 font-medium flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-orange-500" />
                  生物有机垃圾中低温乙醚 (Bio-Ethers)
                </span>
                <span className="font-mono text-orange-400 font-bold">{ratios.bioBiomass}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={ratios.bioBiomass}
                onChange={(e) => handleRatioChange('bioBiomass', Number(e.target.value))}
                className="w-full h-1.5 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-orange-500"
              />
              <span className="text-[10px] text-slate-500 block">利用农业秸秆及餐余垃圾经酯化合成，碳循环吸收卓越。</span>
            </div>

            {/* E-Methanol */}
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-300 font-medium flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-blue-500" />
                  碳捕捉电子甲醚/单糖 (E-Methanol/E-Fuels)
                </span>
                <span className="font-mono text-blue-400 font-bold">{ratios.eMethanol}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={ratios.eMethanol}
                onChange={(e) => handleRatioChange('eMethanol', Number(e.target.value))}
                className="w-full h-1.5 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-blue-500"
              />
              <span className="text-[10px] text-slate-500 block">从大气提炼二氧化碳并结合绿电水电解，彻底截断源头排放。</span>
            </div>

            {/* Cellulosic Hydrocarbons */}
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-300 font-medium flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                  木质纤维素提取高能烃类 (High-Energy Cellulous)
                </span>
                <span className="font-mono text-emerald-400 font-bold">{ratios.cellulosicHydrocarbon}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={ratios.cellulosicHydrocarbon}
                onChange={(e) => handleRatioChange('cellulosicHydrocarbon', Number(e.target.value))}
                className="w-full h-1.5 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-emerald-500"
              />
              <span className="text-[10px] text-slate-500 block">高纯非淀粉高分子木本组织重整，拥有极高的物理热卡能量。</span>
            </div>
          </div>
        </div>

        {/* Diagnostic parameters list */}
        <div className="mt-4 pt-4 border-t border-slate-850 grid grid-cols-2 gap-2 text-xs font-mono">
          <div className="p-2 bg-slate-950/40 rounded-lg border border-slate-850/60">
            <div className="text-slate-500 text-[9px] uppercase">抗暴辛烷值 RON</div>
            <div className={`text-sm font-semibold mt-1 ${metrics.octane >= 102 ? 'text-orange-400' : 'text-slate-300'}`}>
              {metrics.octane} (F1标准极高压)
            </div>
          </div>
          <div className="p-2 bg-slate-950/40 rounded-lg border border-slate-850/60">
            <div className="text-slate-500 text-[9px] uppercase">燃气核心热稳定性</div>
            <div className="text-sm font-semibold text-emerald-400 mt-1">
              {metrics.engineTempTolerance} °C
            </div>
          </div>
        </div>
      </div>

      {/* 2. Middle display */}
      <div className="lg:col-span-4 bg-slate-900/40 border border-slate-850 rounded-2xl p-5 flex flex-col justify-between">
        <div>
          <h4 className="font-display font-medium text-lg text-white mb-2 flex items-center gap-2">
            <BarChart2 className="w-5 h-5 text-orange-400" />
            分子重整物理能量监控
          </h4>

          {/* Key metrics values */}
          <div className="grid grid-cols-2 gap-3 mb-4">
            <div className="p-3 bg-slate-950/80 border border-slate-850 rounded-xl text-center">
              <span className="text-[10px] font-mono text-slate-500 block">质量能量密度</span>
              <span className="text-xl font-bold font-mono text-white">
                {metrics.energyDensity} <span className="text-[10px] font-normal text-slate-500">MJ/kg</span>
              </span>
            </div>
            <div className="p-3 bg-slate-950/80 border border-slate-850 rounded-xl text-center">
              <span className="text-[10px] font-mono text-slate-500 block">温室气体实质减排</span>
              <span className="text-xl font-bold font-mono text-emerald-400">
                {metrics.co2Reduction}%
              </span>
            </div>
          </div>

          {/* Molecular representation dynamic Pie Circle using interactive SVG */}
          <div className="p-4 bg-slate-950 rounded-xl border border-slate-850 w-full flex flex-col items-center justify-center relative shadow-inner aspect-[4/3]">
            <svg viewBox="0 0 160 160" className="w-[120px] h-[120px] drop-shadow-[0_0_15px_rgba(249,115,22,0.15)]">
              {/* Center point */}
              <circle cx="80" cy="80" r="54" fill="none" stroke="rgba(30, 41, 59, 0.4)" strokeWidth="6" />
              
              {/* Procedural drawing of concentric arcs representing BioBiomass, eMethanol and cellulosic */}
              {/* BioBiomass Arc */}
              <circle
                cx="80" cy="80" r="50"
                fill="none"
                stroke="#f97316"
                strokeWidth="7"
                strokeDasharray={`${(ratios.bioBiomass / 100) * 314} 314`}
                strokeDashoffset="0"
                transform="rotate(-90, 80, 80)"
                className="transition-all duration-500"
              />

              {/* EMethanol Arc */}
              <circle
                cx="80" cy="80" r="40"
                fill="none"
                stroke="#3b82f6"
                strokeWidth="7"
                strokeDasharray={`${(ratios.eMethanol / 100) * 251} 251`}
                strokeDashoffset="0"
                transform="rotate(0, 80, 80)"
                className="transition-all duration-500"
              />

              {/* Cellulosic Arc */}
              <circle
                cx="80" cy="80" r="30"
                fill="none"
                stroke="#10b981"
                strokeWidth="7"
                strokeDasharray={`${(ratios.cellulosicHydrocarbon / 100) * 188} 188`}
                strokeDashoffset="0"
                transform="rotate(90, 80, 80)"
                className="transition-all duration-500"
              />

              {/* Flame core icon inside */}
              <g transform="translate(70, 70)">
                <ellipse cx="10" cy="12" rx="6" ry="10" fill="rgba(249,115,22,0.1)" stroke="rgba(249,115,22,0.4)" />
                <path d="M 10 3 Q 14 8 10 13 Q 6 17 10 20 Z" fill="#f97316" opacity="0.8" />
              </g>
            </svg>

            {/* Scientific caption */}
            <div className="text-[10px] font-mono text-slate-400 mt-2 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-orange-500" /> Bio: {ratios.bioBiomass}%
              <span className="w-1.5 h-1.5 rounded-full bg-blue-500" /> Synthetic: {ratios.eMethanol}%
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" /> Cellulosic: {ratios.cellulosicHydrocarbon}%
            </div>
          </div>
        </div>

        {/* Chemical analysis disclaimer */}
        <div className="mt-4 p-3 bg-slate-950 border border-slate-850 rounded-xl flex items-start gap-2.5">
          <ShieldAlert className="w-4 h-4 text-orange-400 mt-0.5 shrink-0" />
          <div>
            <div className="font-mono text-[10px] text-slate-300">防燃烧爆震指数监测</div>
            <div className="text-[11px] text-slate-400 leading-relaxed font-mono">
              {metrics.octane < 103 
                ? '电子合成燃油(E-Fuels)配比稍弱，整体抗爆震感指数达到普通民用98#/100#要求，但在14500转/分超强爆轰室下易引发缸内微爆。' 
                : metrics.energyDensity < 37
                ? '捕集醇类配重过剩，抗爆表现完美(106+ RON)，然而因电子甲醇平均摩尔能偏低，单圈质量耗油比上升4%，降低长距离优势。'
                : '平衡状态极佳。成功整合木本高卡重整烃的超强能级(40.5 MJ/kg)，同时CO2捕回抵扣减排率大于89%，完全合格2026极限规则。'
              }
            </div>
          </div>
        </div>
      </div>

      {/* 3. Right Side: Commercial extensions */}
      <div className="lg:col-span-3 bg-slate-900/40 border border-slate-850 rounded-2xl p-5 flex flex-col justify-between">
        <div>
          <h4 className="font-display font-medium text-lg text-white mb-2 flex items-center gap-2">
            <BarChart2 className="w-5 h-5 text-orange-400" />
            燃燃料化工商业转化地图
          </h4>
          <p className="text-xs text-slate-400 mb-4 leading-relaxed">
            极度严苛的抗爆化学方程式，可无缝平移到高排放交通替代与能源大循环中：
          </p>

          <div className="space-y-3.5">
            {/* SAF aviation */}
            <div className="p-3 bg-slate-950/60 border border-slate-850 hover:border-orange-500/30 rounded-xl transition-all group">
              <div className="flex justify-between items-start mb-1">
                <span className="font-display font-medium text-xs text-white group-hover:text-orange-400 transition-colors">
                  SAF 可持续民航航天燃油
                </span>
                <span className="text-[9px] font-mono font-medium px-1.5 py-0.5 rounded bg-orange-950/80 text-orange-400 border border-orange-800/80">
                  TRL 9 (产业化)
                </span>
              </div>
              <p className="text-[11px] text-slate-400 leading-normal">
                F1中针对高空极低气温、结冰阈值及超强涡轮压力下的防爆燃配比配重，可直接用于波音/空客宽体客机的SAF绿色重构。
              </p>
              <div className="flex justify-between text-[10px] font-mono text-slate-500 mt-2">
                <span>估计规模: 百亿美元</span>
                <span>核心材料: 木质纤维烷烃重组</span>
              </div>
            </div>

            {/* Industrial carbon capture */}
            <div className="p-3 bg-slate-950/60 border border-slate-850 hover:border-orange-500/30 rounded-xl transition-all group">
              <div className="flex justify-between items-start mb-1">
                <span className="font-display font-medium text-xs text-white group-hover:text-orange-400 transition-colors">
                  二氧化碳气体捕捉固化再利用
                </span>
                <span className="text-[9px] font-mono font-medium px-1.5 py-0.5 rounded bg-blue-950/80 text-blue-400 border border-blue-800/80">
                  TRL 6 (规模爆发)
                </span>
              </div>
              <p className="text-[11px] text-slate-400 leading-normal">
                将水泥厂、发电厂回收的CO2，结合富余绿电转化为液态甲醇，形成可直接储存的大规模化学二次有机液态电池蓄能。
              </p>
              <div className="flex justify-between text-[10px] font-mono text-slate-500 mt-2">
                <span>估值前景: 低碳大闭环</span>
                <span>核心材料: 电子烃化学合成触媒</span>
              </div>
            </div>

            {/* Marine clean shipping */}
            <div className="p-3 bg-slate-950/60 border border-slate-850 hover:border-orange-500/30 rounded-xl transition-all group">
              <div className="flex justify-between items-start mb-1">
                <span className="font-display font-medium text-xs text-white group-hover:text-orange-400 transition-colors">
                  远洋巨轮清洁绿色甲醇柴油
                </span>
                <span className="text-[9px] font-mono font-medium px-1.5 py-0.5 rounded bg-emerald-950/80 text-emerald-400 border border-emerald-800/80">
                  TRL 9 (成熟落地)
                </span>
              </div>
              <p className="text-[11px] text-slate-400 leading-normal">
                借用高含水、抗霉变的低温有机垃圾纤维素转化重整工艺，使远程散货巨轮在不更换内燃机前提下直接降碳85%以上。
              </p>
              <div className="flex justify-between text-[10px] font-mono text-slate-500 mt-2">
                <span>市场认可: 国际海运标准</span>
                <span>核心材料: 酯基轻烃混合体</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-4 p-2 bg-slate-950/40 border border-slate-850/60 rounded-xl flex items-center gap-2">
          <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
          <span className="text-[10px] text-slate-500">
            可持续碳燃料在多功能重载化工（重载船舶、绿色冶炼）上，是当前唯一能够完全抗衡锂电能量局限性的替代。
          </span>
        </div>
      </div>
    </div>
  );
}
