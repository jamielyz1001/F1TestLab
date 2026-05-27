import React, { useState, useEffect } from 'react';
import { Cpu, Zap, Heart, ShieldCheck, HelpCircle } from 'lucide-react';

export default function BiometricSensors() {
  const [activeSensor, setActiveSensor] = useState<'bci' | 'skin_patch' | 'textiles'>('skin_patch');
  const [muscleTension, setMuscleTension] = useState(42); // microvolts
  const [alphaRatio, setAlphaRatio] = useState(65); // EEG relaxation index
  const [sweatHydration, setSweatHydration] = useState(1.4); // mg/cm2/hr

  // Generate random fluctuations in biometric wave values
  useEffect(() => {
    const timer = setInterval(() => {
      setMuscleTension((prev) => Math.min(120, Math.max(10, prev + (Math.random() > 0.5 ? 4 : -4))));
      setAlphaRatio((prev) => Math.min(100, Math.max(20, prev + (Math.random() > 0.5 ? 2 : -2))));
      setSweatHydration((prev) => Number(Math.min(5.0, Math.max(0.2, prev + (Math.random() > 0.5 ? 0.08 : -0.08))).toFixed(2)));
    }, 1200);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* 1. Sensor Config Panel */}
      <div className="lg:col-span-5 bg-slate-900/40 border border-slate-850 rounded-2xl p-5 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between mb-3">
            <h4 className="font-display font-medium text-lg text-white flex items-center gap-2">
              <Cpu className="w-5 h-5 text-purple-400" />
              生物电子健康织物监测室
            </h4>
            <span className="px-1.5 py-0.5 rounded text-[9px] font-mono border bg-purple-950/80 text-purple-400 border-purple-800/80">
              皮肤电子学 (Skin Electronics)
            </span>
          </div>

          <p className="text-xs text-slate-400 mb-4 leading-relaxed">
            F1车手经受高达5G的重力负荷与50°C的高温热应极点。赛车内部密布200+传感节点的经验被平移至于车手贴身的微弱电极上，利用<strong>生物相容柔性导电水凝胶电极</strong>，实时提取生理遥测负荷。
          </p>

          {/* Selector of specific bio-materials */}
          <div className="space-y-2 mb-4">
            <button
              onClick={() => setActiveSensor('skin_patch')}
              className={`w-full text-left p-2.5 rounded-xl border transition-all flex items-center justify-between ${
                activeSensor === 'skin_patch'
                  ? 'bg-purple-950/30 border-purple-500 text-white shadow-[0_0_12px_rgba(168,85,247,0.15)]'
                  : 'bg-slate-950/40 border-slate-850 text-slate-400 hover:text-white'
              }`}
            >
              <div>
                <span className="font-display font-medium text-xs block">① 柔性皮肤贴片 (Skin Patch)</span>
                <span className="text-[10px] text-slate-500 block mt-0.5">无感知汗液电导/汗液流速/皮质醇温阻电阻</span>
              </div>
              <ShieldCheck className={`w-4 h-4 text-purple-400 ${activeSensor === 'skin_patch' ? 'opacity-100' : 'opacity-30'}`} />
            </button>

            <button
              onClick={() => setActiveSensor('textiles')}
              className={`w-full text-left p-2.5 rounded-xl border transition-all flex items-center justify-between ${
                activeSensor === 'textiles'
                  ? 'bg-purple-950/30 border-purple-500 text-white shadow-[0_0_12px_rgba(168,85,247,0.15)]'
                  : 'bg-slate-950/40 border-slate-850 text-slate-400 hover:text-white'
              }`}
            >
              <div>
                <span className="font-display font-medium text-xs block">② 智能肌肉电织物 (EMG Smart Textiles)</span>
                <span className="text-[10px] text-slate-500 block mt-0.5">织物内置液态金属回路，感知深层肌肉微疲劳</span>
              </div>
              <ShieldCheck className={`w-4 h-4 text-purple-400 ${activeSensor === 'textiles' ? 'opacity-100' : 'opacity-30'}`} />
            </button>

            <button
              onClick={() => setActiveSensor('bci')}
              className={`w-full text-left p-2.5 rounded-xl border transition-all flex items-center justify-between ${
                activeSensor === 'bci'
                  ? 'bg-purple-950/30 border-purple-500 text-white shadow-[0_0_12px_rgba(168,85,247,0.15)]'
                  : 'bg-slate-950/40 border-slate-850 text-slate-400 hover:text-white'
              }`}
            >
              <div>
                <span className="font-display font-medium text-xs block">③ BCI 脑机接口触点 (BCI Flexible Electrodes)</span>
                <span className="text-[10px] text-slate-500 block mt-0.5">头盔贴敷神经顺应高阻抗双面导电有机软晶片</span>
              </div>
              <ShieldCheck className={`w-4 h-4 text-purple-400 ${activeSensor === 'bci' ? 'opacity-100' : 'opacity-30'}`} />
            </button>
          </div>
        </div>

        {/* Live metric diagnostic parameters */}
        <div className="pt-4 border-t border-slate-850 grid grid-cols-2 gap-2 text-xs font-mono">
          <div className="p-2 bg-slate-950/40 rounded-lg border border-slate-850/60">
            <div className="text-slate-500 text-[9px] uppercase">电极相容电阻 Impedance</div>
            <div className="text-sm font-semibold text-slate-300 mt-1">
              {activeSensor === 'bci' ? '极高匹配 < 15kΩ' : '优良匹配 < 8kΩ'}
            </div>
          </div>
          <div className="p-2 bg-slate-950/40 rounded-lg border border-slate-850/60">
            <div className="text-slate-500 text-[9px] uppercase">生物安全等级 Biocompatibility</div>
            <div className="text-sm font-semibold text-purple-400 mt-1">
              MED-GRADE I (无致敏)
            </div>
          </div>
        </div>
      </div>

      {/* 2. Middle Visual Signal Waves representation */}
      <div className="lg:col-span-4 bg-slate-900/40 border border-slate-850 rounded-2xl p-5 flex flex-col justify-between">
        <div>
          <h4 className="font-display font-medium text-lg text-white mb-3 flex items-center gap-2">
            <Zap className="w-5 h-5 text-purple-400 animate-pulse" />
            微伏级生物电信号流
          </h4>

          {/* Quick numbers */}
          <div className="grid grid-cols-2 gap-2 mb-4">
            <div className="p-2.5 bg-slate-950/70 border border-slate-850 rounded-lg">
              <span className="text-[9px] text-slate-500 font-mono block">肌肉兴奋电压 (EMG)</span>
              <span className="text-base font-bold font-mono text-purple-400 block mt-0.5">
                {muscleTension} <span className="text-[10px] font-normal text-slate-500">μV</span>
              </span>
            </div>
            <div className="p-2.5 bg-slate-950/70 border border-slate-850 rounded-lg">
              <span className="text-[9px] text-slate-500 font-mono block">脑波专注系数 (EEG)</span>
              <span className="text-base font-bold font-mono text-white block mt-0.5">
                {alphaRatio}% <span className="text-[10px] font-normal text-slate-500">Alpha</span>
              </span>
            </div>
          </div>

          {/* Dynamic vector waveform grid representing EEG / ECG signals */}
          <div className="bg-black p-3 rounded-xl border border-slate-800 relative aspect-[9/5] w-full flex items-center justify-center overflow-hidden">
            <div className="absolute right-2 top-2 bg-purple-950/90 border border-purple-800 text-purple-400 font-mono text-[8px] px-1 py-0.5 rounded">
              BIO_OSCILLOSCOPE_ONLINE
            </div>

            {/* Glowing lines */}
            <svg viewBox="0 0 300 120" className="w-full h-full" fill="none">
              {/* Grid-lines in background */}
              <line x1="0" y1="20" x2="300" y2="20" stroke="rgba(168,85,247,0.06)" strokeWidth="1" strokeDasharray="2 2" />
              <line x1="0" y1="40" x2="300" y2="40" stroke="rgba(168,85,247,0.06)" strokeWidth="1" strokeDasharray="2 2" />
              <line x1="0" y1="60" x2="300" y2="60" stroke="rgba(168,85,247,0.06)" strokeWidth="1" strokeDasharray="2 2" />
              <line x1="0" y1="80" x2="300" y2="80" stroke="rgba(168,85,247,0.06)" strokeWidth="1" strokeDasharray="2 2" />
              <line x1="0" y1="100" x2="300" y2="100" stroke="rgba(168,85,247,0.06)" strokeWidth="1" strokeDasharray="2 2" />
              <line x1="60" y1="0" x2="60" y2="120" stroke="rgba(168,85,247,0.06)" strokeWidth="1" strokeDasharray="2 2" />
              <line x1="120" y1="0" x2="120" y2="120" stroke="rgba(168,85,247,0.06)" strokeWidth="1" strokeDasharray="2 2" />
              <line x1="180" y1="0" x2="180" y2="120" stroke="rgba(168,85,247,0.06)" strokeWidth="1" strokeDasharray="2 2" />
              <line x1="240" y1="0" x2="240" y2="120" stroke="rgba(168,85,247,0.06)" strokeWidth="1" strokeDasharray="2 2" />

              {/* Dynamic waveform based on selected sensor */}
              {activeSensor === 'skin_patch' && (
                <path
                  d={`M 0 60 Q 30 80 50 60 T 100 20 T 150 100 T 200 60 T 250 80 T 300 60`}
                  stroke="#a855f7"
                  strokeWidth="2.5"
                  className="transition-all duration-300 drop-shadow-[0_0_6px_rgba(168,85,247,0.5)]"
                />
              )}

              {activeSensor === 'textiles' && (
                <path
                  d={`M 0 60 L 25 ${60 + (muscleTension % 15)} L 50 ${60 - (muscleTension % 25)} L 75 60 L 100 ${60 + (muscleTension % 30)} L 125 ${60 - (muscleTension % 10)} L 150 63 L 175 ${60 + (muscleTension % 40)} L 200 ${60 - (muscleTension % 20)} L 225 60 L 250 ${60 + (muscleTension % 15)} L 275 60 L 300 60`}
                  stroke="#ec4899"
                  strokeWidth="2"
                  className="transition-all duration-300 drop-shadow-[0_0_6px_rgba(236,72,153,0.5)]"
                />
              )}

              {activeSensor === 'bci' && (
                <path
                  // EEG sine waves overlays
                  d={`M 0 50 L 15 52 L 30 45 L 45 61 L 60 48 L 75 50 L 90 75 L 105 32 L 120 40 L 135 78 L 150 85 L 165 42 L 180 30 L 195 91 L 210 50 L 225 43 L 240 68 L 255 45 L 270 52 L 285 41 L 300 50`}
                  stroke="#6366f1"
                  strokeWidth="1.8"
                  className="transition-all duration-300 drop-shadow-[0_0_6px_rgba(99,102,241,0.5)]"
                />
              )}
            </svg>
          </div>
        </div>

        {/* Real-time scientific telemetry state message */}
        <div className="mt-4 p-3 bg-slate-950 border border-slate-850 rounded-xl flex items-start gap-2.5">
          <HelpCircle className="w-4 h-4 text-purple-400 mt-0.5 shrink-0" />
          <div>
            <div className="font-mono text-[10px] text-slate-300">分子水凝胶阻抗自平衡</div>
            <div className="text-[11px] text-slate-400">
              {activeSensor === 'skin_patch'
                ? `瞬时汗液排出率: ${sweatHydration} mg/cm²/hr。水凝胶电极对盐度变化完全惰性。多模态皮肤电子贴成功过滤97.5%的瞬时碰撞静电杂波。`
                : activeSensor === 'textiles'
                ? `液态金属（镓铟合金）回路检测到车手颈项肌肉群张力电压: ${muscleTension}μV。微弱动作电检测显示：抗过载阀工作良好。`
                : `EEG脑电波特异性监测。前部极耳捕捉到车手极限攻弯状态由于强缺血缺氧导致的Beta/Alpha微幅转换，系统已提示座椅适度紧固。`
              }
            </div>
          </div>
        </div>
      </div>

      {/* 3. Right Side: Commercial extensions panel */}
      <div className="lg:col-span-3 bg-slate-900/40 border border-slate-850 rounded-2xl p-5 flex flex-col justify-between">
        <div>
          <h4 className="font-display font-medium text-lg text-white mb-2 flex items-center gap-2">
            <Zap className="w-5 h-5 text-purple-400 animate-pulse" />
            生物电子商业转化地图
          </h4>
          <p className="text-xs text-slate-400 mb-4 leading-relaxed">
            极高敏感度、极轻自重的皮肤贴片及生物电极能够重塑现代大健康：
          </p>

          <div className="space-y-3.5">
            {/* Skin electronics patch */}
            <div className="p-3 bg-slate-950/60 border border-slate-850 hover:border-purple-500/30 rounded-xl transition-all group">
              <div className="flex justify-between items-start mb-1">
                <span className="font-display font-medium text-xs text-white group-hover:text-purple-400 transition-colors">
                  “大健康”可贴式柔性血糖/皮质醇贴
                </span>
                <span className="text-[9px] font-mono font-medium px-1.5 py-0.5 rounded bg-purple-950/80 text-purple-400 border border-purple-800/80">
                  TRL 7 (临床示范)
                </span>
              </div>
              <p className="text-[11px] text-slate-400 leading-normal">
                用非侵入式“汗液间质提取结构”取代针头。贴在皮下通过体液渗透流速，实时同步糖酵及心理压力皮质醇指标。
              </p>
              <div className="flex justify-between text-[10px] font-mono text-slate-500 mt-2">
                <span>估估潜力: 百万中产刚需</span>
                <span>核心材料: 柔性高透水氢导胶</span>
              </div>
            </div>

            {/* Smart wearable clothing */}
            <div className="p-3 bg-slate-950/60 border border-slate-850 hover:border-purple-500/30 rounded-xl transition-all group">
              <div className="flex justify-between items-start mb-1">
                <span className="font-display font-medium text-xs text-white group-hover:text-purple-400 transition-colors">
                  老人长期防摔及呼吸床褥服饰
                </span>
                <span className="text-[9px] font-mono font-medium px-1.5 py-0.5 rounded bg-purple-950/80 text-purple-400 border border-purple-800/80">
                  TRL 9 (成熟商用)
                </span>
              </div>
              <p className="text-[11px] text-slate-400 leading-normal">
                融合非牛顿防撞织物与肌肉肌电电阻丝，当老人跌倒或呼吸心率骤降，衣服智能发出震动提示并自动发送急救求救。
              </p>
              <div className="flex justify-between text-[10px] font-mono text-slate-500 mt-2">
                <span>落地范围: 社区养老/康养</span>
                <span>核心材料: 银微纳导电纱</span>
              </div>
            </div>

            {/* BCI neurorobotics */}
            <div className="p-3 bg-slate-950/60 border border-slate-850 hover:border-purple-500/30 rounded-xl transition-all group">
              <div className="flex justify-between items-start mb-1">
                <span className="font-display font-medium text-xs text-white group-hover:text-purple-400 transition-colors">
                  BCI 无创假肢操控脑电电极
                </span>
                <span className="text-[9px] font-mono font-medium px-1.5 py-0.5 rounded bg-amber-950/80 text-amber-400 border border-amber-800/80">
                  TRL 4 (前沿探索)
                </span>
              </div>
              <p className="text-[11px] text-slate-400 leading-normal">
                借用无创多通道柔性微丝集束阵列，高精细剥离由于意念发散对脑区感应区放出的极微电压流波动，脑波操控义肢。
              </p>
              <div className="flex justify-between text-[10px] font-mono text-slate-500 mt-2">
                <span>前沿估值: 万亿新纪元</span>
                <span>核心材料: PEDOT聚合物高传柔丝</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-4 p-2 bg-slate-950/40 border border-slate-850/60 rounded-xl flex items-center gap-2">
          <Heart className="w-4 h-4 text-purple-400 shrink-0" />
          <span className="text-[10px] text-slate-500">
            柔性混合电极具有高抗噪声、高延展拉伸性，正推动人体医疗假肢和柔性机电操控走向最强无痛集成。
          </span>
        </div>
      </div>
    </div>
  );
}
