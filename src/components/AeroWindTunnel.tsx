import React, { useState, useMemo } from 'react';
import { WindTunnelState, WindTunnelMetrics } from '../types';
import { Wind, Play, Pause, AlertCircle, Sliders, Layers, ChevronRight } from 'lucide-react';

export default function AeroWindTunnel() {
  const [isPlaying, setIsPlaying] = useState(true);
  const [params, setParams] = useState<WindTunnelState>({
    windSpeed: 240, // km/h
    wingAngle: 18, // 5 to 45 degrees
    profileFlexibility: 25, // 0 to 100% stiffness-controlled
    narrowBodyMode: true,
  });

  // Calculate dynamic aerodynamic performance metrics based on physics formulas
  const metrics = useMemo<WindTunnelMetrics>(() => {
    const { windSpeed, wingAngle, profileFlexibility, narrowBodyMode } = params;

    // Convert km/h to m/s
    const v = windSpeed / 3.6;
    const airDensity = 1.225; // kg/m^3
    const wingArea = narrowBodyMode ? 0.38 : 0.55; // narrow body has lower footprint

    // Lift coefficient (Downforce) rises with angle of attack up to stall angle (say ~28 degrees)
    // Dynamic aero elastic deformation: at high wind speeds, a flexible wing bends, shedding downforce to reduce drag!
    const effectiveAngle = wingAngle * (1 - (profileFlexibility / 100) * (windSpeed / 350) * 0.3);
    const rad = (effectiveAngle * Math.PI) / 180;
    
    // Lift Coefficient Cl
    let cl = Math.sin(2 * rad) * 2.1;
    // Post-Stall aerodynamics deterioration
    if (effectiveAngle > 28) {
      cl = cl * Math.max(0.4, 1 - (effectiveAngle - 28) * 0.04);
    }

    // Drag Coefficient Cd: rises quadratically with angle
    let cd = 0.15 + 1.25 * Math.pow(Math.sin(rad), 2);
    if (effectiveAngle > 28) {
      cd += 0.25; // massive stall wake
    }

    // Aero calculations
    const downforce = 0.5 * airDensity * cl * wingArea * Math.pow(v, 2);
    const drag = 0.5 * airDensity * cd * wingArea * Math.pow(v, 2);
    
    // Aero efficiency (L/D ratio)
    let efficiencyScore = drag > 0 ? (downforce / drag) * 20 : 0;
    efficiencyScore = Math.min(100, Math.max(10, efficiencyScore));

    return {
      dragCoefficient: Number(cd.toFixed(3)),
      liftCoefficient: Number(cl.toFixed(3)),
      downforce: Math.round(downforce),
      efficiencyScore: Math.round(efficiencyScore),
    };
  }, [params]);

  // Generate wind tunnel SVG streamline paths dynamically
  const streamlines = useMemo(() => {
    const paths: string[] = [];
    const count = 10;
    const height = 160;
    const width = 360;

    const angleFactor = params.wingAngle;
    const windScale = params.windSpeed / 350;

    // Define wing geometry coordinates inside wind tunnel for airflow warp
    // Wing center around X: 160, Y: 80
    const wingX = 160;
    const wingY = 80;
    
    // Check if wing has stalled (angle too steep) and caused massive vortex turbulence
    const isStalled = angleFactor > 28;

    for (let i = 0; i < count; i++) {
      const startY = 15 + i * 14;

      // Base streamline equation: horizontal lines that bend around the wing
      let pathStr = `M 0 ${startY}`;
      
      const segments = 24;
      for (let s = 1; s <= segments; s++) {
        const x = (width / segments) * s;
        let y = startY;

        // Airflow physical distorstions near the wing
        const dist = Math.abs(x - wingX);
        if (dist < 90) {
          const factor = Math.max(0, 1 - dist / 90); // 1 at wing center, 0 far away
          
          // Streamlines go UP above the wing, DOWN under it
          if (startY < wingY) {
            // Upper air accelerates (low pressure): squeezed upwards
            const liftWarp = -15 * Math.sin((angleFactor * Math.PI) / 180) * factor;
            y += liftWarp;
          } else {
            // Lower air decelerates (high pressure): pushed downwards
            const downWarp = 10 * Math.sin((angleFactor * Math.PI) / 180) * factor;
            y += downWarp;
          }
        }

        // Downstream turbulent vortex wake behind the wing (X > 180)
        if (x > wingX + 15) {
          const wakeDist = x - (wingX + 15);
          const wakeFactor = Math.max(0, 1 - wakeDist / 180); // dissipates downflow

          // If wing tilt angle is huge, we have massive separation swirls (vortex vibration)
          if (isStalled) {
            const timePhase = Date.now() * 0.008;
            const flutter = Math.sin(x * 0.15 - timePhase) * (angleFactor * 0.3) * wakeFactor;
            y += flutter;
          } else {
            // Normal downward flow slant (downwash angle offset)
            const downwash = (angleFactor * 0.45) * Math.sin((angleFactor * Math.PI) / 180) * wakeFactor;
            y += downwash;
            // High wind speeds introduce minor lift oscillation (chatter vibration)
            const microFlutter = Math.sin((x * 0.45) + (Date.now() * 0.015)) * (windScale * 1.5) * wakeFactor;
            y += microFlutter;
          }
        }

        pathStr += ` L ${x} ${y}`;
      }
      paths.push(pathStr);
    }

    return paths;
  }, [params.wingAngle, params.windSpeed]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* 1. Wind Tunnel Settings and 3D printing parameters */}
      <div className="lg:col-span-5 bg-slate-900/40 border border-slate-850 rounded-2xl p-5 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-display font-medium text-lg text-white flex items-center gap-2">
              <Sliders className="w-5 h-5 text-blue-400" />
              气动风洞与材料物理测试
            </h4>
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className={`p-1.5 rounded-lg border text-xs cursor-pointer flex items-center gap-1 transition-all ${
                isPlaying
                  ? 'bg-blue-950/80 text-blue-400 border-blue-800'
                  : 'bg-slate-900 text-slate-400 border-slate-800'
              }`}
            >
              {isPlaying ? (
                <>
                  <Pause className="w-3.5 h-3.5" />
                  流动暂停
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 fill-current" />
                  流动启动
                </>
              )}
            </button>
          </div>

          <p className="text-xs text-slate-400 mb-4 leading-relaxed">
            在大角度下，F1前翼和侧流需要配合极高形变刚度。此处的3D打印测试仪用于对翼片材料配比进行微调。
          </p>

          {/* Model toggle */}
          <div className="p-3 bg-slate-950/60 border border-slate-850 rounded-xl mb-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-slate-300 font-medium">前翼空间气流截面 (车身比列配平)</span>
              <span className="text-[10px] font-mono text-blue-400">目前选定 : {params.narrowBodyMode ? '窄体前翼' : '宽体前翼'}</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => setParams({ ...params, narrowBodyMode: true })}
                className={`py-1.5 px-3 rounded text-xs font-mono transition-all ${
                  params.narrowBodyMode
                    ? 'bg-blue-900/40 text-blue-400 border border-blue-700/80 font-bold'
                    : 'bg-slate-900 text-slate-500 border border-transparent'
                }`}
              >
                NARROW (窄体赛制)
              </button>
              <button
                onClick={() => setParams({ ...params, narrowBodyMode: false })}
                className={`py-1.5 px-3 rounded text-xs font-mono transition-all ${
                  !params.narrowBodyMode
                    ? 'bg-blue-900/40 text-blue-400 border border-blue-700/80 font-bold'
                    : 'bg-slate-900 text-slate-500 border border-transparent'
                }`}
              >
                WIDE-BODY (传统宽体)
              </button>
            </div>
          </div>

          <div className="space-y-4">
            {/* Wind speed slider */}
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-400">风洞鼓风流速 (模拟赛道速度)</span>
                <span className="font-mono text-blue-400 font-bold">{params.windSpeed} km/h</span>
              </div>
              <input
                type="range"
                min="40"
                max="350"
                value={params.windSpeed}
                onChange={(e) => setParams({ ...params, windSpeed: Number(e.target.value) })}
                className="w-full h-1.5 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-blue-500"
              />
              <div className="flex justify-between text-[9px] text-slate-500 mt-1">
                <span>40 km/h (维修区限速)</span>
                <span>350 km/h (蒙扎赛道极限极速)</span>
              </div>
            </div>

            {/* Attack Angle Slider */}
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-400">翼片迎角 / 攻角倾斜</span>
                <span className="font-mono text-blue-400 font-bold">{params.wingAngle}°</span>
              </div>
              <input
                type="range"
                min="5"
                max="45"
                value={params.wingAngle}
                onChange={(e) => setParams({ ...params, wingAngle: Number(e.target.value) })}
                className="w-full h-1.5 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-blue-500"
              />
              <div className="flex justify-between text-[9px] text-slate-500 mt-1">
                <span>5° (高速平缓极低阻力)</span>
                <span>45° (陡峭山路极限下压力)</span>
              </div>
            </div>

            {/* Profile Elastic Stiffness */}
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-400">3D打印物理晶格柔韧度 (Aero-Elasticity)</span>
                <span className="font-mono text-blue-400 font-bold">{params.profileFlexibility}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={params.profileFlexibility}
                onChange={(e) => setParams({ ...params, profileFlexibility: Number(e.target.value) })}
                className="w-full h-1.5 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-blue-500"
              />
              <div className="flex justify-between text-[9px] text-slate-500 mt-1">
                <span>0% (高碳钢极致刚硬)</span>
                <span>100% (高柔可绕性热塑合金)</span>
              </div>
            </div>
          </div>
        </div>

        {/* Live physical diagnostic telemetry */}
        <div className="mt-4 pt-4 border-t border-slate-850 grid grid-cols-2 gap-2 text-xs font-mono">
          <div className="p-2 bg-slate-950/40 rounded-lg border border-slate-850/60">
            <div className="text-slate-500 text-[9px] uppercase">气动阻力系数 Cd</div>
            <div className="text-sm font-semibold text-slate-300 mt-1">
              {metrics.dragCoefficient}
            </div>
          </div>
          <div className="p-2 bg-slate-950/40 rounded-lg border border-slate-850/60">
            <div className="text-slate-500 text-[9px] uppercase">气动升力(压)系数 Cl</div>
            <div className="text-sm font-semibold text-sky-400 mt-1">
              -{metrics.liftCoefficient}
            </div>
          </div>
        </div>
      </div>

      {/* 2. Middle Grid: Wind Tunnel Streamline Simulation */}
      <div className="lg:col-span-4 bg-slate-900/40 border border-slate-850 rounded-2xl p-5 flex flex-col justify-between">
        <div>
          <h4 className="font-display font-medium text-lg text-white mb-2 flex items-center gap-2">
            <Wind className="w-5 h-5 text-blue-400" />
            气流流场矢量图 (Wind Tunnel Twin)
          </h4>

          {/* Key metrics values */}
          <div className="grid grid-cols-2 gap-3 mb-4">
            <div className="p-3 bg-slate-950/80 border border-slate-850 rounded-xl">
              <span className="text-[10px] font-mono text-slate-500 block">实时抓地下压力</span>
              <span className="text-xl font-bold font-mono text-emerald-400">
                {metrics.downforce} <span className="text-[10px] font-normal text-slate-500">N</span>
              </span>
            </div>
            <div className="p-3 bg-slate-950/80 border border-slate-850 rounded-xl">
              <span className="text-[10px] font-mono text-slate-500 block">空气动力学效率</span>
              <span className="text-xl font-bold font-mono text-blue-400">
                {metrics.efficiencyScore}%
              </span>
            </div>
          </div>

          {/* Wind Tunnel Streamline Box - Animated SVG fluid simulator */}
          <div className="relative bg-black rounded-xl border border-slate-800 p-2 overflow-hidden aspect-[9/5] w-full flex items-center justify-center">
            {/* Streamlines drawing */}
            <svg
              className="absolute inset-0 w-full h-full"
              viewBox="0 0 360 160"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Draw animated particles flowing in tunnel */}
              {streamlines.map((p, idx) => (
                <path
                  key={idx}
                  d={p}
                  stroke={params.wingAngle > 28 ? 'rgba(239, 68, 68, 0.45)' : 'rgba(14, 165, 233, 0.45)'}
                  strokeWidth="1.2"
                  strokeDasharray={isPlaying ? '8, 12' : 'none'}
                  strokeDashoffset={isPlaying ? (Date.now() * 0.05 * (params.windSpeed / 200) + idx * 25) % 100 : 0}
                  className="transition-all duration-300"
                />
              ))}

              {/* F1 Wing profile body (centered at X: 160, Y: 80) */}
              <g transform={`translate(160, 80) rotate(${params.wingAngle}, 0, 0)`}>
                {/* Custom aerofoil structure */}
                <path
                  d="M -30 -4 C -10 -15 20 -15 30 -2 L 25 4 C 10 2 -20 2 -30 -4 Z"
                  fill="#1e293b"
                  stroke={params.profileFlexibility > 50 ? '#eab308' : '#3b82f6'}
                  strokeWidth="2"
                />
                <line x1="-30" y1="-4" x2="30" y2="-2" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
              </g>

              {/* Angle scale pointer */}
              <g transform="translate(160, 80)">
                <line x1="0" y1="0" x2="45" y2="0" stroke="rgba(226, 232, 240, 0.15)" strokeWidth="1" strokeDasharray="3 3" />
                <path d="M 40 -5 L 45 0 L 40 5" stroke="rgba(226, 232, 240, 0.15)" strokeWidth="1" />
              </g>
            </svg>

            {/* Simulated Stall indicator warning */}
            {params.wingAngle > 28 && (
              <div className="absolute top-2 right-2 bg-red-950/95 border border-red-800 text-red-400 font-mono text-[9px] px-1.5 py-0.5 rounded flex items-center gap-1 animate-pulse">
                <AlertCircle className="w-3 h-3 text-red-500 shrink-0" />
                Laminar Stall (层流失速涡流)
              </div>
            )}

            {/* Aeroelastic Flex Indicator */}
            {params.profileFlexibility > 60 && params.windSpeed > 200 && (
              <div className="absolute bottom-2 left-2 bg-yellow-950/95 border border-yellow-800 text-yellow-400 font-mono text-[9px] px-1.5 py-0.5 rounded flex items-center gap-1">
                <Sliders className="w-3 h-3 text-yellow-500 shrink-0" />
                自适应下挠抑颤 (Dynamic Flexing)
              </div>
            )}
          </div>
        </div>

        {/* Physical analysis footer */}
        <div className="mt-4 p-3 bg-slate-950 border border-slate-850 rounded-xl flex items-start gap-2.5">
          <Layers className="w-4 h-4 text-sky-400 mt-0.5 shrink-0" />
          <div>
            <div className="font-mono text-[10px] text-slate-300">流场数值分析研究</div>
            <div className="text-[11px] text-slate-400 leading-relaxed">
              {params.wingAngle > 28 
                ? '警告: 攻角过大导致气流脱开，附面层急剧分离并在前翼后侧生成大尺度湍流涡旋，下压力瞬间倾泻，阻尼急剧增加125%。' 
                : params.profileFlexibility > 60 && params.windSpeed > 240
                ? '有益挠曲：翼片受高速气流物理下压，倾斜迎角自适应减小，成功卸掉75N的直道阻力。'
                : '层流畅顺：气动力结构形态稳定度极佳。层流界限清晰，空气紧贴底盘翼片，阻力极佳配平。'
              }
            </div>
          </div>
        </div>
      </div>

      {/* 3. Right Side: Commercial Conversion */}
      <div className="lg:col-span-3 bg-slate-900/40 border border-slate-850 rounded-2xl p-5 flex flex-col justify-between">
        <div>
          <h4 className="font-display font-medium text-lg text-white mb-2 flex items-center gap-2">
            <Layers className="w-5 h-5 text-blue-400" />
            流体材料商业转化地图
          </h4>
          <p className="text-xs text-slate-400 mb-4 leading-relaxed">
            将高速颠簸流场对毫米级微动形变的要求，转移应用到民用结构安全检测中：
          </p>

          <div className="space-y-3.5">
            {/* Wind turbine blade */}
            <div className="p-3 bg-slate-950/60 border border-slate-850 hover:border-blue-500/30 rounded-xl transition-all group">
              <div className="flex justify-between items-start mb-1">
                <span className="font-display font-medium text-xs text-white group-hover:text-blue-400 transition-colors">
                  大型风力发电叶片迎角优化
                </span>
                <span className="text-[9px] font-mono font-medium px-1.5 py-0.5 rounded bg-blue-950/80 text-blue-400 border border-blue-800/80">
                  TRL 8 (转化)
                </span>
              </div>
              <p className="text-[11px] text-slate-400 leading-normal">
                借用F1前翼毫米级受力弹性形变控制，风力发电机叶片可根据瞬时强阵风调整表面微波幅，增加发电吞吐率14%。
              </p>
              <div className="flex justify-between text-[10px] font-mono text-slate-500 mt-2">
                <span>估值空间: 万亿绿电</span>
                <span>核心材料: 碳纤拉挤/形变可编</span>
              </div>
            </div>

            {/* Bridge healthy twin */}
            <div className="p-3 bg-slate-950/60 border border-slate-850 hover:border-blue-500/30 rounded-xl transition-all group">
              <div className="flex justify-between items-start mb-1">
                <span className="font-display font-medium text-xs text-white group-hover:text-blue-400 transition-colors">
                  超高建筑幕墙空气动力通风
                </span>
                <span className="text-[9px] font-mono font-medium px-1.5 py-0.5 rounded bg-blue-950/80 text-blue-400 border border-blue-800/80">
                  TRL 9 (成熟)
                </span>
              </div>
              <p className="text-[11px] text-slate-400 leading-normal">
                高层幕墙在过隙强风下极易共振啸叫，F1窄车身绕流涡旋抑制逻辑，可用来定制幕墙抗震扰动切分结构。
              </p>
              <div className="flex justify-between text-[10px] font-mono text-slate-500 mt-2">
                <span>估计空间: 城市新基建</span>
                <span>核心材料: 风洞多孔铝合金复合板</span>
              </div>
            </div>

            {/* Custom high durability drones */}
            <div className="p-3 bg-slate-950/60 border border-slate-850 hover:border-blue-500/30 rounded-xl transition-all group">
              <div className="flex justify-between items-start mb-1">
                <span className="font-display font-medium text-xs text-white group-hover:text-blue-400 transition-colors">
                  测绘无人机高速轻巧骨架
                </span>
                <span className="text-[9px] font-mono font-medium px-1.5 py-0.5 rounded bg-emerald-950/80 text-emerald-400 border border-emerald-800/80">
                  TRL 9 (商用)
                </span>
              </div>
              <p className="text-[11px] text-slate-400 leading-normal">
                超细纤维刚性梁与表面疏水性减阻涂层的气动契合，使无人机在海面强风逆飞阻力减弱40%，巡航时长大幅翻倍。
              </p>
              <div className="flex justify-between text-[10px] font-mono text-slate-500 mt-2">
                <span>估值潜力: 高频刚需</span>
                <span>核心材料: 高分子碳纤维/微蜂窝</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-4 p-2 bg-slate-950/40 border border-slate-850/60 rounded-xl flex items-center gap-2">
          <AlertCircle className="w-4 h-4 text-blue-400 shrink-0" />
          <span className="text-[10px] text-slate-500">
            赛车级传感器加上数字孪生反馈体系，可实现对长跨度桥梁、高铁、飞机等核心形变的实时工业健康安全巡查。
          </span>
        </div>
      </div>
    </div>
  );
}
