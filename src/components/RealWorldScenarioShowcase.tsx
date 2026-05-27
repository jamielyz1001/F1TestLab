import React, { useState, useEffect, useMemo, useRef } from 'react';
import { 
  Play, 
  Pause, 
  RotateCcw, 
  Volume2, 
  Tv, 
  Tv2, 
  Activity, 
  ActivitySquare, 
  ShieldCheck, 
  UserCheck, 
  Wind, 
  Flame, 
  Cpu, 
  TrendingUp, 
  Gauge, 
  Sliders, 
  Smartphone, 
  Film, 
  ExternalLink,
  Milestone
} from 'lucide-react';

interface Scenario {
  id: string;
  name: string;
  category: string;
  originTech: string;
  originIcon: React.ReactNode;
  trl: number;
  marketPotential: '极高' | '优越' | '蓝海新星';
  commercialApp: string;
  fundingStage: string;
  narrative: { progressRange: [number, number]; text: string }[];
  specs: { label: string; value: string; color?: string }[];
}

export default function RealWorldScenarioShowcase() {
  const [activeScenarioId, setActiveScenarioId] = useState<string>('prosthetic');
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [progress, setProgress] = useState<number>(12);
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(1);
  const [displayMode, setDisplayMode] = useState<'radar' | 'thermal' | 'telemetry'>('radar');
  const [volume, setVolume] = useState<number>(80);
  
  // Dynamic user intervention/perturbations ("动态操作" states)
  const [perturbationActive, setPerturbationActive] = useState<boolean>(false);
  const [perturbationValue, setPerturbationValue] = useState<number>(50); // level of turbulence, incline, or solar wind

  const scenarios: Scenario[] = useMemo(() => [
    {
      id: 'prosthetic',
      name: 'Össur 智能医疗钛碳假肢 (Sports Blade)',
      category: '医疗大健康 / 动力系统',
      originTech: 'F1车身碳纤维单体壳配方 (Monocoque CFRP)',
      originIcon: <ShieldCheck className="w-5 h-5 text-red-500" />,
      trl: 9,
      marketPotential: '极高',
      commercialApp: '高柔储能假肢两端碳复合弹片，完美支撑伤残运动员在坡道阻力下极限冲刺跑。',
      fundingStage: '全面上市并入列顶级赛事',
      specs: [
        { label: '双向碳纤维层数 (Ply count)', value: '14层 (CFRP/Kevlar)', color: 'text-slate-300' },
        { label: '平均拉伸强度 (Tensile Strength)', value: '4.85 GPa', color: 'text-emerald-400' },
        { label: '重力形变储存弹性率 (Energy yield)', value: '94.2%', color: 'text-sky-400' },
        { label: '假肢单件重量 (Net Weight)', value: '430g (压缩55%)', color: 'text-amber-400' }
      ],
      narrative: [
        { progressRange: [0, 25], text: '📺 [第1阶段]: 正在提取 Össur 智能刀锋假肢的 3D 物理激光点云，对比 F1 单体壳受拉限度。' },
        { progressRange: [25, 60], text: '📺 [第2阶段]: 选手在高难度坡道加速冲击下，假肢承受高达 5500 N 循环交变荷载，纤维无断裂形变。' },
        { progressRange: [60, 85], text: '📺 [第3阶段]: 通过 F1 底盘轻量高柔交变吸收理论，储能假肢将 94% 踏地下压力转储为瞬间爆发向前的动能！' },
        { progressRange: [85, 100], text: '📺 [第4阶段]: 总结：民用航空与高端假肢医疗的融合，成功让伤残人士以无阻刚韧弹片重塑奔跑步伐。' }
      ]
    },
    {
      id: 'ambulance',
      name: '直升机抗过载智能救护吊舱 (Medical Seat Dampener)',
      category: '野外救援 / 应急急救装备',
      originTech: 'F1智能剪切增稠液态非牛顿安全舱 (STF & TPU Mesh)',
      originIcon: <UserCheck className="w-5 h-5 text-emerald-500" />,
      trl: 8,
      marketPotential: '优越',
      commercialApp: '重症病患直升机转运救生吊舱，利用非牛顿流体遇震凝固机制自动维持床体水平无震，对抗风暴乱流。',
      fundingStage: '欧美直升机应急急救队试运行',
      specs: [
        { label: '切切流变反应时间 (Reaction time)', value: '1.2 ms (纳米微格感知)', color: 'text-sky-400' },
        { label: '剪切阻尼吸收率 (Shock absorption)', value: '92.4% (消除突发强抖)', color: 'text-emerald-400' },
        { label: '床体横滚纠偏度 (Roll correction)', value: '±15° 姿态主动流体对齐', color: 'text-amber-405' },
        { label: '高抗过载极限 (Max constant shock)', value: '7.5 G (脊椎完美承载)', color: 'text-red-400' }
      ],
      narrative: [
        { progressRange: [0, 25], text: '📺 [第1阶段]: 检测转运直升机突入热带气旋强气流，机体发生突发巨大幅度颠簸振颤。' },
        { progressRange: [25, 60], text: '📺 [第2阶段]: 传感器检测到瞬间过载峰值骤升至 2.45G。不加干涉，病人脊椎将面临严重二次伤害！' },
        { progressRange: [60, 85], text: '📺 [第3阶段]: 核心启动：底盘微腔内的 F1 级非牛顿流体温控晶格迅速剪切增稠，液态化为高度刚性蜂窝，阻锁颠簸传力！' },
        { progressRange: [85, 100], text: '📺 [第4阶段]: 危机解除：病舱始终保持极佳 0.12G 水平静感，成功争取极其宝贵的黄金抢救转运期。' }
      ]
    },
    {
      id: 'passenger_jet',
      name: 'C919宽体客机主动防颤振襟翼 (Aero Active Flap)',
      category: '大字号民用航空 / 碳纤超材',
      originTech: 'F1主动式气动偏航与千秒级压差侧翼 (Active Aero Wings)',
      originIcon: <Wind className="w-5 h-5 text-blue-500" />,
      trl: 7,
      marketPotential: '极高',
      commercialApp: '宽体商业客机快速巡航突突遇风切变时，机翼最末梢基于微幅动态形变，主动削减有害涡流与颤振颤动。',
      fundingStage: '民航局前沿多孔超级复合材料预审阶段',
      specs: [
        { label: '襟翼主动偏转速度 (Actuation delay)', value: '18 ms (微秒级反馈拉索)', color: 'text-purple-400' },
        { label: '有害颤振抑制比 (Flutter reduction)', value: '45.8% (气弹稳固大增)', color: 'text-emerald-400' },
        { label: '客舱内窗噪抑制 (Noise dampening)', value: '-22 dB (微翼流动顺滑)', color: 'text-sky-400' },
        { label: '二氧化碳巡航节油率 (Fuel saved)', value: '4.52% (翼身气流减阻)', color: 'text-amber-400' }
      ],
      narrative: [
        { progressRange: [0, 25], text: '📺 [第1阶段]: C919宽体商业喷气机以 0.82 马赫爬升，通过气动传感器阵列捕获两侧高频紊流气压。' },
        { progressRange: [25, 60], text: '📺 [第2阶段]: 遭遇强切变对流！机翼最外梢开始发生肉眼可见的高频物理弯曲和极限气压拉锯。' },
        { progressRange: [60, 85], text: '📺 [第3阶段]: 搭载的 F1 主动襟翼控制仪发出高频指令，多节气动形变作动筒瞬间微调 1.8° 主动抵消反向流。' },
        { progressRange: [85, 100], text: '📺 [第4阶段]: 稳流重构完毕：紊流带收缩，尾流顺滑偏斜。飞行阻力下降，整机安全性提升一个代次。' }
      ]
    },
    {
      id: 'evtol',
      name: 'eVTOL 独有微藻环保负碳动力堆 (Bio-fuel Algae Engine)',
      category: '低空都市通用航空 / 绿色低碳开发',
      originTech: '2026版F1新空纯环保合成生物油系统 (Zero-Carbon Sustainable Fuel)',
      originIcon: <Flame className="w-5 h-5 text-orange-500" />,
      trl: 8,
      marketPotential: '蓝海新星',
      commercialApp: '都市屋顶垂直通勤客机（eVTOL）使用合成生物燃料提供混动长效续航，在极高扭矩下提供无碳绿色飞行支撑。',
      fundingStage: '城市空中走廊试验牌照预备认证',
      specs: [
        { label: '燃料烷值 (Octane Level)', value: '102.5 RON (极高性能级)', color: 'text-sky-400' },
        { label: '生命周期CO2减排 (Carbon Reduction)', value: '100.0% (纯生物碳源截获)', color: 'text-emerald-400' },
        { label: '单位质量能量密度 (Energy Density)', value: '46.1 MJ/kg (比锂电池高31倍)', color: 'text-amber-400' },
        { label: '极高温爆破压力限界 (Combustion limit)', value: '19.5 MPa (超大马力)', color: 'text-red-400' }
      ],
      narrative: [
        { progressRange: [0, 25], text: '📺 [第1阶段]: 位于东京新宿高楼的飞行汽车 eVTOL 充电完毕，正准备注入 F1 级纯净微藻提取环化碳氢燃料。' },
        { progressRange: [25, 60], text: '📺 [第2阶段]: 六旋翼生物能大动力混和堆爆燃，扭矩达到极限，多点温度迅速上升至 1150℃。' },
        { progressRange: [60, 85], text: '📺 [第3阶段]: 在低空巡航冲刺时，相较于纯电池动力，燃料堆提供更轻的结构质量及整整 350km 的续航冗余。' },
        { progressRange: [85, 100], text: '📺 [第4阶段]: 机体绿色升空。燃料在大气循环中形成闭环，实现零有害废气排放与百分之百的可持续性。' }
      ]
    },
    {
      id: 'space_suit',
      name: '深空舱外极限冷高灵感智能宇航服 (Asteroid Biosensor Suit)',
      category: '太空探索设备 / 穿戴物联',
      originTech: 'F1车手智能微电极汗液分析防电干扰皮肤电子 (Biometric E-skin)',
      originIcon: <Cpu className="w-5 h-5 text-purple-500" />,
      trl: 6,
      marketPotential: '蓝海新星',
      commercialApp: '小行星或极阴寒月表舱外作业航天服，基于超柔高频碳基电子贴合监测宇航员多变脑电、肢体循环与瞬间寒流。',
      fundingStage: '国家级深空生命支持研究所联合开发中',
      specs: [
        { label: '微弱生理电极抗干扰 (Shield impedance)', value: '120 dB (抵抗高粒子脉冲干扰)', color: 'text-purple-400' },
        { label: '生理参数连续监控指标 (Biosensor count)', value: '42点 皮肤高韧传感器阵列', color: 'text-sky-400' },
        { label: '微孔排汗透气系数 (Breathing rate)', value: '1850 g/m²/24h', color: 'text-pink-400' },
        { label: '生命线实时对齐波频 (L-Link Frequency)', value: '8.40 GHz (深空极高传导保障)', color: 'text-emerald-400' }
      ],
      narrative: [
        { progressRange: [0, 25], text: '📺 [第1阶段]: 太空舱外高能物理实验室信号建立，航天员踏入阴影极寒（零下 120℃）太空边界。' },
        { progressRange: [25, 60], text: '📺 [第2阶段]: 由于温差瞬降且遭遇电磁重噪声，传统电极失联。F1 柔性屏蔽电肤电极稳定记录微弱心阻抗图。' },
        { progressRange: [60, 85], text: '📺 [第3阶段]: 监测到指端毛细血管血液活性发生 12% 的急剧回缩，宇航服迅速释放相变多晶发热涂层，维持体征。' },
        { progressRange: [85, 100], text: '📺 [第4阶段]: 生征重回黄金区间。数字孪生网络完整向地表传输极其高频无损的脑心电及排汗生化微流样本。' }
      ]
    }
  ], []);

  const activeScenario = useMemo(() => {
    return scenarios.find(s => s.id === activeScenarioId) || scenarios[0];
  }, [scenarios, activeScenarioId]);

  // Synchronized narrator captions showing matching video subtitles in Chinese
  const currentNarrativeText = useMemo(() => {
    const matched = activeScenario.narrative.find(
      n => progress >= n.progressRange[0] && progress <= n.progressRange[1]
    );
    return matched ? matched.text : '正在重连高维物理空间，解调实时场景应用信息流...';
  }, [activeScenario, progress]);

  // Simulated live logs matching each scenario
  const currentLogs = useMemo(() => {
    const isPerturbed = perturbationActive;
    switch (activeScenarioId) {
      case 'prosthetic':
        return [
          `[OK] 坡度设置已纠偏, 当前倾斜: ${isPerturbed ? (perturbationValue * 0.25).toFixed(1) : '3.5'}%`,
          `[LOG] 步频: 184 cpm/min | 假肢压缩负荷: ${isPerturbed ? (3200 + perturbationValue * 28).toFixed(0) : '3600'} N`,
          `[STRESS] 层压应力响应: ${isPerturbed ? (2.8 + perturbationValue * 0.025).toFixed(2) : '3.12'} GPa / (极度安全)`,
          `[ENERGY] 阻尼储能系数: 94.2% | 微晶刚性衰减 = 趋零`
        ];
      case 'ambulance':
        return [
          `[OK] 热气气流紊乱率: ${isPerturbed ? (perturbationValue * 1.5).toFixed(1) : '25'} Hz`,
          `[CRITICAL] 外部机身急坠抖动过载: ${isPerturbed ? (1.1 + perturbationValue * 0.035).toFixed(2) : '1.45'} G`,
          `[ACTIVE] 非牛顿阻尼液切黏粘度: +${isPerturbed ? (280 + perturbationValue * 8) : '420'}% 紧急硬化`,
          `[SAFE] 内部转运床体感知振幅: 0.12 G (病人脊髓全护姿态对齐)`
        ];
      case 'passenger_jet':
        return [
          `[OK] 巡航迎角控制角: 4.80 | 空气速能率: 875 km/h`,
          `[WARN] 切变风紊流指数: ${isPerturbed ? (perturbationValue + 15).toFixed(0) : '40'}% (诱发高频低空颤振)`,
          `[ACTIVE] 主动后缘襟摆微调整度: -${isPerturbed ? (0.5 + perturbationValue * 0.03).toFixed(2) : '1.1'} 度`,
          `[OK] 机尖涡流紊动抑制 = 已抑制 45.8% | 节燃阀门处于高效区`
        ];
      case 'evtol':
        return [
          `[OK] 纯可持续微藻复合油流充注入量: 100%`,
          `[LOG] 六旋翼爆抗扭输出: ${isPerturbed ? (820 + perturbationValue * 9.8).toFixed(1) : '1120'} Nm`,
          `[LOG] 排温: ${isPerturbed ? (950 + perturbationValue * 4.2).toFixed(0) : '1080'} ℃ | 燃烧爆压: 19.5 MPa`,
          `[GREEN] CO2排减百分比: 100.0% (非碳合合成燃料微捕集)`
        ];
      case 'space_suit':
        return [
          `[OK] 宇航员汗液生化分析: 正常 | 脑电高频谱谱噪比: 0.85`,
          `[WARN] 外部星壳舱表温跌阈值: ${isPerturbed ? (-150 + perturbationValue * 0.5).toFixed(1) : '-120.0'} ℃`,
          `[ACTIVE] 宇航服高晶碳电极发热覆盖率: ${isPerturbed ? (25 + perturbationValue * 0.7).toFixed(0) : '45'}%`,
          `[SAFE] capillary 血液流通系数: 1.0 (体感体温 36.8℃ 完全保护)`
        ];
      default:
        return [];
    }
  }, [activeScenarioId, perturbationActive, perturbationValue]);

  // Handle automatic progress playback representing "video streaming timeline"
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isPlaying) {
      timer = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            return 0; // seamless documentary movie loop
          }
          return prev + 1 * playbackSpeed;
        });
      }, 300);
    }
    return () => clearInterval(timer);
  }, [isPlaying, playbackSpeed]);

  return (
    <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 space-y-6" id="real-world-scenarios-cinema-hub">
      
      {/* 1. Header with custom tagline */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between border-b border-slate-800 pb-4 gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1 px-2 rounded bg-red-950/80 text-red-400 font-mono text-[10px] uppercase font-bold border border-red-900/40">
              TRL 民用产业转化特映
            </span>
            <span className="text-[10px] text-slate-500 font-mono">
              F1 Commercial Scenario Simulator Room
            </span>
          </div>
          <h3 className="font-display font-medium text-lg text-white mt-1 flex items-center gap-2">
            <Film className="w-5 h-5 text-red-500" />
            前沿 F1 材料真实商业场景「逐格仿真短片」
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            除底盘结构图谱外，点击下方真实应用，以物理逻辑交互及动态干预流的形式展现 F1 熔高材料对大健康、基建、航空带来的革命性剧变。
          </p>
        </div>

        {/* Video simulation display qualities selector */}
        <div className="flex items-center bg-slate-950/80 border border-slate-850 p-1 rounded-lg text-[10px] font-mono shrink-0">
          <span className="px-2 text-slate-500 select-none">成像格式:</span>
          {(['radar', 'thermal', 'telemetry'] as const).map((mode) => (
            <button
              id={`btn-mode-${mode}`}
              key={mode}
              onClick={() => setDisplayMode(mode)}
              className={`py-1 px-2.5 rounded transition-all cursor-pointer ${
                displayMode === mode
                  ? 'bg-red-900/40 border border-red-500 text-white font-bold'
                  : 'text-slate-500 hover:text-slate-300'
              }`}
            >
              {mode === 'radar' ? '雷达测绘' : mode === 'thermal' ? '红外热成像' : '诊断数据流'}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* LEFTSIDE: Quick Scenario Menu */}
        <div className="lg:col-span-3 flex flex-row lg:flex-col gap-2 overflow-x-auto lg:overflow-x-visible pb-2 lg:pb-0">
          {scenarios.map((scen) => {
            const isSelected = activeScenarioId === scen.id;
            return (
              <button
                id={`btn-scen-select-${scen.id}`}
                key={scen.id}
                onClick={() => {
                  setActiveScenarioId(scen.id);
                  setProgress(10); // reset progress on selection
                  setPerturbationActive(false); // reset active perturbation
                }}
                className={`w-full text-left p-3 rounded-xl border transition-all shrink-0 sm:shrink lg:shrink-0 flex items-start gap-3 cursor-pointer ${
                  isSelected
                    ? 'bg-slate-950 border-red-600 shadow-[0_0_15px_rgba(239,68,68,0.1)]'
                    : 'bg-slate-950/40 border-slate-850 hover:bg-slate-900/60'
                }`}
              >
                <div className={`p-1.5 rounded-lg mt-0.5 shrink-0 ${
                  isSelected ? 'bg-red-950 text-red-400' : 'bg-slate-900 text-slate-500'
                }`}>
                  {scen.originIcon}
                </div>
                <div className="min-w-0">
                  <div className={`font-display text-xs font-bold leading-tight truncate ${
                    isSelected ? 'text-white' : 'text-slate-300'
                  }`}>
                    {scen.name.split(' (')[0]}
                  </div>
                  <div className="text-[10px] text-slate-500 mt-1 flex items-center gap-1.5 font-mono">
                    <span className="px-1.5 py-0.2 rounded bg-slate-900 text-slate-400 border border-slate-800 text-[8px]">
                      TRL {scen.trl}
                    </span>
                    <span className="truncate">{scen.category.split(' / ')[0]}</span>
                  </div>
                </div>
              </button>
            );
          })}

          {/* Quick industry guide indicator */}
          <div className="hidden lg:block p-3.5 bg-slate-950/30 border border-slate-850 rounded-xl space-y-2 mt-2">
            <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block">前沿技术转移 TRL 常识</span>
            <p className="text-[10px] text-slate-400 leading-normal">
              <strong>TRL (技术成熟度) 9 级</strong>代表已在大规模实体工业、医疗健康中实现完美的批量生产和安全性认证；
              <strong>TRL 5-7 级</strong>正跨越死亡之谷进入高机密验证试点。
            </p>
          </div>
        </div>

        {/* CENTER: Simulated 4K Cinematic Curved Screen ("短片展现形式" Core visual animation) */}
        <div className="lg:col-span-6 bg-black border border-slate-850 rounded-2xl flex flex-col justify-between overflow-hidden relative min-h-[360px] shadow-2xl">
          
          {/* Futuristic Video Overlays (Scanline, camera boundary grids, live clock) */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/25 to-transparent pointer-events-none z-10" />
          <div className="absolute inset-0 bg-scanlines opacity-[0.14] pointer-events-none z-20" />
          
          <div className="absolute top-3 left-4 z-20 flex items-center gap-2 select-none">
            <span className="flex h-1.5 w-1.5 rounded-full bg-red-500 animate-ping" />
            <span className="text-[9px] font-mono text-red-500 font-bold tracking-widest uppercase">
              LIVE SIM CAM_0{scenarios.findIndex(s => s.id === activeScenarioId) + 1}
            </span>
            <span className="text-[8px] font-mono text-slate-400">
              {displayMode === 'radar' ? '[雷达偏向对齐]' : displayMode === 'thermal' ? '[远红外温度敏感]' : '[遥测总线就绪]'}
            </span>
          </div>

          <div className="absolute top-3 right-4 z-20 text-[9.5px] font-mono text-slate-400 flex items-center gap-2 select-none">
            <span className="px-1.5 py-0.3 rounded bg-red-950/40 text-red-400 border border-red-900/40 text-[8px] uppercase font-bold">
              4K HEVC
            </span>
            <span>2026-05-27 13:58:33 UTC</span>
          </div>

          {/* The main simulation viewport */}
          <div className="flex-1 flex items-center justify-center p-6 relative select-none">
            
            {/* Display according to selected display modes (Thermal / Radar theme) */}
            <div className={`absolute inset-0 transition-all ${
              displayMode === 'thermal' 
                ? 'bg-[radial-gradient(circle_at_center,rgba(234,88,12,0.18),transparent_70%)]' 
                : 'bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.08),transparent_70%)]'
            }`} />

            {/* MAIN DYNAMIC SCENARIO RENDER LOGIC */}
            <div className="w-full max-w-[420px] aspect-video flex items-center justify-center relative z-10">
              
              {/* Scenario 1: Prosthetic runner (钛碳假肢冲刺跑动力) */}
              {activeScenarioId === 'prosthetic' && (
                <svg viewBox="0 0 320 180" className="w-full h-full" fill="none">
                  <defs>
                    <linearGradient id="prostheticG" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor={displayMode === 'thermal' ? '#f97316' : '#ef4444'} />
                      <stop offset="100%" stopColor="#2563eb" stopOpacity="0.1" />
                    </linearGradient>
                  </defs>

                  {/* Grid layout */}
                  <path d="M 20 150 L 300 150" stroke="#1e293b" strokeWidth="1" />
                  <line x1="160" y1="20" x2="160" y2="150" stroke="#1e293b" strokeWidth="0.8" strokeDasharray="3 3" />
                  
                  {/* Procedurally step-by-step runner silhouette with elastic carbon blades */}
                  {(() => {
                    // Runner leg flexing in sine loop relative to progress tick
                    const theta = (progress / 100) * Math.PI * 4; // leg movement frequency
                    const isSlope = perturbationActive;
                    const flexIntensity = isSlope ? (perturbationValue / 100) * 16 + 8 : 10;
                    
                    const footY = 150 - Math.max(0, Math.sin(theta) * 32);
                    const hipX = 160 + Math.sin(theta - 1) * 16;
                    const kneeY = 90 + Math.cos(theta) * 15;
                    const kneeX = 145 + Math.sin(theta + 0.5) * 22;

                    // Blade curve morphing with ground collision Gforce
                    const bladeStretch = Math.max(0, -Math.sin(theta) * flexIntensity);
                    
                    return (
                      <g>
                        {/* Kinetic vector trace */}
                        {isPlaying && (
                          <path
                            d={`M ${hipX - 35} 70 Q 110 90 ${kneeX} ${kneeY}`}
                            stroke="#3b82f6"
                            strokeWidth="1.2"
                            strokeDasharray="2 2"
                            opacity="0.5"
                          />
                        )}

                        {/* Torso & Hip */}
                        <circle cx={hipX - 18} cy="50" r="8" fill={displayMode === 'thermal' ? '#ea580c' : '#ffffff'} />
                        <line x1={hipX - 18} y1="58" x2={hipX - 10} y2="85" stroke={displayMode === 'thermal' ? '#e11d48' : '#cbd5e1'} strokeWidth="5.5" strokeLinecap="round" />
                        
                        {/* Upper thigh */}
                        <line x1={hipX - 10} y1="85" x2={kneeX} y2={kneeY} stroke={displayMode === 'thermal' ? '#fb923c' : '#38bdf8'} strokeWidth="4.5" strokeLinecap="round" />
                        
                        {/* THE 3D PROSTHETIC CARBON BLADE CURVE (F1 composites) */}
                        <path
                          d={`M ${kneeX} ${kneeY} Q ${kneeX - 12 - bladeStretch} ${footY - 14} ${hipX + Math.cos(theta) * 12} ${footY}`}
                          stroke={displayMode === 'thermal' ? '#f97316' : '#22c55e'}
                          strokeWidth="3"
                          fill="none"
                          strokeLinecap="round"
                          className="drop-shadow-[0_0_6px_rgba(34,197,94,0.3)]"
                        />
                        
                        {/* Target Strain warning hotpoint under slope */}
                        {isSlope && bladeStretch > 10 && (
                          <circle cx={kneeX - 8 - bladeStretch} cy={footY - 18} r="8" fill="#ef4444" opacity="0.3" className="animate-ping" />
                        )}

                        {/* Force distribution overlay */}
                        <text x="35" y="40" className="fill-slate-500 font-mono text-[8px]">下反作用拉荷: {(4500 + bladeStretch * 380).toFixed(0)} N</text>
                        <text x="35" y="52" className="fill-emerald-400 font-mono text-[8px]">复合储能恢复: {isSlope ? '96.8%' : '94.2%'}</text>
                      </g>
                    );
                  })()}

                  {/* Aesthetic visual scales */}
                  <text x="220" y="30" className="fill-slate-500 font-mono text-[8px]">跑进坡度: {perturbationActive ? (perturbationValue * 0.15).toFixed(1) : '3.5'}°</text>
                  <text x="220" y="42" className="fill-slate-500 font-mono text-[8px]">能量锁锁损: &lt; 0.05%</text>
                </svg>
              )}

              {/* Scenario 2: Emergency air cabin damper (救护舱防震) */}
              {activeScenarioId === 'ambulance' && (
                <svg viewBox="0 0 320 180" className="w-full h-full" fill="none">
                  {/* Helicopter fuselage shaking in turbulence, but the patient bed stays completely stable! */}
                  {(() => {
                    const isSevere = perturbationActive;
                    const shakeTheta = (progress / 100) * Math.PI * 18; // rapid vibration frequency
                    const shakeAmp = isSevere ? (perturbationValue / 100) * 12 + 2 : 3;
                    const fuselageY = Math.sin(shakeTheta) * shakeAmp;
                    const fuselageRoll = Math.cos(shakeTheta * 0.4) * (isSevere ? (perturbationValue * 0.12) : 2);
                    
                    return (
                      <g>
                        {/* 1. OUTSIDE SHAKING CABIN ENVELOPE (直升机舱) */}
                        <g transform={`translate(0, ${fuselageY}) rotate(${fuselageRoll}, 160, 90)`} opacity="0.6">
                          <rect x="30" y="30" width="260" height="120" rx="8" stroke="#475569" strokeWidth="1.5" strokeDasharray="5 3" />
                          <line x1="30" y1="50" x2="290" y2="50" stroke="#334155" strokeWidth="1" />
                          <text x="38" y="44" className="fill-red-500 font-mono text-[8px] tracking-widest">🚁 CABIN BODY EXTREME SHAKE (外舱抖动中)</text>
                          {isSevere && (
                            <path d="M 40 120 L 52 108 L 64 125 L 75 110" stroke="#ef4444" strokeWidth="1" />
                          )}
                        </g>

                        {/* 2. THE STABILIZED PATIENT BED IN THE CENTER (通过F1座椅阻尼防过载) */}
                        {/* Bed floats completely stable with only micro-lag compensating */}
                        <g transform="translate(0, 0)">
                          {/* Damping piston connections (液态增稠吸能活塞) */}
                          <line x1="80" y1={90 + fuselageY} x2="80" y2="100" stroke="#f59e0b" strokeWidth="3" />
                          <line x1="240" y1={90 + fuselageY} x2="240" y2="100" stroke="#f59e0b" strokeWidth="3" />
                          <circle cx="80" cy={90 + fuselageY} r="5" fill="#ef4444" opacity={isSevere ? '0.7' : '0.2'} className={isSevere ? 'animate-ping' : ''} />
                          <circle cx="240" cy={90 + fuselageY} r="5" fill="#ef4444" opacity={isSevere ? '0.7' : '0.2'} className={isSevere ? 'animate-ping' : ''} />

                          {/* Flat insulated mattress */}
                          <rect x="70" y="94" width="180" height="12" rx="3" fill="#1e293b" stroke="#10b981" strokeWidth="1.5" />
                          {/* Sleeping human silhouette to represent patient */}
                          <path d="M 90 100 C 105 100 115 95 125 99 L 210 99 L 235 101" stroke="#38bdf8" strokeWidth="3" strokeLinecap="round" />
                          <circle cx="100" cy="99" r="4.5" fill="#e2e8f0" />
                          
                          <text x="110" y="118" className="fill-emerald-400 font-mono text-[9px] font-bold">✓ F1 增稠液态吸能支撑: 病骸仅体感 0.11 G</text>
                        </g>

                        {/* High-tech telemetry overlays */}
                        <text x="35" y="165" className="fill-slate-500 font-mono text-[8px]">机舱过载: {(1.05 + shakeAmp * 0.11).toFixed(2)} G (红线过载)</text>
                        <text x="180" y="165" className="fill-slate-500 font-mono text-[8px]">吸阻粘黏常数: {isSevere ? (1200 + perturbationValue * 15).toFixed(0) : '1500'} mPa·s</text>
                      </g>
                    );
                  })()}
                </svg>
              )}

              {/* Scenario 3: Passenger jet active wings (民用机翼主动减阻) */}
              {activeScenarioId === 'passenger_jet' && (
                <svg viewBox="0 0 320 180" className="w-full h-full" fill="none">
                  {/* Airplane wing with active trailing flap countering atmospheric sheer */}
                  {(() => {
                    const isShear = perturbationActive;
                    const waveOffset = (progress * 0.15) % (Math.PI * 4);
                    const windStrength = isShear ? (perturbationValue * 0.16) + 10 : 15;
                    const flapFlex = Math.sin((progress / 100) * Math.PI * 4) * (isShear ? 8 : 2.5);

                    return (
                      <g>
                        {/* AIRFLOW STREAMLINES (气流线) */}
                        <g stroke={isShear ? '#fb923c' : '#38bdf8'} strokeWidth="1" opacity="0.4">
                          <path d={`M 20 50 Q 140 ${45 + Math.sin(waveOffset) * 10} 300 ${50 + Math.sin(waveOffset) * 5}`} />
                          <path d={`M 20 70 Q 130 ${65 + Math.cos(waveOffset) * 12} 300 75`} />
                          <path d={`M 20 90 Q 150 ${85 + Math.sin(waveOffset + 1) * 14} 300 100`} />
                        </g>

                        {/* THE JET WING SECTION PROFILE AND ACTIVE FLAP (C919大型客翼断面) */}
                        {/* Wing body */}
                        <path d="M 60 78 C 90 40 160 55 210 82 L 230 86 L 205 92 L 100 90 Z" fill="#1e293b" stroke="#64748b" strokeWidth="1.5" />
                        
                        {/* ACTIVE FLAP trailing edge (F1主动式机翼结构) */}
                        <g transform={`translate(225, 85) rotate(${3 + flapFlex}, 0, 0)`}>
                          {/* Active aileron hinge */}
                          <line x1="0" y1="0" x2="35" y2="10" stroke="#ef4444" strokeWidth="3" strokeLinecap="round" className="drop-shadow-[0_0_5px_rgba(239,68,68,0.4)]" />
                          <circle cx="0" cy="0" r="2.5" fill="#ffffff" />
                          <text x="5" y="-6" className="fill-amber-400 font-mono text-[7px]">作作摆角: {flapFlex.toFixed(1)}°</text>
                        </g>

                        {/* Vortex whirlpool lines fading under active damping */}
                        {!isShear ? (
                          <g stroke="#10b981" strokeWidth="0.8" opacity="0.5">
                            <path d="M 265 92 Q 280 82 272 75 T 285 70" />
                            <text x="210" y="135" className="fill-emerald-400 font-mono text-[8.5px]">✓ 有害吸阻涡流消除中 (Anti-Vortex OK)</text>
                          </g>
                        ) : (
                          <g stroke="#ef4444" strokeWidth="1.5" opacity="0.8" className="animate-pulse">
                            <path d="M 265 92 Q 295 120 280 70 T 310 85" />
                            <circle cx="280" cy="100" r="10" fill="none" stroke="#ef4444" strokeWidth="1" strokeDasharray="2 2" />
                            <text x="180" y="145" className="fill-red-400 font-mono text-[8.5px] font-bold">⚠ 气动切变强颤共振! 襟摆处于最大行程</text>
                          </g>
                        )}

                        <text x="35" y="165" className="fill-slate-500 font-mono text-[8px]">紊流冲击频: {windStrength.toFixed(0)} Hz</text>
                        <text x="180" y="165" className="fill-slate-500 font-mono text-[8px]">复合航航疲劳衰减度 -45%</text>
                      </g>
                    );
                  })()}
                </svg>
              )}

              {/* Scenario 4: eVTOL negative carbon algal engine (eVTOL生物混合燃料升空) */}
              {activeScenarioId === 'evtol' && (
                <svg viewBox="0 0 320 180" className="w-full h-full" fill="none">
                  <defs>
                    <radialGradient id="bioGglow" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#10b981" stopOpacity="0.4" />
                      <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
                    </radialGradient>
                  </defs>

                  {/* Sky background lines representing vertical lift */}
                  <g stroke="#334155" strokeWidth="0.8" strokeDasharray="10 15">
                    <line x1="60" y1="20" x2="60" y2="160" />
                    <line x1="260" y1="20" x2="260" y2="160" />
                  </g>

                  {/* eVTOL fuselage silhouette */}
                  <g transform="translate(10, 10)">
                    {/* Fuselage wings */}
                    <path d="M 80 80 Q 150 72 220 80 L 150 90 Z" fill="#1e293b" stroke="#475569" strokeWidth="1.5" />
                    {/* Cabin cockpit */}
                    <path d="M 120 85 Q 150 50 180 85 Z" fill="#090d16" stroke="#10b981" strokeWidth="1.2" />
                    
                    {/* Rotors with bio sustainable combustion combustion dots (F1 synthetic fuel) */}
                    {(() => {
                      const speedFact = activeScenario.trl;
                      const rotationalSpeed = (progress * (perturbationActive ? 22 : 12)) % 360;
                      return (
                        <g>
                          {/* Rotor Left */}
                          <g transform={`translate(80, 80) rotate(${rotationalSpeed}, 0, 0)`}>
                            <ellipse cx="0" cy="0" rx="25" ry="2" fill="#e2e8f0" opacity="0.6" />
                            <circle cx="0" cy="0" r="4.5" fill="#d97706" />
                          </g>
                          {/* Rotor Right */}
                          <g transform={`translate(220, 80) rotate(${-rotationalSpeed}, 0, 0)`}>
                            <ellipse cx="0" cy="0" rx="25" ry="2" fill="#e2e8f0" opacity="0.6" />
                            <circle cx="0" cy="0" r="4.5" fill="#d97706" />
                          </g>

                          {/* Exhaust emission display - Green bioluminescent flow if low-carbon or orange if heavy torque */}
                          <path 
                            d="M 150 90 C 145 110 135 130 148 150" 
                            stroke={perturbationActive ? '#f97316' : '#10b981'} 
                            strokeWidth="3.2" 
                            strokeLinecap="round" 
                            opacity="0.75"
                            strokeDasharray="4 2"
                            className="drop-shadow-[0_0_6px_rgba(16,185,129,0.4)]"
                          />
                        </g>
                      );
                    })()}
                  </g>

                  {/* Engine core thermal reactor zoom circle */}
                  <g transform="translate(245, 120)">
                    <circle cx="0" cy="0" r="22" fill="url(#bioGglow)" stroke="#10b981" strokeWidth="1" />
                    <text x="-16" y="-6" className="fill-white font-mono text-[6.5px] font-bold">BIO-CORE</text>
                    <text x="-16" y="5" className="fill-emerald-400 font-mono text-[7px] font-bold">102.5 RON</text>
                    <text x="-17" y="14" className="fill-slate-400 font-mono text-[6px]">CO2 负截获-100%</text>
                  </g>

                  <text x="35" y="165" className="fill-slate-500 font-mono text-[8px]">垂直推比负荷: {perturbationActive ? '13.2' : '9.5'} : 1 (应急推强)</text>
                  <text x="145" y="165" className="fill-emerald-400 font-mono text-[8px]">城市通勤零碳排放达标度: 100%</text>
                </svg>
              )}

              {/* Scenario 5: Space Exploration smart sensors suit (航天服极限冷电子) */}
              {activeScenarioId === 'space_suit' && (
                <svg viewBox="0 0 320 180" className="w-full h-full" fill="none">
                  <defs>
                    <linearGradient id="suitHeatGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#a855f7" stopOpacity="0.8" />
                      <stop offset="100%" stopColor="#ec4899" stopOpacity="0.2" />
                    </linearGradient>
                  </defs>

                  {/* Stellar radiation lines or meteorites */}
                  <g stroke="#334155" strokeWidth="0.5" strokeDasharray="3 3">
                    <line x1="20" y1="35" x2="300" y2="115" />
                    <text x="40" y="25" className="fill-slate-500 font-mono text-[7px]">小行星极限阴影面 (太空冷环境压)</text>
                  </g>

                  {/* Synced animated ECG grid (脑机/心电汗液电极) */}
                  {(() => {
                    const isFrigid = perturbationActive;
                    const heartRateModifier = isFrigid ? 95 : 72;
                    let ecgPoints = '';
                    for (let x = 30; x <= 140; x += 10) {
                      const pulse = (x % 40 === 0) ? -15 : (x % 40 === 10) ? 22 : 0;
                      ecgPoints += `L ${x} ${125 + pulse} `;
                    }
                    return (
                      <g>
                        {/* ECG block */}
                        <path d={`M 30 125 ${ecgPoints}`} stroke="#a855f7" strokeWidth="1.2" fill="none" />
                        <text x="32" y="105" className="fill-purple-400 font-mono text-[8px] font-bold">ECG (微电极屏蔽对齐): {heartRateModifier} bpm</text>
                        {isFrigid && (
                          <text x="32" y="145" className="fill-pink-500 font-mono text-[7px] animate-pulse">⚠ 循环回缩! 皮肤相变发热网导点工作中</text>
                        )}
                      </g>
                    );
                  })()}

                  {/* Astronaut body outline with smart responsive heat mesh map (F1 e-skin) */}
                  <g transform="translate(190, 20)">
                    {/* Helmet visors */}
                    <rect x="15" y="8" width="45" height="42" rx="14" fill="#090d16" stroke="#ec4899" strokeWidth="1.5" />
                    <path d="M 22 18 Q 38 10 52 18 C 55 28 55 35 48 44 Z" fill="#ec4899" opacity="0.3" />
                    
                    {/* Body thermal core map */}
                    <path d="M 18 50 Q 8 65 12 110 L 62 110 Q 68 65 58 50 Z" fill="url(#suitHeatGrad)" stroke="rgba(236, 72, 153, 0.5)" strokeWidth="1" />
                    
                    {/* Micro biometric thermal nodes (F1 skin e-dots) */}
                    <circle cx="25" cy="65" r="2.5" fill="#10b981" />
                    <circle cx="48" cy="65" r="2.5" fill="#10b981" />
                    <circle cx="38" cy="88" r="3" fill="#ffffff" className="animate-ping" />
                    <circle cx="38" cy="88" r="1.5" fill="#ef4444" />
                    
                    <text x="70" y="70" className="fill-slate-500 font-mono text-[7.5px]">芯表体液PH: 6.85</text>
                    <text x="70" y="82" className="fill-pink-400 font-mono text-[7.5px]">肢肢热导功率: {perturbationActive ? '8.5W' : '2.4W'}</text>
                  </g>

                  <text x="35" y="165" className="fill-slate-500 font-mono text-[8px]">电磁耀耀耀噪比: 120 dB (无损级)</text>
                  <text x="180" y="165" className="fill-slate-500 font-mono text-[8px]">舱表冷温: {perturbationActive ? '-165.0' : '-120.0'}℃</text>
                </svg>
              )}

            </div>

            {/* Simulated subtitle output */}
            <div className="absolute bottom-3 left-4 right-4 z-20 bg-slate-950/95 border border-slate-850 px-3 py-2 rounded-xl text-xs text-left leading-normal text-slate-200">
              <span className="font-bold text-red-400 font-mono block text-[9px] uppercase tracking-wider mb-0.5">实时独家旁白 / Synced Voiceover</span>
              {currentNarrativeText}
            </div>
          </div>

          {/* Timeline and multimedia parameters scrubber */}
          <div className="p-3 bg-slate-950/95 border-t border-slate-850 flex flex-col sm:flex-row items-center justify-between gap-4 relative z-20">
            <div className="flex items-center gap-2 shrink-0">
              {/* Play Pause buttons */}
              <button
                id="btn-theater-play"
                onClick={() => setIsPlaying(!isPlaying)}
                className="w-8 h-8 rounded-lg bg-red-600 hover:bg-red-500 text-white flex items-center justify-center cursor-pointer transition-all"
              >
                {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-white" />}
              </button>

              <button
                id="btn-theater-rewind"
                onClick={() => setProgress(0)}
                className="w-8 h-8 rounded-lg border border-slate-800 hover:border-slate-700 bg-slate-900 flex items-center justify-center text-slate-400 hover:text-white cursor-pointer transition-all"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Video movie progress timeline */}
            <div className="flex-1 w-full space-y-1">
              <div className="flex items-center justify-between text-[11px] font-mono">
                <span className="text-slate-400">短片播放进度 (Simulation frame timewindow)</span>
                <span className="text-red-400 font-bold">{progress}% (正在解算)</span>
              </div>
              <input
                id="theater-progress-slider"
                type="range"
                min="0"
                max="100"
                value={progress}
                onChange={(e) => setProgress(Number(e.target.value))}
                className="w-full h-1 bg-slate-900 rounded-lg appearance-none cursor-pointer accent-red-500"
              />
            </div>

            {/* Speed Multiplier */}
            <div className="flex items-center bg-slate-900 border border-slate-800 p-0.5 rounded text-[10px] font-mono">
              {([1, 1.5, 2] as const).map((spd) => (
                <button
                  id={`btn-speed-${spd}`}
                  key={spd}
                  onClick={() => setPlaybackSpeed(spd)}
                  className={`px-2 py-0.5 rounded cursor-pointer ${
                    playbackSpeed === spd ? 'bg-red-600 text-white' : 'text-slate-500 hover:text-slate-300'
                  }`}
                >
                  {spd}x
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHTSIDE: Action Panel & Commercial Report (动态调控与民富转化评估层) */}
        <div className="lg:col-span-3 flex flex-col justify-between space-y-4">
          
          {/* USER ACTION CARD: Dynamic control / Perturbation ("动态操作" controls) */}
          <div className="bg-slate-950/80 p-4 rounded-xl border border-slate-850 space-y-4">
            <h4 className="font-display font-medium text-xs text-slate-300 uppercase tracking-wider flex items-center gap-1.5 border-b border-slate-850 pb-2">
              <Sliders className="w-4 h-4 text-red-500" />
              物理环境干预与动态调控 (Actions)
            </h4>

            <p className="text-[11px] text-slate-400 leading-relaxed text-left">
              向这个应用场景人工施加外部物理干扰，观察 F1 高聚合金或传感器如何瞬间响应和重构平滑数据：
            </p>

            <div className="space-y-3">
              {/* Trigger Switch button */}
              <button
                id="btn-trigger-action-perturbation"
                onClick={() => setPerturbationActive(!perturbationActive)}
                className={`w-full py-2 px-3 rounded-lg text-xs font-bold font-display transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                  perturbationActive
                    ? 'bg-amber-600 hover:bg-amber-500 text-slate-950 shadow-[0_0_12px_rgba(245,158,11,0.35)]'
                    : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-200'
                }`}
              >
                <ActivitySquare className="w-3.5 h-3.5 animate-pulse" />
                {perturbationActive ? '关闭物理干预' : '开启极重环境干预'}
              </button>

              {/* Slider for Perturbation Intensity */}
              {perturbationActive && (
                <div className="space-y-1.5">
                  <div className="flex justify-between text-[11px] font-mono">
                    <span className="text-slate-500">
                      {activeScenarioId === 'prosthetic' ? '冲刺斜坡斜度 (Incline)'
                        : activeScenarioId === 'ambulance' ? '气旋风暴颠幅 (Amplitude)'
                        : activeScenarioId === 'passenger_jet' ? '断层剪切风频 (Sheer)'
                        : activeScenarioId === 'evtol' ? '大推应急能量 (Torque)'
                        : '行星阴影低温限 (Coldest)'}
                    </span>
                    <span className="text-amber-500 font-bold">{perturbationValue}级</span>
                  </div>
                  <input
                    id="perturbation-intensity-slider"
                    type="range"
                    min="10"
                    max="100"
                    step="5"
                    value={perturbationValue}
                    onChange={(e) => setPerturbationValue(Number(e.target.value))}
                    className="w-full h-1 bg-slate-900 rounded-lg appearance-none cursor-pointer accent-amber-500"
                  />
                  <div className="flex justify-between text-[8px] text-slate-500 leading-none">
                    <span>抗变响应激活中</span>
                    <span>系统极限测算</span>
                  </div>
                </div>
              )}
            </div>

            {/* Slicing telemetry logs in real time */}
            <div className="p-3 bg-black/60 rounded-lg border border-slate-900 font-mono text-[9px] text-slate-400 space-y-1.5">
              <span className="text-[10px] text-amber-500 font-bold block">// TELEMETRY STATE LOGS_</span>
              {currentLogs.map((log, i) => (
                <div key={i} className="leading-tight text-left truncate">{log}</div>
              ))}
            </div>
          </div>

          {/* COMMERCIAL EXTENSION CASE STUDY DETAILS */}
          <div className="bg-slate-950/80 p-4 rounded-xl border border-slate-850 flex-1 flex flex-col justify-between space-y-3">
            <div className="space-y-2">
              <div className="flex items-center gap-1 text-[10px] font-mono text-slate-500 uppercase tracking-widest leading-none">
                <TrendingUp className="w-3 h-3 text-emerald-400" />
                民富商业潜能分析 / Report
              </div>
              <h4 className="font-display font-medium text-xs text-white">
                {activeScenario.name.split(' (')[0]}
              </h4>
              <p className="text-[11px] text-slate-400 leading-normal text-left">
                {activeScenario.commercialApp}
              </p>
            </div>

            <div className="space-y-2 pt-2 border-t border-slate-900 text-[10px] sm:text-xs">
              <div className="flex justify-between font-mono">
                <span className="text-slate-500">商业潜能评级:</span>
                <span className="text-emerald-400 font-bold">{activeScenario.marketPotential}</span>
              </div>
              <div className="flex justify-between font-mono">
                <span className="text-slate-500">中国自研投产度:</span>
                <span className="text-sky-400 font-medium">TRL {activeScenario.trl} / 完全体</span>
              </div>
              <div className="flex justify-between font-mono">
                <span className="text-slate-500">当前投融阶段:</span>
                <span className="text-white text-right font-medium">{activeScenario.fundingStage}</span>
              </div>
            </div>

            <button
              id={`btn-ext-doc-${activeScenario.id}`}
              onClick={() => alert(`[技术白皮书导出成功] 包含 F1 级【${activeScenario.name}】转化应用的数据手册、有限元疲劳仿真报告已就绪。文件包含 CAD/STEP 曲面网格及阻尼流变对齐。`)}
              className="w-full py-2 bg-slate-900 hover:bg-slate-850 text-slate-200 hover:text-white rounded-lg text-xs font-mono font-bold transition-all flex items-center justify-center gap-1 border border-slate-800 cursor-pointer"
            >
              导出产业转化白皮书 (.PDF)
              <ExternalLink className="w-3 h-3 text-slate-500" />
            </button>
          </div>

        </div>

      </div>

    </div>
  );
}
