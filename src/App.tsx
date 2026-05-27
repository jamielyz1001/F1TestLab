import React, { useState } from 'react';
import { F1ComponentKey } from './types';
import F1CarDigitalTwin from './components/F1CarDigitalTwin';
import SeatingCapsule from './components/SeatingCapsule';
import AeroWindTunnel from './components/AeroWindTunnel';
import SustainableFuelLab from './components/SustainableFuelLab';
import BiometricSensors from './components/BiometricSensors';
import RealWorldScenarioShowcase from './components/RealWorldScenarioShowcase';
import { ShieldCheck, UserCheck, Wind, Flame, Cpu, Settings, Activity, Award, Film } from 'lucide-react';

export default function App() {
  const [activeSection, setActiveSection] = useState<F1ComponentKey>('seat');
  const [activeTab, setActiveTab] = useState<'twin' | 'showcase'>('twin');

  // Custom carbon-fiber stress sandbox parameters (local Monocoque component)
  const [compositeLayerCount, setCompositeLayerCount] = useState(8); // carbon fiber plys
  const [simulateStressGpa, setSimulateStressGpa] = useState(1.5); // GPa stress

  // Material failure analysis calculations
  const materialData = {
    carbonFiber: {
      name: 'F1级超硬碳-凯夫拉混合材料 (CFRP/Kevlar)',
      allowableLimit: 4.8, // GPa
      weightReduction: 75, // % weight saved vs steel
      fatigueLimit: '极优 (>10^7周期)'
    },
    titanium: {
      name: '钛合金 (Grade 5 Ti-6Al-4V)',
      allowableLimit: 3.2,
      weightReduction: 45,
      fatigueLimit: '优良 (容易累计疲劳)'
    },
    aerospaceAlum: {
      name: '航空铝合金 (7075-T6 Al)',
      allowableLimit: 1.1,
      weightReduction: 60,
      fatigueLimit: '中等 (对微观裂纹敏感)'
    }
  };

  // Switch component views synced from hotspots
  const handleSelectSectionFromCar = (key: F1ComponentKey) => {
    setActiveSection(key);
    setActiveTab('twin'); // auto jump to twin workspace tab
    
    // Smooth scroll down to details segment so users don't get lost
    setTimeout(() => {
      const element = document.getElementById('materials-workspace-header');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 100);
  };

  return (
    <div className="min-h-screen bg-[#070b13] text-slate-100 flex flex-col font-sans relative">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(239,68,68,0.06),transparent_40%)] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(59,130,246,0.05),transparent_40%)] pointer-events-none" />

      {/* Primary Header Segment */}
      <header className="border-b border-slate-850 bg-slate-950/80 backdrop-blur-md sticky top-0 z-40 transition-all select-none">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            {/* Elegant brand launcher icon */}
            <div className="w-8 h-8 rounded-lg bg-red-600 flex items-center justify-center text-white font-mono font-bold text-sm tracking-tighter skew-x-12 shadow-[0_0_15px_rgba(220,38,38,0.4)]">
              F1
            </div>
            <div>
              <h1 className="font-display font-semibold text-sm sm:text-base tracking-tight text-white flex items-center gap-1.5 leading-none">
                F1材料技术商业转化地图
                <span className="hidden sm:inline px-1.5 py-0.5 rounded-full bg-red-950/60 text-[9px] text-red-400 font-mono border border-red-900/40">
                  DIGITAL TWIN V1.2
                </span>
              </h1>
              <p className="text-[10px] sm:text-xs text-slate-500 font-mono mt-0.5">
                Formula 1 Advanced Material Twin & Technology Transfer Explorer
              </p>
            </div>
          </div>

          {/* Quick diagnostic status lines */}
          <div className="flex items-center gap-4 text-xs font-mono">
            <div className="hidden md:flex items-center gap-1.5 text-slate-400">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>仿真系统: 正常运行 (LIVE)</span>
            </div>
            <div className="hidden lg:flex items-center gap-1.5 text-slate-400">
              <Activity className="w-3.5 h-3.5 text-red-500 animate-pulse" />
              <span>测绘频率: 250 Hz</span>
            </div>

            {/* Config controls */}
            <div className="h-4 w-[1px] bg-slate-800 hidden md:block" />
            <span className="text-[10px] text-slate-500 select-none">UTC 2026</span>
          </div>
        </div>
      </header>

      {/* Main Interactive Dashboard Viewport */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 space-y-8 relative">
        
        {/* SECTION 1: Top-down F1 Interactive Car Hotspot Hub */}
        <section id="f1-chassis-blueprint-hub">
          <F1CarDigitalTwin
            activeSection={activeSection}
            onSelectSection={handleSelectSectionFromCar}
          />
        </section>

        {/* SECTION 2: Workspaces Tabs Bar */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-slate-850 pb-4 gap-4" id="materials-workspace-header">
          <div>
            <span className="font-mono text-[10px] text-red-400 uppercase tracking-widest block font-medium">
              Simulation sandboxes / 物理复配仿真平台
            </span>
            <h2 className="font-display font-medium text-xl text-white mt-1">
              {activeTab === 'twin' 
                ? '原生组件物理仿真及商用落地' 
                : '前沿材料真实场景应用放映厅'}
            </h2>
          </div>

          <div className="flex gap-1.5 flex-wrap rounded-xl bg-slate-950 p-1 border border-slate-850/80 w-full sm:w-auto">
            <button
              id="tab-twin"
              onClick={() => setActiveTab('twin')}
              className={`flex-1 sm:flex-initial py-2 px-3.5 rounded-lg text-xs font-medium cursor-pointer transition-all flex items-center justify-center gap-1.5 ${
                activeTab === 'twin'
                  ? 'bg-red-600 text-white shadow-md font-semibold'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Activity className="w-3.5 h-3.5" />
              物理模拟与产业转化
            </button>
            
            <button
              id="tab-showcase"
              onClick={() => setActiveTab('showcase')}
              className={`flex-1 sm:flex-initial py-2 px-3.5 rounded-lg text-xs font-medium cursor-pointer transition-all flex items-center justify-center gap-1.5 relative ${
                activeTab === 'showcase'
                  ? 'bg-amber-600 text-white shadow-[0_0_12px_rgba(245,158,11,0.3)] font-semibold'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Film className="w-3.5 h-3.5 text-amber-500 animate-pulse" />
              真实场景放映厅
              <span className="absolute -top-1 -right-1 flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
              </span>
            </button>
          </div>
        </div>

        {activeTab === 'twin' ? (
          /* Sub-tabs workspace depending on active selected hotspot component */
          <div className="space-y-6">
            
            {/* Selection indicators on top of detail workspace */}
            <div className="flex flex-wrap gap-2 mb-4 bg-slate-950 p-1.5 rounded-xl border border-slate-850/60 max-w-full overflow-x-auto">
              {[
                { id: 'monocoque' as F1ComponentKey, label: '车身单体壳', icon: <ShieldCheck className="w-3.5 h-3.5" /> },
                { id: 'seat' as F1ComponentKey, label: '定制座椅舱', icon: <UserCheck className="w-3.5 h-3.5" /> },
                { id: 'aerodynamics' as F1ComponentKey, label: '主动前后翼', icon: <Wind className="w-3.5 h-3.5" /> },
                { id: 'fuel' as F1ComponentKey, label: '可持续副燃料', icon: <Flame className="w-3.5 h-3.5" /> },
                { id: 'biometric' as F1ComponentKey, label: '智能皮肤电子', icon: <Cpu className="w-3.5 h-3.5" /> },
              ].map((item) => (
                <button
                  id={`sub-tab-${item.id}`}
                  key={item.id}
                  onClick={() => setActiveSection(item.id)}
                  className={`py-1.5 px-3 rounded-lg text-xs font-display transition-all flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
                    activeSection === item.id
                      ? 'bg-slate-900 border border-slate-700/80 text-white font-medium shadow'
                      : 'text-slate-500 hover:text-slate-300'
                  }`}
                >
                  {item.icon}
                  {item.label}
                </button>
              ))}
            </div>

            {/* Active Render Window */}
            <div className="transition-all duration-300">
              
              {/* Active Section: 1. Monocoque Chassis Case (Inline custom physics sandbox) */}
              {activeSection === 'monocoque' && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  
                  {/* Stress configuration tests */}
                  <div className="lg:col-span-5 bg-slate-900/40 border border-slate-850 rounded-2xl p-5 flex flex-col justify-between">
                    <div>
                      <h4 className="font-display font-medium text-lg text-white mb-2 flex items-center gap-2">
                        <ShieldCheck className="w-5 h-5 text-red-500" />
                        碳树脂单体壳刚度应力测试
                      </h4>
                      <p className="text-xs text-slate-400 mb-4 leading-relaxed">
                        F1单体安全舱使用极高强度碳纤维编织预浸料。调整树脂基材层数与微格铺设角度，并加载瞬时吉帕级（GPa）重载。
                      </p>

                      <div className="space-y-4">
                        {/* Layer ply Slider */}
                        <div>
                          <div className="flex justify-between text-xs mb-1">
                            <span className="text-slate-400">单体复合壳编织铺层数</span>
                            <span className="font-mono text-red-400 font-bold">{compositeLayerCount} 层</span>
                          </div>
                          <input
                            type="range"
                            min="2"
                            max="16"
                            value={compositeLayerCount}
                            onChange={(e) => setCompositeLayerCount(Number(e.target.value))}
                            className="w-full h-1.5 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-red-500"
                          />
                          <div className="flex justify-between text-[9px] text-slate-500 mt-1">
                            <span>2层 (250g/平 - 骨骼级)</span>
                            <span>16层 (极限底盘单防弹抗压)</span>
                          </div>
                        </div>

                        {/* load GPa pressure slider */}
                        <div>
                          <div className="flex justify-between text-xs mb-1">
                            <span className="text-slate-400">瞬时加载抗碎应荷 (Collision Load)</span>
                            <span className="font-mono text-red-400 font-bold">{simulateStressGpa.toFixed(1)} GPa</span>
                          </div>
                          <input
                            type="range"
                            min="0.2"
                            max="5.5"
                            step="0.1"
                            value={simulateStressGpa}
                            onChange={(e) => setSimulateStressGpa(Number(e.target.value))}
                            className="w-full h-1.5 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-red-500"
                          />
                          <div className="flex justify-between text-[9px] text-slate-500 mt-1">
                            <span>0.2 GPa (低俗刮擦)</span>
                            <span>5.5 GPa (前壁防弹爆穿极点)</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Computed failure status */}
                    <div className="mt-4 pt-4 border-t border-slate-850 grid grid-cols-2 gap-2 text-xs font-mono">
                      <div className="p-2 bg-slate-950/40 rounded-lg border border-slate-850/60">
                        <div className="text-slate-500 text-[9px] uppercase">当前极限刚强度</div>
                        <div className="text-sm font-semibold text-white mt-1">
                          {(compositeLayerCount * 0.35).toFixed(2)} GPa
                        </div>
                      </div>
                      <div className="p-2 bg-slate-950/40 rounded-lg border border-slate-850/60">
                        <div className="text-slate-500 text-[9px] uppercase">结构溃缩形变几率</div>
                        <div className="text-sm font-semibold text-emerald-400 mt-1">
                          {Math.max(0, Math.min(100, Math.round((simulateStressGpa / (compositeLayerCount * 0.35)) * 100)))}%
                        </div>
                      </div>
                    </div>

                  </div>

                  {/* Stress comparison graphic panel */}
                  <div className="lg:col-span-4 bg-slate-900/40 border border-slate-850 rounded-2xl p-5 flex flex-col justify-between">
                    <div>
                      <h4 className="font-display font-medium text-lg text-white mb-2 flex items-center gap-2">
                        <Activity className="w-5 h-5 text-red-500 animate-pulse" />
                        高强物理抗磨抗压对比
                      </h4>
                      <p className="text-xs text-slate-400 mb-4 leading-relaxed">
                        在极端碰撞荷载下，各种关键工程高弹性防护刚壳的物理抗应变（GPa limit）对比（绿色代表安全，红光代表崩裂溃缩）：
                      </p>

                      <div className="space-y-3 font-mono text-xs">
                        {/* 1. Carbon fiber */}
                        {(() => {
                          const capValue = compositeLayerCount * 0.35;
                          const hasFailed = simulateStressGpa > capValue;
                          return (
                            <div className="p-2 bg-slate-950/60 rounded-lg border border-slate-850 space-y-1">
                              <div className="flex justify-between text-[11px]">
                                <span className={hasFailed ? 'text-red-400 font-bold' : 'text-emerald-400'}>
                                  {hasFailed ? '❌ [结构溃缩爆裂]' : '✓ [完美刚阻支撑]'}
                                </span>
                                <span className="text-slate-400">CFRP 碳编层 (抗压: {capValue.toFixed(2)}GPa)</span>
                              </div>
                              <div className="w-full bg-slate-900 h-1.5 rounded overflow-hidden">
                                <div
                                  className={`h-full transition-all duration-300 ${hasFailed ? 'bg-red-500' : 'bg-emerald-500'}`}
                                  style={{ width: `${Math.min(100, (simulateStressGpa / capValue) * 100)}%` }}
                                />
                              </div>
                            </div>
                          );
                        })()}

                        {/* 2. Titanium alloy */}
                        {(() => {
                          const limit = materialData.titanium.allowableLimit;
                          const hasFailed = simulateStressGpa > limit;
                          return (
                            <div className="p-2 bg-slate-950/60 rounded-lg border border-slate-850 space-y-1">
                              <div className="flex justify-between text-[11px]">
                                <span className={hasFailed ? 'text-red-400 font-bold' : 'text-slate-300'}>
                                  {hasFailed ? '❌ [金属剪切永久塑形]' : '✓ [弹性流变配平]'}
                                </span>
                                <span className="text-slate-400">钛合金骨架 (限抗: {limit}GPa)</span>
                              </div>
                              <div className="w-full bg-slate-900 h-1.5 rounded overflow-hidden">
                                <div
                                  className={`h-full transition-all duration-300 ${hasFailed ? 'bg-red-500' : 'bg-slate-400'}`}
                                  style={{ width: `${Math.min(100, (simulateStressGpa / limit) * 100)}%` }}
                                />
                              </div>
                            </div>
                          );
                        })()}

                        {/* 3. Aero Aluminum */}
                        {(() => {
                          const limit = materialData.aerospaceAlum.allowableLimit;
                          const hasFailed = simulateStressGpa > limit;
                          return (
                            <div className="p-2 bg-slate-950/60 rounded-lg border border-slate-850 space-y-1">
                              <div className="flex justify-between text-[11px]">
                                <span className={hasFailed ? 'text-red-400 font-bold' : 'text-slate-300'}>
                                  {hasFailed ? '❌ [基底拉扯脆性微折]' : '✓ [线性受应刚抗]'}
                                </span>
                                <span className="text-slate-400">航空级铝合金材 (限抗: {limit}GPa)</span>
                              </div>
                              <div className="w-full bg-slate-900 h-1.5 rounded overflow-hidden">
                                <div
                                  className={`h-full transition-all duration-300 ${hasFailed ? 'bg-red-500' : 'bg-slate-500'}`}
                                  style={{ width: `${Math.min(100, (simulateStressGpa / limit) * 100)}%` }}
                                />
                              </div>
                            </div>
                          );
                        })()}
                      </div>
                    </div>

                    <div className="mt-4 p-2 bg-slate-950/40 border border-slate-850/60 rounded-xl flex items-center gap-2">
                      <Settings className="w-4 h-4 text-red-400 animate-spin-slow" />
                      <span className="text-[10px] text-slate-500">
                        碳纤维在单向压阻荷载下可提供传统钢铁不可逾越的高延疲劳循环抗衰性。
                      </span>
                    </div>
                  </div>

                  {/* Monocoque commercial transfer directions */}
                  <div className="lg:col-span-3 bg-slate-900/40 border border-slate-850 rounded-2xl p-5 flex flex-col justify-between">
                    <div>
                      <h4 className="font-display font-medium text-lg text-white mb-2 flex items-center gap-2">
                        <Award className="w-5 h-5 text-red-500" />
                        碳纤维复合材料转化地图
                      </h4>
                      <p className="text-xs text-slate-400 mb-4 leading-relaxed">
                        F1极致的1.5mm超坚固底盘包裹体，正在为各大前沿材料行业注入商业源泉：
                      </p>

                      <div className="space-y-3.5">
                        {/* Case 1 */}
                        <div className="p-3 bg-slate-950/60 border border-slate-850 hover:border-red-500/30 rounded-xl transition-all group">
                          <div className="flex justify-between items-start mb-1">
                            <span className="font-display font-medium text-xs text-white group-hover:text-red-400 transition-colors">
                              Össur 智能医疗钛碳假肢
                            </span>
                            <span className="text-[9px] font-mono font-medium px-1.5 py-0.5 rounded bg-red-950/80 text-red-400 border border-red-800/80">
                              TRL 9 (产业级)
                            </span>
                          </div>
                          <p className="text-[11px] text-slate-400 leading-normal">
                            借用F1底盘超柔且抗高交变负荷性质，制造高强度关节储能弹片肢，让伤残人士高山滑雪乃至参加田径。
                          </p>
                        </div>

                        {/* Case 2 */}
                        <div className="p-3 bg-slate-950/60 border border-slate-850 hover:border-red-500/30 rounded-xl transition-all group">
                          <div className="flex justify-between items-start mb-1">
                            <span className="font-display font-medium text-xs text-white group-hover:text-red-400 transition-colors">
                              极致运动装备 (滑雪板/自行车)
                            </span>
                            <span className="text-[9px] font-mono font-medium px-1.5 py-0.5 rounded bg-red-950/80 text-red-400 border border-red-800/80">
                              TRL 9 (成熟量产)
                            </span>
                          </div>
                          <p className="text-[11px] text-slate-400 leading-normal">
                            一体式空心碳纤维成型网格。使一辆22速大环赛公路自行车车架净重压缩至680g以下，整体钢刚性反增。
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="mt-4 p-2 bg-slate-950/40 border border-slate-850/60 rounded-xl">
                      <span className="text-[10px] text-slate-500 block leading-tight">
                        多向轴向环氧层压，其技术垄断壁垒正在被高度国产精密挤压技术攻克。
                      </span>
                    </div>
                  </div>

                </div>
              )}

              {/* Active Section: 2. Customized biomorphic STF seat container */}
              {activeSection === 'seat' && <SeatingCapsule />}

              {/* Active Section: 3. Aero windtunnel wing adjust parameters */}
              {activeSection === 'aerodynamics' && <AeroWindTunnel />}

              {/* Active Section: 4. Eco zero-carbon sustainable bio oil lab */}
              {activeSection === 'fuel' && <SustainableFuelLab />}

              {/* Active Section: 5. Biometrics e-skin brain helmet sensors */}
              {activeSection === 'biometric' && <BiometricSensors />}

            </div>

          </div>
        ) : (
          <RealWorldScenarioShowcase />
        )}

      </main>

      {/* Persistent Elegant Carbon-Steel Control room footer */}
      <footer className="border-t border-slate-850 bg-slate-950/90 py-6 mt-12 text-xs text-slate-500 text-center font-mono select-none">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            <span>F1 材料及商业延伸网络数字网格中心 (Academic Scientific Sandbox)</span>
          </div>
          <div>
            <span>© 2026 F1 Formula-Material-Lab</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
