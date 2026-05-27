import React, { useState, useEffect, useMemo } from 'react';
import { SeatingSensorData } from '../types';
import { 
  Droplet, Info, ShieldAlert, Heart, Activity, Check, 
  RefreshCw, Zap, Download, UserCheck, Layers, FileText, CheckCircle2,
  Play, Pause, Flame, Thermometer
} from 'lucide-react';

// Define the Driver Backup Preset structure
interface DriverPreset {
  id: string;
  name: string;
  driver: string;
  role: string;
  height: string;
  weight: string;
  spinalCurve: 'S-Shape Deep' | 'S-Shape Flat' | 'Highly Arched' | 'Modular Standard' | 'Heavy Armed';
  spineAngle: number;
  viscosity: number;
  gForce: number;
  coverage: number;
  backupStatus: string;
  strategy: string;
  description: string;
  hotspots: { r: number; c: number; forceVal: number }[];
}

export default function SeatingCapsule() {
  // Available driver profiles & backup scenarios
  const driverPresets = useMemo<DriverPreset[]>(() => [
    {
      id: 'max_v',
      name: 'Max V. 极高侧能抗爆舱 (备份01型)',
      driver: 'Max Verstappen',
      role: '1号主力车手备份',
      height: '181 cm',
      weight: '72 kg',
      spinalCurve: 'S-Shape Flat',
      spineAngle: 38,
      viscosity: 82,
      gForce: 4.8,
      coverage: 99,
      backupStatus: '已就绪 / 2号赛车装载柜',
      strategy: '抗过载强化型：针对高频率路肩振幅，配备高灵敏度剪切增稠微体，能承受超5G极限侧倾面接触。',
      description: '对骨盆和后背下缘刚度要求极其敏锐，采用更厚的后棘环状微网格托举。',
      hotspots: [
        { r: 7, c: 4, forceVal: 85 },
        { r: 7, c: 5, forceVal: 85 },
        { r: 3, c: 4, forceVal: 75 },
        { r: 8, c: 3, forceVal: 60 },
        { r: 8, c: 6, forceVal: 60 }
      ]
    },
    {
      id: 'charles_l',
      name: 'Charles L. 寰椎重负载承托舱 (备份02型)',
      driver: 'Charles Leclerc',
      role: '2号主力车手备份',
      height: '180 cm',
      weight: '69 kg',
      spinalCurve: 'Highly Arched',
      spineAngle: 41,
      viscosity: 65,
      gForce: 3.5,
      coverage: 98,
      backupStatus: '就绪 / 3D高速气相固化层',
      strategy: '柔性贴合舒缓型：侧重舒展胸背，加大尾骨及髂前上棘减震舱深凹悬浮设计，防长期极限压阻积液。',
      description: '脊柱曲度较深，需要加大L2-L5腰椎段的非牛顿流体气垫填充高度。',
      hotspots: [
        { r: 6, c: 4, forceVal: 65 },
        { r: 6, c: 5, forceVal: 65 },
        { r: 2, c: 4, forceVal: 80 },
        { r: 2, c: 5, forceVal: 80 }
      ]
    },
    {
      id: 'lewis_h',
      name: 'Lewis H. 低脊髓阻尼气动舱 (备份03型)',
      driver: 'Lewis Hamilton',
      role: '客座试车专家专属型',
      height: '174 cm',
      weight: '68 kg',
      spinalCurve: 'S-Shape Deep',
      spineAngle: 36,
      viscosity: 50,
      gForce: 2.8,
      coverage: 96,
      backupStatus: '已存仓 / A型主装配架',
      strategy: '低重心重制型：底盘感知增强配重。极薄凯夫拉复合衬层底板，辅以薄层快熔微流变液体气阀。',
      description: '追求近乎零距离的车尾滚动感，肩胛骨支持宽度较宽，头部靠垫软化调节。',
      hotspots: [
        { r: 7, c: 3, forceVal: 55 },
        { r: 7, c: 6, forceVal: 55 },
        { r: 4, c: 4, forceVal: 60 }
      ]
    },
    {
      id: 'emergency_sprint',
      name: '应急快换装载高刚固舱 (通用撞击备份04)',
      driver: '应急替补组 / 全体共用',
      role: '撞击事故后快速恢复套件',
      height: '170 - 185 cm',
      weight: '65 - 82 kg',
      spinalCurve: 'Modular Standard',
      spineAngle: 37.5,
      viscosity: 95,
      gForce: 1.5,
      coverage: 92,
      backupStatus: '就绪 / 15分钟场边应急包',
      strategy: '双组分现场快速成型：撞击重创主座椅后，在备用底盘内注入气化学反应聚氨酯，结合智能自流平，10分钟达比赛刚度。',
      description: '多孔微球与液钛微粒复合，无车手数据时按中等身材模板物理热塑自适应。',
      hotspots: [
        { r: 6, c: 3, forceVal: 70 },
        { r: 6, c: 6, forceVal: 70 },
        { r: 3, c: 4, forceVal: 50 },
        { r: 8, c: 5, forceVal: 90 }
      ]
    },
    {
      id: 'extreme_g_shield',
      name: '极危重过载防冲击液甲舱 (特案05型)',
      driver: '全天候冲击防护特舱',
      role: '颠簸颠簸赛道（如摩纳哥特战）',
      height: '适配标准脊椎',
      weight: '极限减载防震型',
      spinalCurve: 'Heavy Armed',
      spineAngle: 39,
      viscosity: 100,
      gForce: 5.5,
      coverage: 99.5,
      backupStatus: '已封装 / 维修区防爆箱内',
      strategy: '多腔体高抗冲液体装甲：配备双层高浓度多分散微粒悬浮系统，当峰值加速度突溃（大于15G碰撞）时阻阻瞬间倍增锁止。',
      description: '专注于极限卸力冲击防护，骨骼突出表面贴片全覆盖，在车手剧烈倾翻下提供无死角刚塑硬壳包裹。',
      hotspots: [
        { r: 7, c: 4, forceVal: 45 },
        { r: 7, c: 5, forceVal: 45 },
        { r: 3, c: 4, forceVal: 40 },
        { r: 4, c: 5, forceVal: 40 },
        { r: 8, c: 4, forceVal: 50 }
      ]
    }
  ], []);

  // Simulator states
  const [activePresetId, setActivePresetId] = useState<string>('max_v');
  const [chamberStatus, setChamberStatus] = useState<'idle' | 'water_filling' | 'scanning' | 'fluid_active'>('fluid_active');
  const [waterLevel, setWaterLevel] = useState(0); // 0-100%
  const [fluidViscosity, setFluidViscosity] = useState(82); // 0-100 (non-Newtonian base viscosity)
  const [steeringGForce, setSteeringGForce] = useState(1.2); // 0.0 - 5.5 Gs
  const [isCalibrated, setIsCalibrated] = useState(true);
  const [seatFillMode, setSeatFillMode] = useState<'stf' | 'traditional'>('stf');
  
  // Skeletons Fitting interactive stage
  const [fittingStage, setFittingStage] = useState<'unfitted' | 'injecting' | 'completed'>('completed');
  const [fittingProgress, setFittingProgress] = useState(100);

  // Model Export console states
  const [exportFormat, setExportFormat] = useState<'STL' | 'STEP' | 'OBJ'>('STL');
  const [exportStatus, setExportStatus] = useState<'idle' | 'scanning' | 'computing' | 'wrapping' | 'ready'>('idle');
  const [exportProgress, setExportProgress] = useState(0);
  const [exportLog, setExportLog] = useState<string[]>([]);
  const [downloadReady, setDownloadReady] = useState(false);

  // Biological metrics generated procedurally
  const [biometrics, setBiometrics] = useState<SeatingSensorData>({
    heartRate: 75,
    breathingRate: 16,
    stressLevel: 28,
    gForceImpact: 1.2,
    pressureCoverage: 99,
  });

  // 1. Ingress molding interactive simulator states
  const [ingresPhase, setIngresPhase] = useState<1 | 2 | 3 | 4>(1);
  const [ingresFormingType, setIngresFormingType] = useState<'stf' | 'pu'>('stf'); // 'stf': Smart Fluid, 'pu': Emergency Polyurethane Foam
  const [isIngresAutoPlaying, setIsIngresAutoPlaying] = useState<boolean>(false);
  const [ingresSinkingProgress, setIngresSinkingProgress] = useState<number>(100);

  // Ingress molding auto-play loop effect
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isIngresAutoPlaying) {
      timer = setInterval(() => {
        setIngresSinkingProgress((prev) => {
          let next = prev + 8;
          if (next >= 100) {
            setIngresSinkingProgress(100);
            setIngresPhase((prevPhase) => {
              if (prevPhase === 4) {
                setIsIngresAutoPlaying(false);
                return 4;
              }
              const nextPhase = (prevPhase + 1) as 1 | 2 | 3 | 4;
              setIngresSinkingProgress(0); // reset progress for the next phase
              return nextPhase;
            });
            return 100;
          }
          return next;
        });
      }, 150);
    }
    return () => clearInterval(timer);
  }, [isIngresAutoPlaying]);

  // Dynamic thermo-mechanical forming data map computed procedurally
  const ingresMetrics = useMemo(() => {
    let maxTemp = 25.0;
    let gapRate = 100.0;
    let comfort = 45.0;
    let peakPressure = 0.0; // N/cm2
    let stateMessage = '';

    const progressFraction = ingresSinkingProgress / 100;

    if (ingresFormingType === 'stf') {
      switch (ingresPhase) {
        case 1:
          maxTemp = 25.0;
          gapRate = 100;
          comfort = 50;
          peakPressure = 0;
          stateMessage = '[准备就绪] F1原生自适应活能舱：微流微孔STF介质铺底完成，压力阻阻配平归零。';
          break;
        case 2:
          maxTemp = 25.0 + progressFraction * 0.8;
          gapRate = Math.max(65, 100 - Math.floor(progressFraction * 35));
          comfort = 50 + Math.floor(progressFraction * 10);
          peakPressure = Math.floor(progressFraction * 14);
          stateMessage = '[触顶受压] 车手开始接触落座：骶尾、髂部重力载荷施加，粒子基质沿切线向外柔性排空分流。';
          break;
        case 3:
          maxTemp = 25.8 + progressFraction * 1.2;
          gapRate = Math.max(8, 65 - Math.floor(progressFraction * 57));
          comfort = 60 + Math.floor(progressFraction * 20);
          peakPressure = Math.max(5.2, 14 - progressFraction * 8.8); // Peak pressure drops as it spreads!
          stateMessage = '[微流膨胀] 自流态智能补偿：高位盲区(腰椎/项托)液囊挤压侧溢并向上充气鼓起，贴配支撑。';
          break;
        case 4:
          maxTemp = 27.0;
          gapRate = 0.4; // practically nested
          comfort = 98;
          peakPressure = 5.2; // absolute uniform dispersion
          stateMessage = '[锁合就绪] 非牛顿粒子共轭成型：剪切粒子分子链暂时定型锁死，生物体压无死角托举。';
          break;
      }
    } else {
      switch (ingresPhase) {
        case 1:
          maxTemp = 25.0;
          gapRate = 100;
          comfort = 35;
          peakPressure = 0;
          stateMessage = '[应急准备] 应急双组分反应枪喷洗OK：快充发泡树脂配料腔处于化学激发临界状态。';
          break;
        case 2:
          maxTemp = 25.0 + progressFraction * 8.0;
          gapRate = Math.max(75, 100 - Math.floor(progressFraction * 25));
          comfort = 35 + Math.floor(progressFraction * 15);
          peakPressure = Math.floor(progressFraction * 22);
          stateMessage = '[混合气化] 双物合成反应激活：车手全身底重下降，聚氨酯反应物发生二氧化碳释放气相化。';
          break;
        case 3:
          maxTemp = 33.0 + progressFraction * 15.5; // reaches hot 48.5C exothermic reaction
          gapRate = Math.max(6.2, 75 - Math.floor(progressFraction * 68.8));
          comfort = 50 + Math.floor(progressFraction * 32);
          peakPressure = Math.max(16.5, 22 - progressFraction * 5.5); // some minor hotspots
          stateMessage = '[聚合释热] 树脂剧烈膨胀长高 (4.5x倍)：化学键快速硬化，放热聚合包裹住脊柱曲线。';
          break;
        case 4:
          maxTemp = 48.5; // chemical reaction heat stable
          gapRate = 4.2;
          comfort = 88;
          peakPressure = 16.5; // traditional foam limits
          stateMessage = '[交联硬模] 交联发泡锁定终点：海绵硬化形成永久定制体表浮雕外壳，高抗压战备完全就位。';
          break;
      }
    }

    return { maxTemp, gapRate, comfort, peakPressure, stateMessage };
  }, [ingresPhase, ingresFormingType, ingresSinkingProgress]);

  // 1.5 3D Printing step-by-step layer manufacturing simulator states
  const [printLayer, setPrintLayer] = useState<number>(0);
  const [isPrinting, setIsPrinting] = useState<boolean>(false);
  const [printMaterial, setPrintMaterial] = useState<'tpu_95a' | 'carbon_cf' | 'bio_pc'>('tpu_95a');
  const [printSpeed, setPrintSpeed] = useState<number>(60); // mm/s
  const [nozzleX, setNozzleX] = useState<number>(160);
  const [nozzleY, setNozzleY] = useState<number>(190);
  const [gcodeLine, setGcodeLine] = useState<string>('G28 X0 Y0 Z0 ; Auto Home');

  const materialProfile = useMemo(() => {
    switch (printMaterial) {
      case 'tpu_95a':
        return {
          name: 'BASF TPU-95A 高柔弹性体膜',
          temp: 220,
          bedTemp: 60,
          tensile: '35 MPa',
          elasticity: '450% 极其抗震防振',
          color: '#10b981',
          fillColor: 'rgba(16, 185, 129, 0.2)',
          particleColor: '#10b981'
        };
      case 'carbon_cf':
        return {
          name: '高刚性碳纤维凯文拉微晶网格',
          temp: 265,
          bedTemp: 85,
          tensile: '120 MPa',
          elasticity: '2.5% 极低拉伸耐阻骨格',
          color: '#14b8a6',
          fillColor: 'rgba(20, 184, 166, 0.2)',
          particleColor: '#2dd4bf'
        };
      case 'bio_pc':
        return {
          name: 'Sabic 医用抗敏高抗冲击聚碳酸酯',
          temp: 285,
          bedTemp: 105,
          tensile: '75 MPa',
          elasticity: '80% 缓冲吸收撞击形变',
          color: '#0ea5e9',
          fillColor: 'rgba(14, 165, 233, 0.2)',
          particleColor: '#38bdf8'
        };
    }
  }, [printMaterial]);

  // 3D printer g-code and scan movements loop
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isPrinting) {
      timer = setInterval(() => {
        // Compute horizontal sweeping movements procedurally
        const step = printLayer % 10;
        const randomX = Math.floor(80 + step * 16 + Math.random() * 15);
        
        // Z axis builds from bottom (Y=180) to top (Y=50)
        const currentY = Math.floor(180 - (printLayer / 100) * 130);
        
        setNozzleX(randomX);
        setNozzleY(currentY);

        const zPos = ((printLayer / 100) * 38.5).toFixed(3);
        const extrusion = ((printLayer / 100) * 6.8).toFixed(4);
        
        const gcodeLines = [
          `G1 F${printSpeed * 30} X${randomX}.52 Y${currentY}.18 Z${zPos} E${extrusion}`,
          `G1 X${randomX + 15}.02 E${(parseFloat(extrusion) + 0.045).toFixed(4)}`,
          `G1 F${printSpeed * 40} X${randomX - 8}.61 Y${currentY + 1}.20 E${(parseFloat(extrusion) + 0.080).toFixed(4)}`,
          `M104 S${materialProfile.temp} ; Stabilize nozzle temperature`,
          `G28 Y0 Z0 ; Fine micro Z alignment adjust`
        ];
        
        setGcodeLine(gcodeLines[Math.floor(Math.random() * gcodeLines.length)]);

        setPrintLayer((prev) => {
          if (prev >= 100) {
            setIsPrinting(false);
            return 100;
          }
          return prev + 1;
        });
      }, 100);
    }
    return () => clearInterval(timer);
  }, [isPrinting, printLayer, printSpeed, materialProfile.temp]);

  const trigger3DPrintingSimulation = () => {
    setPrintLayer(0);
    setIsPrinting(true);
  };

  // Simulated live progressive micro-logs mapping for the UI
  const currentMoldingLogs = useMemo(() => {
    const isSTF = ingresFormingType === 'stf';
    const list: string[] = [];
    
    // Add current and previous phase logs
    if (ingresPhase >= 1) {
      list.push(
        isSTF 
          ? '🛰️ [0.0s] 基底状态初始化：STF分散液在3D气弹气囊基层内处于超薄静止自流平溶胶状态 [OK]。' 
          : '🚨 [0.0s] 应急备份激发：双组分聚氨酯异氰酸酯喷枪清洗程序已通过，常温预热就绪 [OK]。'
      );
    }
    if (ingresPhase >= 2) {
      list.push(
        isSTF
          ? '👤 [0.8s] 车手背骶及骨盆大载荷触顶：接触式敏化矩阵测得 65-72kg 重力沉降，触发剪切排空。'
          : '👤 [1.0s] 化学灌注比例解算启动：双向气化聚醚原料阀瞬间释放，以120L/min的速度喷注接触面。'
      );
    }
    if (ingresPhase >= 3) {
      list.push(
        isSTF
          ? '🌊 [1.8s] 微流道应变位移：侧溢流体被内部高强自清洁气门拦截，向腰椎(L1-L4)生理曲度缝隙膨起。'
          : '🔥 [2.2s] 释热聚合极温发泡：体积以几何级乘数膨胀。发泡体积顶起，包覆车手身体轮廓死角。'
      );
    }
    if (ingresPhase >= 4) {
      list.push(
        isSTF
          ? '🔒 [3.0s] 拟合共轭终点锁死：流体受到均应力回顶阻阻，剪切粒子暂时物理固化，体压绝对均分！'
          : '🔒 [3.2s] 交联硬质外壳完成：热塑定型温降对流孔开始吹风，微表面多面体硬度达比赛级D-70！'
      );
    }
    
    return list;
  }, [ingresPhase, ingresFormingType]);

  // Load current preset values when selected
  const activePreset = useMemo<DriverPreset>(() => {
    return driverPresets.find(p => p.id === activePresetId) || driverPresets[0];
  }, [activePresetId, driverPresets]);

  // Synchronize some values when preset changes
  useEffect(() => {
    setFluidViscosity(activePreset.viscosity);
    setSteeringGForce(activePreset.gForce);
    setFittingStage('completed');
    setFittingProgress(100);
  }, [activePresetId, activePreset]);

  // Cycle biometrics based on steering side loads
  useEffect(() => {
    const timer = setInterval(() => {
      const gImpact = steeringGForce;
      setBiometrics((prev) => {
        // Adjust values dynamically with slight noise
        const heartNoise = Math.floor((gImpact - 1.0) * 12) + (Math.random() > 0.5 ? 1 : -1);
        const breathNoise = Math.floor((gImpact - 1.0) * 3) + (Math.random() > 0.5 ? 1 : -1);
        const stressNoise = Math.floor(gImpact * 6) + (Math.random() > 0.5 ? 2 : -2);
        
        let coverageScore = 98;
        if (seatFillMode === 'stf') {
          // STF has excellent fitting
          coverageScore = activePreset.coverage - Math.floor(gImpact * 0.2);
        } else {
          // Traditional solid foam gaps out under weight shift
          coverageScore = Math.min(100, Math.max(70, 84 - Math.floor(gImpact * 2.8)));
        }

        return {
          heartRate: Math.min(185, Math.max(65, prev.heartRate + heartNoise)),
          breathingRate: Math.min(45, Math.max(12, prev.breathingRate + breathNoise)),
          stressLevel: Math.min(100, Math.max(15, prev.stressLevel + stressNoise)),
          gForceImpact: Number(gImpact.toFixed(2)),
          pressureCoverage: Math.min(100, coverageScore),
        };
      });
    }, 1500);
    return () => clearInterval(timer);
  }, [steeringGForce, seatFillMode, activePreset]);

  // Dynamic physical wrapping simulator trigger
  const triggerFittingSimulation = () => {
    setFittingStage('unfitted');
    setFittingProgress(0);
    let currentProg = 0;
    
    const interval = setInterval(() => {
      currentProg += 4;
      if (currentProg >= 40 && fittingStage !== 'injecting') {
        setFittingStage('injecting');
      }
      
      if (currentProg >= 100) {
        clearInterval(interval);
        setFittingStage('completed');
        setFittingProgress(100);
      } else {
        setFittingProgress(currentProg);
      }
    }, 50);
  };

  // Run Water Immersion Preforming Trigger
  const runWaterPreformingSequence = () => {
    setChamberStatus('water_filling');
    setWaterLevel(0);
    setIsCalibrated(false);

    const interval = setInterval(() => {
      setWaterLevel((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setChamberStatus('scanning');
          
          setTimeout(() => {
            setChamberStatus('fluid_active');
            setIsCalibrated(true);
            triggerFittingSimulation();
          }, 1500);

          return 100;
        }
        return prev + 5;
      });
    }, 80);
  };

  // 3D Model export process simulation
  const run3DExportSlicing = () => {
    setExportStatus('scanning');
    setExportProgress(5);
    setDownloadReady(false);
    
    const logsMap: { [key: number]: string } = {
      5: '🛰️ 启动舱内高密度立体激光扫描雷达 (点云密度: 4,500 pts/cm²)',
      15: '📡 捕获骨骼与活性非牛顿腔体边界法向量坐标...',
      30: '🧬 解算脊椎 S-Curve 特征曲面，开始 NURBS 双曲面拓扑映射...',
      50: '🧩 建立3D支撑微格晶胞 (Lattice Geometry) 骨架拓扑...',
      70: '⚡ 注入有限元物理拉伸及碰撞形变流体常数 (STF Material Mesh)...',
      85: '📦 多边形模型封装完成，开始进行 Laplacian 表面去噪与网格重整...',
      95: '💾 生成 MD5 校验散列及2026零碳赛会准入合规数字标签...',
      100: '✓ 3D STL/STEP 高保真模具包编译成功！已缓存至临时下载通道。'
    };

    setExportLog([logsMap[5]]);

    const interval = setInterval(() => {
      setExportProgress((prev) => {
        const next = prev + 5;
        
        // Match specific logs
        const matchedLog = Object.keys(logsMap)
          .map(Number)
          .sort((a, b) => b - a)
          .find((step) => next >= step && prev < step);

        if (matchedLog && logsMap[matchedLog]) {
          setExportLog((curr) => [...curr, logsMap[matchedLog]]);
        }

        // Stepper changes
        if (next === 30) setExportStatus('computing');
        if (next === 70) setExportStatus('wrapping');

        if (next >= 100) {
          clearInterval(interval);
          setExportStatus('ready');
          setDownloadReady(true);
          return 100;
        }
        return next;
      });
    }, 150);
  };

  // Compute Seat Posture Pressure 10x10 Heatmap based on active driver preset & viscosity
  const pressureHeatmapGrid = useMemo(() => {
    const grid: number[][] = [];
    const rows = 10;
    const cols = 10;

    // Rigid lock state of non-Newtonian fluid under high force loads
    const isSTFHardening = seatFillMode === 'stf' && (steeringGForce > 3.0 || fluidViscosity > 75);

    for (let r = 0; r < rows; r++) {
      const rowArr: number[] = [];
      for (let c = 0; c < cols; c++) {
        // Find default anatomies pressure
        let pressure = 12;

        // Is there a custom hotspot from active preset?
        const matchHotspot = activePreset.hotspots.find(h => h.r === r && h.c === c);
        if (matchHotspot) {
          pressure = matchHotspot.forceVal;
        } else {
          // Standard layout base
          if (r >= 6 && r <= 8 && c >= 3 && c <= 6) {
            pressure = 60; // Glute base
          } else if (r >= 8 && c >= 2 && c <= 7) {
            pressure = 35; // Thigh base
          } else if (r >= 2 && r <= 4 && c >= 4 && c <= 5) {
            pressure = 48; // Lower back curve
          } else if (r === 1 && (c === 3 || c === 6)) {
            pressure = 30; // Sholder segment
          }
        }

        // Apply lateral steering weight move
        const lateralShift = Math.sin(steeringGForce * 0.7) * 1.8;
        if (lateralShift > 0 && c > 5) {
          pressure += Math.floor(lateralShift * 10);
        } else if (lateralShift < 0 && c < 4) {
          pressure += Math.floor(Math.abs(lateralShift) * 10);
        }

        // Non-Newtonian STF optimization dispersing peaks
        if (seatFillMode === 'stf') {
          if (isSTFHardening) {
            if (pressure > 55) {
              pressure = Math.floor(pressure * 0.70); // Dispersed peak pressure
            } else if (pressure > 12) {
              pressure = Math.min(85, Math.floor(pressure * 1.25)); // Augmented soft surface areas
            }
          } else {
            // Smooth relaxed flow
            pressure = Math.floor(pressure * 0.85);
          }
        } else {
          // Traditional epoxy foam bottoming-out under impact
          if (steeringGForce > 3.2) {
            if (pressure > 50) {
              pressure = Math.min(100, Math.floor(pressure * 1.45));
            }
          }
        }

        rowArr.push(Math.min(100, Math.max(5, pressure)));
      }
      grid.push(rowArr);
    }
    return grid;
  }, [steeringGForce, fluidViscosity, seatFillMode, activePreset]);

  // Procedural lattice grid lines for the print sandbox
  const latticeLines = useMemo(() => {
    const beams: React.ReactNode[] = [];
    // Horizontal layers
    for (let y = 190; y >= 50; y -= 12) {
      beams.push(
        <path
          key={`h-${y}`}
          d={`M 60 ${y} Q 115 ${y + 4} 178 ${y + 6} Q 230 ${y + 10} 240 ${y + 12}`}
          className={printMaterial === 'tpu_95a' ? 'stroke-emerald-500/30' : printMaterial === 'carbon_cf' ? 'stroke-teal-500/30' : 'stroke-sky-500/30'}
          strokeWidth="1.2"
          fill="none"
        />
      );
    }
    // Diagonal cross beams
    for (let x = 60; x <= 240; x += 15) {
      beams.push(
        <line
          key={`diag-r-${x}`}
          x1={x} y1="190"
          x2={x + 35} y2="50"
          className={printMaterial === 'tpu_95a' ? 'stroke-emerald-500/20' : printMaterial === 'carbon_cf' ? 'stroke-teal-500/20' : 'stroke-sky-500/20'}
          strokeWidth="0.8"
          strokeDasharray="2 2"
        />
      );
      beams.push(
        <line
          key={`diag-l-${x}`}
          x1={x} y1="190"
          x2={x - 35} y2="50"
          className={printMaterial === 'tpu_95a' ? 'stroke-emerald-500/15' : printMaterial === 'carbon_cf' ? 'stroke-teal-500/15' : 'stroke-sky-500/15'}
          strokeWidth="0.8"
          strokeDasharray="2 2"
        />
      );
    }
    return beams;
  }, [printMaterial]);

  return (
    <div className="space-y-6" id="seating-capsule-workspace-hub">
      
      {/* 0. NEW ROW: Driver Backup & Emergency Preset Selector */}
      <div className="bg-slate-950/60 border border-slate-850 rounded-2xl p-5" id="driver-presets-deck">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
          <div>
            <h4 className="font-display font-medium text-sm text-white flex items-center gap-2">
              <UserCheck className="w-4 h-4 text-emerald-400" />
              车手特型配模及紧急备份应急系统 (Backup Seat Profiles)
            </h4>
            <p className="text-xs text-slate-500 mt-1">
              为了应对碰撞损毁（Chassis Crash）或临时替补需求，系统支持针对车手骨骼特性的 5 组特配备份，可在场边闪电成模或装配。
            </p>
          </div>
          <span className="hidden md:inline-block px-2.5 py-1 rounded bg-slate-900 border border-slate-800 text-[10px] text-slate-400 font-mono">
            备份舱段活跃度: 5/5 OK
          </span>
        </div>

        {/* The 5 customized presets selection deck */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {driverPresets.map((preset) => {
            const isSelected = activePresetId === preset.id;
            return (
              <button
                id={`preset-btn-${preset.id}`}
                key={preset.id}
                onClick={() => setActivePresetId(preset.id)}
                className={`text-left p-3.5 rounded-xl border transition-all flex flex-col justify-between ${
                  isSelected
                    ? 'bg-emerald-950/20 border-emerald-500 text-white shadow-[0_0_12px_rgba(16,185,129,0.12)]'
                    : 'bg-slate-900/40 border-slate-850 hover:border-slate-700 text-slate-400 hover:text-white'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className={`text-[10px] font-mono font-bold leading-none shrink-0 ${isSelected ? 'text-emerald-400' : 'text-slate-500'}`}>
                      {preset.id.startsWith('emergency') ? '🚨 EMERGENCY' : `🏆 ${preset.id.toUpperCase()}`}
                    </span>
                    <span className={`h-1.5 w-1.5 rounded-full ${isSelected ? 'bg-emerald-400 animate-pulse' : 'bg-slate-600'}`} />
                  </div>
                  <h5 className="font-display font-bold text-xs mt-2 text-slate-100 group-hover:text-white line-clamp-1">
                    {preset.name}
                  </h5>
                  <p className="text-[10px] text-slate-400 font-mono mt-1">
                    车手: {preset.driver}
                  </p>
                  <p className="text-[10px] text-slate-500 font-mono mt-0.5">
                    参数: {preset.height} / {preset.weight} ({preset.spinalCurve})
                  </p>
                </div>
                
                <div className="mt-4 pt-2.5 border-t border-slate-800/60 text-[9px] font-mono flex items-center justify-between">
                  <span className="text-slate-500">位置:</span>
                  <span className={isSelected ? 'text-emerald-400 font-medium' : 'text-slate-400'}>
                    {preset.backupStatus.split(' / ')[0]}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main layout splitting control grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* 1. Left Side Control Panel: F1 Seat Design Lab */}
        <div className="lg:col-span-4 bg-slate-900/40 border border-slate-850 rounded-2xl p-5 flex flex-col justify-between" id="seating-panel-left">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h4 className="font-display font-medium text-lg text-white flex items-center gap-2">
                <UserCheck className="w-5 h-5 text-emerald-400" />
                赛车安全舱座椅模拟器
              </h4>
              <span className={`px-2 py-0.5 rounded text-[10px] font-mono border uppercase tracking-wider ${
                seatFillMode === 'stf' 
                  ? 'bg-emerald-950/80 text-emerald-400 border-emerald-800/80 shadow-[0_0_10px_rgba(16,185,129,0.15)]' 
                  : 'bg-slate-950/80 text-slate-400 border-slate-800'
              }`}>
                {seatFillMode === 'stf' ? 'STF 非牛顿 modes' : '传统多孔 foam'}
              </span>
            </div>

            <p className="text-xs text-slate-400 mb-4 leading-relaxed">
              F1赛车根据车手骨骼特型提供极致物理防过载防护。通过<strong>Shear Thickening Fluid (剪切增稠非牛顿流体)</strong>与柔性防撞垫层，克服每一次发泡棉模具局部压力不均匀问题。
            </p>

            {/* Toggle Technologies */}
            <div className="grid grid-cols-2 gap-2 mb-4 bg-slate-950/60 p-1 rounded-lg border border-slate-850" id="fill-mode-toggle">
              <button
                id="btn-fill-stf"
                onClick={() => setSeatFillMode('stf')}
                className={`py-1.5 px-3 rounded-md text-xs font-medium cursor-pointer transition-all flex items-center justify-center gap-1.5 ${
                  seatFillMode === 'stf'
                    ? 'bg-emerald-500 text-slate-950 font-semibold shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Zap className="w-3.5 h-3.5" />
                非牛顿活性流体
              </button>
              <button
                id="btn-fill-traditional"
                onClick={() => setSeatFillMode('traditional')}
                className={`py-1.5 px-3 rounded-md text-xs font-medium cursor-pointer transition-all flex items-center justify-center gap-1.5 ${
                  seatFillMode === 'traditional'
                    ? 'bg-slate-800 text-white font-medium'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                传统固结发泡棉
              </button>
            </div>

            {/* Controls Sliders */}
            <div className="space-y-4 mb-4">
              {/* Viscosity of STF */}
              {seatFillMode === 'stf' && (
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-slate-400">非牛顿流体初始阻尼粘度</span>
                    <span className="font-mono text-emerald-400 font-medium">{fluidViscosity} cP × 10³</span>
                  </div>
                  <input
                    id="slider-viscosity"
                    type="range"
                    min="10"
                    max="100"
                    value={fluidViscosity}
                    onChange={(e) => setFluidViscosity(Number(e.target.value))}
                    className="w-full h-1.5 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                  />
                  <div className="flex justify-between text-[9px] text-slate-500 mt-1">
                    <span>溶胀形变舒适 (40 cP)</span>
                    <span>强剪切高刚锁 (100 cP)</span>
                  </div>
                </div>
              )}

              {/* Lateral Steering Test (G-force input) */}
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-slate-400">仿真转弯横向超载荷值 (Lateral Load)</span>
                  <span className="font-mono text-red-400 font-bold">{steeringGForce.toFixed(1)} G</span>
                </div>
                <input
                  id="slider-gforce"
                  type="range"
                  min="0.5"
                  max="5.5"
                  step="0.1"
                  value={steeringGForce}
                  onChange={(e) => setSteeringGForce(Number(e.target.value))}
                  className="w-full h-1.5 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-red-500"
                />
                <div className="flex justify-between text-[9px] text-slate-500 mt-1">
                  <span>0.5G (高速巡航)</span>
                  <span>5.5G (极限过载碰撞极点)</span>
                </div>
              </div>
            </div>

            {/* Active capsule filling step */}
            <div className="p-3.5 bg-slate-950/80 border border-slate-850 rounded-xl space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-300 font-medium font-display">活性物理加压注模模拟</span>
                <span className="text-[10px] font-mono text-slate-500">
                  {chamberStatus === 'fluid_active' ? '定型就绪 [Active]' : chamberStatus === 'water_filling' ? '加压成型中...' : '参数重整'}
                </span>
              </div>

              {/* Simulated progress showing water filling or scan */}
              {chamberStatus === 'water_filling' ? (
                <div className="space-y-1">
                  <div className="w-full bg-slate-900 rounded-full h-2 overflow-hidden border border-slate-800">
                    <div className="bg-blue-500 h-2 rounded-full transition-all duration-100" style={{ width: `${waterLevel}%` }} />
                  </div>
                  <div className="flex items-center justify-between text-[9px] text-blue-400 font-mono">
                    <span className="flex items-center gap-1">
                      <Droplet className="w-3 h-3 text-blue-400 animate-bounce" />
                      高阻气液囊腔加压注模中...
                    </span>
                    <span>{waterLevel}%</span>
                  </div>
                </div>
              ) : chamberStatus === 'scanning' ? (
                <div className="space-y-1">
                  <div className="w-full bg-slate-900 rounded-full h-2 overflow-hidden border border-slate-800">
                    <div className="bg-emerald-500 h-2 rounded-full animate-pulse w-full" />
                  </div>
                  <div className="text-[9px] text-emerald-400 flex items-center gap-1 font-mono">
                    <RefreshCw className="w-3 h-3 animate-spin" />
                    激光三维扫描 & 生物体力传感器校准自调平...
                  </div>
                </div>
              ) : (
                <button
                  id="btn-recalibrate-body"
                  onClick={runWaterPreformingSequence}
                  className="w-full py-2 px-3 bg-emerald-950/60 hover:bg-emerald-900/60 border border-emerald-800/80 active:scale-95 text-emerald-400 rounded-lg text-xs font-semibold font-display tracking-wide transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5 animate-spin-slow" />
                  重新校准加压注模 & 面扫建模
                </button>
              )}
            </div>
          </div>

          {/* Current Strategy Details */}
          <div className="mt-4 p-3 bg-slate-950/40 rounded-xl border border-slate-850/60">
            <div className="text-[10px] font-mono text-slate-400 flex justify-between">
              <span>ACTIVE PRESET STRATEGY</span>
              <span className="text-emerald-400">TCS ON</span>
            </div>
            <p className="text-[11px] text-slate-300 mt-1 lines-clamp-3 leading-relaxed">
              <strong>{activePreset.driver} 应对策略：</strong>{activePreset.strategy}
            </p>
          </div>
        </div>

        {/* 2. Middle Grid: Structural Live posturer telemetry and dynamic heatmap */}
        <div className="lg:col-span-4 bg-slate-900/40 border border-slate-850 rounded-2xl p-5 flex flex-col justify-between" id="seating-panel-middle">
          <div>
            <h4 className="font-display font-medium text-lg text-white mb-3 flex items-center gap-2">
              <Activity className="w-5 h-5 text-red-500" />
              生力学坐姿压力热力图
            </h4>

            {/* Biometrics indicators in safety capsule */}
            <div className="grid grid-cols-3 gap-2 mb-4">
              <div className="p-2 bg-slate-950/60 rounded-xl border border-slate-850 text-center">
                <div className="flex items-center justify-center gap-1 text-red-400 text-[10px] mb-0.5">
                  <Heart className="w-3 h-3 text-red-500 fill-current animate-pulse" />
                  心率 (EEG)
                </div>
                <div className="text-base font-bold font-mono text-white leading-none">
                  {biometrics.heartRate} <span className="text-[9px] font-normal text-slate-500">bpm</span>
                </div>
              </div>

              <div className="p-2 bg-slate-950/60 rounded-xl border border-slate-850 text-center">
                <div className="flex items-center justify-center gap-1 text-blue-400 text-[10px] mb-0.5">
                  <Activity className="w-3 h-3 text-blue-400" />
                  呼吸频率
                </div>
                <div className="text-base font-bold font-mono text-white leading-none">
                  {biometrics.breathingRate} <span className="text-[9px] font-normal text-slate-500">rpm</span>
                </div>
              </div>

              <div className="p-2 bg-slate-950/60 rounded-xl border border-slate-850 text-center">
                <div className="flex items-center justify-center gap-1 text-emerald-400 text-[10px] mb-0.5">
                  <Layers className="w-3 h-3 text-emerald-400" />
                  包裹覆盖面
                </div>
                <div className="text-base font-bold font-mono text-emerald-400 leading-none">
                  {biometrics.pressureCoverage}%
                </div>
              </div>
            </div>

            {/* 10x10 pressure grid matrix */}
            <div className="flex flex-col items-center">
              <div className="p-3 bg-slate-950 rounded-xl border border-slate-850 w-full flex items-center justify-center relative shadow-inner">
                {/* Scan line effect */}
                <div className="absolute left-0 top-1/3 w-full h-0.5 bg-emerald-500/15 animate-grid-scan pointer-events-none" />

                <div className="grid grid-cols-10 gap-1 w-full max-w-[280px] aspect-square">
                  {pressureHeatmapGrid.map((row, rIdx) =>
                    row.map((val, cIdx) => {
                      let bg = 'bg-slate-900';
                      let textShadow = '';
                      if (val > 80) {
                        bg = 'bg-red-600';
                        textShadow = 'shadow-[0_0_8px_rgba(220,38,38,0.7)]';
                      } else if (val > 60) {
                        bg = 'bg-orange-500';
                        textShadow = 'shadow-[0_0_6px_rgba(249,115,22,0.6)]';
                      } else if (val > 42) {
                        bg = 'bg-yellow-400';
                      } else if (val > 25) {
                        bg = 'bg-emerald-600';
                      } else if (val > 10) {
                        bg = 'bg-blue-900/60';
                      } else {
                        bg = 'bg-slate-900/40';
                      }

                      return (
                        <div
                          key={`${rIdx}-${cIdx}`}
                          className={`w-full aspect-square rounded-[2px] transition-colors duration-300 ${bg} ${textShadow} relative group cursor-crosshair`}
                          title={`坐骨接触点 [X:${rIdx}, Y:${cIdx}] 当前载荷值: ${val}%`}
                        >
                          <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1 p-1 bg-slate-900 text-[8px] font-mono text-white rounded opacity-0 group-hover:opacity-100 pointer-events-none z-30 shadow border border-slate-700 whitespace-nowrap">
                            x:{rIdx}, y:{cIdx} / N:{val}%
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              </div>

              {/* Heatmap Legend */}
              <div className="flex justify-between items-center w-full max-w-[280px] mt-2 text-[9px] font-mono text-slate-500">
                <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-blue-900/80" />超低荷</span>
                <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />接触吻合</span>
                <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-yellow-400" />适压段</span>
                <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-orange-500" />过载预警</span>
                <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-red-600 animate-pulse" />骨骼压</span>
              </div>
            </div>
          </div>

          {/* Realtime Safety Alerts */}
          <div className="mt-4 p-3 bg-slate-950 border border-slate-850 rounded-xl flex items-start gap-2.5">
            <ShieldAlert className={`w-4 h-4 mt-0.5 shrink-0 ${steeringGForce > 3.0 && seatFillMode === 'traditional' ? 'text-red-500 animate-bounce' : 'text-emerald-500'}`} />
            <div>
              <div className="font-mono text-[10px] text-slate-300">防撞击及高G骨骼变位预警</div>
              <div className="text-[11px] text-slate-400">
                {seatFillMode === 'stf' 
                  ? (steeringGForce > 3.0 ? `剪切粒子锁止爆发，刚度系数自调锁。分散脊椎剪切力，骨骶部尖锐冲应力消融量大于38%。` : `中低速巡航状态。分子胶囊软熔吸能特性启动，脊柱曲面受压包覆极佳，自锁气囊全方位回托。`)
                  : (steeringGForce > 3.0 ? `⚠️ 警告! 聚氨酯材料已被过度压缩。过载传至第一/二腰椎 L1-L2 骨骼底盘，侧向滚动移位风险上升。` : `传统硬胶衬套提供基础刚度支撑，但随身体横移形变，髂骨周围会出现局部悬空与神经压迫死角。`)
                }
              </div>
            </div>
          </div>
        </div>

        {/* 3. Right Side: SVG Dynamic Skeletal-Fitting wrap simulation (实体动态展示：包裹感如何产生) */}
        <div className="lg:col-span-4 bg-slate-900/40 border border-slate-850 rounded-2xl p-5 flex flex-col justify-between" id="seating-panel-right animate-fitting">
          <div>
            <div className="flex items-center justify-between mb-3">
              <h4 className="font-display font-medium text-lg text-white flex items-center gap-2">
                <Activity className="w-5 h-5 text-emerald-400 animate-pulse" />
                骨骼多腔位包裹灌流监测仪
              </h4>
              <span className="px-1.5 py-0.5 rounded text-[8px] font-mono border bg-emerald-950/80 text-emerald-400 border-emerald-800/80 uppercase tracking-widest">
                Real-Time Fit
              </span>
            </div>

            <p className="text-xs text-slate-400 mb-4 leading-relaxed">
              实体动态模拟：展示 <strong>非牛顿流体温感气液混合囊 (STF Chambers)</strong> 针对车手 {activePreset.driver} 脊椎曲度深层填充贴合、挤压排空多余死角，从而实现100%均压包裹的流体过程。
            </p>

            {/* Simulated side-profile skeleton and seat shell */}
            <div className="p-4 bg-black rounded-xl border border-slate-800 relative w-full aspect-[4/3] flex flex-col items-center justify-center overflow-hidden">
              <div className="absolute right-2 top-2 bg-slate-950/90 border border-slate-800 text-[8px] font-mono text-emerald-400 px-1.5 py-0.5 rounded tracking-wide">
                FITTING: {fittingStage.toUpperCase()} ({fittingProgress}%)
              </div>

              {/* Side view SVG of sitting posture inside F1 monocoque bucket */}
              <svg viewBox="0 0 240 160" className="w-full h-full max-h-[140px]" fill="none">
                <defs>
                  <linearGradient id="humanBodyGradLeft" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.5" />
                    <stop offset="100%" stopColor="#0ea5e9" stopOpacity="0.02" />
                  </linearGradient>
                </defs>

                {/* Translucent Human Avatar Outline overlay (展示人形) */}
                <path
                  d="M 152 15 C 165 15 170 20 168 28 C 166 36 158 40 156 45 C 150 51 138 58 128 64 C 112 74 100 88 88 102 C 84 108 78 120 84 128 C 90 136 98 135 108 136 C 118 136 138 138 152 142 C 158 144 158 148 142 146 C 122 144 105 140 98 134 C 88 126 80 115 84 105 C 88 95 104 80 118 64 C 128 52 140 45 142 35 C 145 28 142 18 152 15 Z"
                  fill="url(#humanBodyGradLeft)"
                  opacity="0.25"
                  stroke="#38bdf8"
                  strokeWidth="0.8"
                  strokeDasharray="2 3"
                />

                {/* 1. Outer Carbon Fiber Bucket Seat Shell */}
                <path 
                  d="M 220 15 L 180 35 L 120 40 L 80 85 L 60 110 L 85 145 L 170 145" 
                  stroke="#ef4444" 
                  strokeWidth="3.5" 
                  strokeLinecap="round" 
                  opacity="0.9"
                  className="drop-shadow-[0_0_8px_rgba(239,68,68,0.4)]"
                />
                
                {/* 2. Active Chambers (Aura bubbles behind the spine) */}
                {/* Cervical Support chamber (Neck) */}
                <circle 
                  cx="155" cy="45" 
                  r={seatFillMode === 'stf' ? (fittingStage === 'completed' ? 14 : fittingStage === 'injecting' ? 10 : 4) : 9} 
                  fill={seatFillMode === 'stf' ? (fittingStage === 'completed' ? 'rgba(16,185,129,0.25)' : 'rgba(59,130,246,0.15)') : 'rgba(100,116,139,0.15)'} 
                  stroke={seatFillMode === 'stf' ? '#10b981' : '#64748b'} 
                  strokeWidth="1.5"
                  className="transition-all duration-700"
                />

                {/* Thoracic Cushion (Mid back) */}
                <circle 
                  cx="110" cy="65" 
                  r={seatFillMode === 'stf' ? (fittingStage === 'completed' ? 18 : fittingStage === 'injecting' ? 12 : 5) : 10} 
                  fill={seatFillMode === 'stf' ? (fittingStage === 'completed' ? 'rgba(16,185,129,0.25)' : 'rgba(59,130,246,0.15)') : 'rgba(100,116,139,0.15)'} 
                  stroke={seatFillMode === 'stf' ? '#10b981' : '#64748b'} 
                  strokeWidth="1.5"
                  className="transition-all duration-700"
                />

                {/* Lumbar Cushion (Lower back) */}
                <circle 
                  cx="76" cy="98" 
                  r={seatFillMode === 'stf' ? (fittingStage === 'completed' ? 22 : fittingStage === 'injecting' ? 14 : 6) : 12} 
                  fill={seatFillMode === 'stf' ? (fittingStage === 'completed' ? 'rgba(16,185,129,0.25)' : 'rgba(59,130,246,0.15)') : 'rgba(100,116,139,0.15)'} 
                  stroke={seatFillMode === 'stf' ? '#10b981' : '#64748b'} 
                  strokeWidth="1.5"
                  className="transition-all duration-700"
                />

                {/* Glute Cushion (Pelvis bottom) */}
                <circle 
                  cx="80" cy="132" 
                  r={seatFillMode === 'stf' ? (fittingStage === 'completed' ? 19 : fittingStage === 'injecting' ? 13 : 8) : 11} 
                  fill={seatFillMode === 'stf' ? (fittingStage === 'completed' ? 'rgba(16,185,129,0.25)' : 'rgba(59,130,246,0.15)') : 'rgba(100,116,139,0.15)'} 
                  stroke={seatFillMode === 'stf' ? '#10b981' : '#64748b'} 
                  strokeWidth="1.5"
                  className="transition-all duration-700"
                />

                {/* Arrow lines representation depicting "Gel Expansion wrapping Spinal anatomy" */}
                {seatFillMode === 'stf' && fittingStage === 'injecting' && (
                  <g stroke="#3b82f6" strokeWidth="1" opacity="0.8" className="animate-pulse">
                    <line x1="141" y1="45" x2="152" y2="45" markerEnd="url(#arrow)" />
                    <line x1="95" y1="65" x2="107" y2="65" />
                    <line x1="60" y1="98" x2="72" y2="98" />
                    <line x1="64" y1="132" x2="76" y2="132" />
                  </g>
                )}

                {/* 3. Driver skeleton (S-shaped curves) - customized angle depending on preset spineAngle */}
                {/* Leg Thigh */}
                <path 
                  d="M 160 145 L 90 135" 
                  stroke="#f1f5f9" 
                  strokeWidth="4" 
                  strokeLinecap="round" 
                />
                
                {/* Hip Pelvis Bone socket */}
                <circle cx="90" cy="134" r="5" fill="#f1f5f9" />

                {/* SPINE curve S-shape drawn nicely based on preset curvature */}
                <path 
                  d={
                    activePreset.spinalCurve === 'S-Shape Deep'
                      ? "M 90 134 Q 85 105 100 80 T 145 42"
                      : activePreset.spinalCurve === 'S-Shape Flat'
                      ? "M 90 134 Q 83 112 95 85 T 142 45"
                      : activePreset.spinalCurve === 'Highly Arched'
                      ? "M 90 134 Q 88 100 102 75 T 148 40"
                      : "M 90 134 Q 86 108 98 80 T 144 43" // default / average / emergency / armored
                  } 
                  stroke="#38bdf8" 
                  strokeWidth="3.5" 
                  strokeLinecap="round" 
                  fill="none"
                  className="transition-all duration-500"
                />

                {/* Skeletons Cervical node highlight */}
                <circle cx="144" cy="43" r="3.5" fill="#38bdf8" />
                {/* Helmet / Head outline */}
                <circle cx="152" cy="27" r="12" fill="none" stroke="#f1f5f9" strokeWidth="1.5" />
                <path d="M 148 24 L 160 21 L 163 26 Q 160 30 152 32 Z" fill="#ef4444" opacity="0.7" />

                {/* 4. Labels for diagnostic segments */}
                <g fill="rgba(148, 163, 184, 0.7)" fontSize="7" fontFamily="monospace">
                  <text x="175" y="55">颈椎 L5</text>
                  <text x="125" y="75">胸椎 T12</text>
                  <text x="96" y="105">腰段 L1-L4</text>
                  <text x="100" y="125">骶臀段 S5</text>
                </g>
              </svg>
            </div>

            {/* Custom Fitting Stats list */}
            <div className="mt-3.5 space-y-2.5 text-xs font-mono">
              <div className="flex justify-between items-center bg-slate-950/40 p-2 rounded-lg border border-slate-850">
                <span className="text-slate-500">定制脊柱生理角:</span>
                <span className="text-white font-medium">{activePreset.spineAngle}° (极低背宽偏向)</span>
              </div>
              <div className="flex justify-between items-center bg-slate-950/40 p-2 rounded-lg border border-slate-850">
                <span className="text-slate-500">中颈枢椎贴合支撑:</span>
                <span className={`font-semibold ${seatFillMode === 'stf' ? 'text-emerald-400' : 'text-slate-400'}`}>
                  {seatFillMode === 'stf' ? '自清洗气囊全支撑 [99.2% ok]' : '骨骼悬空 gap [12mm]'}
                </span>
              </div>
              <div className="flex justify-between items-center bg-slate-950/40 p-2 rounded-lg border border-slate-850">
                <span className="text-slate-500">臀椎接触受压比:</span>
                <span className="text-sky-400">
                  {seatFillMode === 'stf' ? '5.2 N/cm² (分散极其平顺)' : '18.4 N/cm² (极容易骨疲劳)'}
                </span>
              </div>
            </div>
          </div>

          {/* Trigger manual fitting demonstration cycle */}
          <div className="mt-4 pt-4 border-t border-slate-850">
            <button
              id="btn-simulate-fitting"
              onClick={triggerFittingSimulation}
              disabled={seatFillMode !== 'stf'}
              className="w-full py-2.5 px-4 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-xl text-xs tracking-wider transition-all cursor-pointer flex items-center justify-center gap-2 shadow-[0_0_12px_rgba(16,185,129,0.25)] active:scale-[0.98] disabled:bg-slate-800 disabled:text-slate-500 disabled:border-slate-700 disabled:shadow-none disabled:cursor-not-allowed"
            >
              <Droplet className="w-3.5 h-3.5 animate-bounce" />
              启动 100% 贴合灌流物理演练
            </button>
          </div>
        </div>

      </div>

      {/* 2.5 NEW PART: Interactive Driver Ingress & In-situ Molding Simulation (车手落座与微流态瞬时成型仿真) */}
      <div className="bg-slate-950/50 border border-slate-850 rounded-2xl p-6 shadow-2xl space-y-6 animate-fade-in" id="driver-ingress-sensor-simulation">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800/80 pb-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-red-950/40 border border-red-800 text-red-500 animate-pulse">
              <UserCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-display font-medium text-base text-white flex items-center gap-2">
                车手落座自适应微流态成型物理演练场 (Ingress Molding Simulator)
                <span className="text-[10px] font-mono bg-red-950/80 text-red-400 border border-red-900/60 px-1.5 py-0.5 rounded">DYNAMIC ENGINE V1.5</span>
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                实时仿真：演示车手 <strong>{activePreset.driver}</strong> 身体坐入单体壳（Chassis Monocoque）瞬间，活性介质由于重力排挤、流态弥补缝隙、以及交联锁死的宏观/微观全物理过程。
              </p>
            </div>
          </div>

          {/* Toggle Chemistry Mode */}
          <div className="flex bg-slate-900 border border-slate-800 rounded-lg p-1 text-xs font-mono w-fit self-start md:self-auto">
            <button
              id="ingress-type-stf"
              onClick={() => {
                setIngresFormingType('stf');
                setIngresPhase(1);
                setIngresSinkingProgress(100);
                setIsIngresAutoPlaying(false);
              }}
              className={`px-3 py-1 rounded transition-all flex items-center gap-1.5 cursor-pointer ${
                ingresFormingType === 'stf'
                  ? 'bg-emerald-500 text-slate-950 font-bold'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Zap className="w-3.5 h-3.5" />
              STF活性自适应凝胶
            </button>
            <button
              id="ingress-type-pu"
              onClick={() => {
                setIngresFormingType('pu');
                setIngresPhase(1);
                setIngresSinkingProgress(100);
                setIsIngresAutoPlaying(false);
              }}
              className={`px-3 py-1 rounded transition-all flex items-center gap-1.5 cursor-pointer ${
                ingresFormingType === 'pu'
                  ? 'bg-orange-500 text-slate-950 font-bold'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Flame className="w-3.5 h-3.5" />
              应急双组分PU发泡棉
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* COLUMN 1: Dynamic Stepper Controls & Live Gauges */}
          <div className="lg:col-span-4 bg-slate-900/40 border border-slate-850 p-5 rounded-2xl flex flex-col justify-between space-y-4">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono text-xs text-slate-400 uppercase tracking-wider block font-medium">仿真演习时控及阶段控制</span>
                <span className={`px-2 py-0.5 rounded text-[10px] font-mono border ${
                  isIngresAutoPlaying ? 'bg-red-950 text-red-400 border-red-850 animate-pulse' : 'bg-slate-950 text-slate-500 border-slate-850'
                }`}>
                  {isIngresAutoPlaying ? 'RUNNING' : 'PAUSED'}
                </span>
              </div>

              {/* Play / Manual triggers */}
              <div className="grid grid-cols-5 gap-2" id="molding-stepper-control-deck">
                <button
                  id="btn-ingress-play-pause"
                  onClick={() => setIsIngresAutoPlaying(!isIngresAutoPlaying)}
                  className={`col-span-2 py-2 px-3 rounded-lg text-xs font-bold font-display transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                    isIngresAutoPlaying 
                      ? 'bg-slate-800 text-white hover:bg-slate-700' 
                      : ingresFormingType === 'stf'
                        ? 'bg-emerald-500 text-slate-950 hover:bg-emerald-400'
                        : 'bg-orange-500 text-slate-950 hover:bg-orange-400'
                  }`}
                >
                  {isIngresAutoPlaying ? (
                    <>
                      <Pause className="w-3.5 h-3.5" />
                      暂停演练
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5 fill-current" />
                      自动演练
                    </>
                  )}
                </button>

                {([1, 2, 3, 4] as const).map((step) => {
                  const isActive = ingresPhase === step;
                  return (
                    <button
                      id={`btn-ingress-step-${step}`}
                      key={step}
                      onClick={() => {
                        setIngresPhase(step);
                        setIngresSinkingProgress(100);
                        setIsIngresAutoPlaying(false);
                      }}
                      className={`py-2 rounded-lg text-xs font-mono font-bold transition-all ${
                        isActive
                          ? ingresFormingType === 'stf'
                            ? 'bg-emerald-950/80 border border-emerald-500 text-emerald-400 shadow-[0_0_8px_rgba(16,185,129,0.2)]'
                            : 'bg-orange-950/80 border border-orange-500 text-orange-400 shadow-[0_0_8px_rgba(249,115,22,0.2)]'
                          : 'bg-slate-950 border border-slate-850 text-slate-500 hover:text-slate-300'
                      }`}
                      title={`跳转第 ${step} 阶段`}
                    >
                      P{step}
                    </button>
                  );
                })}
              </div>

              {/* Progressive phases text block */}
              <div className="mt-4 p-3 bg-slate-950/80 rounded-xl border border-slate-850/60 divide-y divide-slate-900">
                <div onClick={() => { setIngresPhase(1); setIngresSinkingProgress(100); setIsIngresAutoPlaying(false); }} className={`py-2 flex items-center justify-between text-xs cursor-pointer group`}>
                  <div className="flex items-center gap-2">
                    <span className={`font-mono text-[10px] h-4 w-4 rounded-full flex items-center justify-center font-bold ${ingresPhase === 1 ? 'bg-indigo-500 text-slate-950' : 'bg-slate-900 text-slate-600'}`}>1</span>
                    <span className={ingresPhase === 1 ? 'text-white font-medium' : 'text-slate-500 group-hover:text-slate-300'}>空舱定位 (Monocoque Prep)</span>
                  </div>
                  <Check className={`w-3.5 h-3.5 text-indigo-400 ${ingresPhase > 1 ? 'opacity-100' : 'opacity-0'}`} />
                </div>

                <div onClick={() => { setIngresPhase(2); setIngresSinkingProgress(100); setIsIngresAutoPlaying(false); }} className={`py-2 flex items-center justify-between text-xs cursor-pointer group`}>
                  <div className="flex items-center gap-2">
                    <span className={`font-mono text-[10px] h-4 w-4 rounded-full flex items-center justify-center font-bold ${ingresPhase === 2 ? 'bg-sky-500 text-slate-950' : 'bg-slate-900 text-slate-600'}`}>2</span>
                    <span className={ingresPhase === 2 ? 'text-white font-medium' : 'text-slate-500 group-hover:text-slate-300'}>人体重力沉降 (Ingress Contact)</span>
                  </div>
                  <Check className={`w-3.5 h-3.5 text-sky-400 ${ingresPhase > 2 ? 'opacity-100' : 'opacity-0'}`} />
                </div>

                <div onClick={() => { setIngresPhase(3); setIngresSinkingProgress(100); setIsIngresAutoPlaying(false); }} className={`py-2 flex items-center justify-between text-xs cursor-pointer group`}>
                  <div className="flex items-center gap-2">
                    <span className={`font-mono text-[10px] h-4 w-4 rounded-full flex items-center justify-center font-bold ${ingresPhase === 3 ? 'bg-amber-500 text-slate-950' : 'bg-slate-900 text-slate-600'}`}>3</span>
                    <span className={ingresPhase === 3 ? 'text-white font-medium' : 'text-slate-500 group-hover:text-slate-300'}>
                      {ingresFormingType === 'stf' ? '粘度剪切应力分流' : '聚合发泡体积长高'}
                    </span>
                  </div>
                  <Check className={`w-3.5 h-3.5 text-amber-400 ${ingresPhase > 3 ? 'opacity-100' : 'opacity-0'}`} />
                </div>

                <div onClick={() => { setIngresPhase(4); setIngresSinkingProgress(100); setIsIngresAutoPlaying(false); }} className={`py-2 flex items-center justify-between text-xs cursor-pointer group`}>
                  <div className="flex items-center gap-2">
                    <span className={`font-mono text-[10px] h-4 w-4 rounded-full flex items-center justify-center font-bold ${ingresPhase === 4 ? 'bg-emerald-500 text-slate-950' : 'bg-slate-900 text-slate-600'}`}>4</span>
                    <span className={ingresPhase === 4 ? 'text-white font-medium' : 'text-slate-500 group-hover:text-slate-300'}>交联锁合/硬化 (Cured & Locked)</span>
                  </div>
                  <Check className={`w-3.5 h-3.5 text-emerald-400 ${ingresPhase >= 4 && ingresSinkingProgress >= 100 ? 'opacity-100' : 'opacity-0'}`} />
                </div>
              </div>
            </div>

            {/* Simulated interactive physical indices gauges (Monospace Dials) */}
            <div className="space-y-3.5 pt-4 border-t border-slate-850">
              <span className="font-mono text-[11px] text-slate-400 uppercase tracking-widest block font-medium">成型体腔热工及机械读数 (Live Telemetry)</span>
              
              <div className="grid grid-cols-2 gap-3">
                
                {/* Gauge 1: Temperature */}
                <div className="p-3 bg-slate-950 border border-slate-850 rounded-xl relative overflow-hidden flex flex-col justify-between">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-[10px] text-slate-500 font-mono">成型释热温层</span>
                    <Thermometer className={`w-3.5 h-3.5 ${ingresMetrics.maxTemp > 40 ? 'text-orange-500 animate-pulse' : 'text-blue-400'}`} />
                  </div>
                  <div className="text-lg font-bold font-mono text-white leading-tight">
                    {ingresMetrics.maxTemp.toFixed(1)} <span className="text-[10px] font-normal text-slate-500">℃</span>
                  </div>
                  {/* Dynamic heat strip */}
                  <div className="w-full bg-slate-900 h-1 rounded overflow-hidden mt-2">
                    <div 
                      className={`h-full transition-all duration-300 ${ingresMetrics.maxTemp > 40 ? 'bg-orange-500' : 'bg-blue-500'}`}
                      style={{ width: `${Math.min(100, (ingresMetrics.maxTemp / 60) * 100)}%` }}
                    />
                  </div>
                </div>

                {/* Gauge 2: Contact Gaps */}
                <div className="p-3 bg-slate-950 border border-slate-850 rounded-xl relative overflow-hidden flex flex-col justify-between">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-[10px] text-slate-500 font-mono">生体力学贴合死角</span>
                    <Layers className="w-3.5 h-3.5 text-teal-400" />
                  </div>
                  <div className="text-lg font-bold font-mono text-white leading-tight">
                    {ingresMetrics.gapRate.toFixed(1)} <span className="text-[10px] font-normal text-slate-500">%</span>
                  </div>
                  {/* Dynamic vacancy bar */}
                  <div className="w-full bg-slate-900 h-1 rounded overflow-hidden mt-2">
                    <div 
                      className="bg-teal-400 h-full transition-all duration-305"
                      style={{ width: `${ingresMetrics.gapRate}%` }}
                    />
                  </div>
                </div>

                {/* Gauge 3: Peak spot intensity */}
                <div className="p-3 bg-slate-950 border border-slate-850 rounded-xl relative overflow-hidden flex flex-col justify-between">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-[10px] text-slate-500 font-mono">骨骼突出点峰值压力</span>
                    <ShieldAlert className="w-3.5 h-3.5 text-red-500" />
                  </div>
                  <div className="text-lg font-bold font-mono text-white leading-tight">
                    {ingresMetrics.peakPressure.toFixed(1)} <span className="text-[9px] font-normal text-slate-500">N/cm²</span>
                  </div>
                  {/* Alert check */}
                  <div className="text-[9px] text-slate-500 mt-1.5 flex items-center gap-1">
                    <span className={`h-1.5 w-1.5 rounded-full ${ingresMetrics.peakPressure > 20 ? 'bg-red-500 animate-ping' : 'bg-emerald-500'}`} />
                    <span>{ingresMetrics.peakPressure > 20 ? '高峰值负压：血流压迫' : '压阻良好均匀'}</span>
                  </div>
                </div>

                {/* Gauge 4: Dynamic Comfort Score */}
                <div className="p-3 bg-slate-950 border border-slate-850 rounded-xl relative overflow-hidden flex flex-col justify-between">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-[10px] text-slate-500 font-mono">均压包封指数</span>
                    <Heart className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
                  </div>
                  <div className="text-lg font-bold font-mono text-emerald-400 leading-tight">
                    {ingresMetrics.comfort} <span className="text-[10px] font-normal text-slate-500">/100</span>
                  </div>
                  {/* Score helper */}
                  <div className="text-[9px] text-slate-400 mt-1.5 font-sans leading-none">
                    {ingresMetrics.comfort > 90 ? '💯 极境零荷托举' : ingresMetrics.comfort > 70 ? '良好均压' : '初定型中'}
                  </div>
                </div>

              </div>
            </div>
          </div>

          {/* COLUMN 2: Large Visual SVG Vector Ingress Simulator Graph */}
          <div className="lg:col-span-5 bg-black border border-slate-850 p-5 rounded-2xl flex flex-col justify-between relative overflow-hidden min-h-[350px]">
            
            {/* Overlay grid coordinates decorative markings */}
            <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />
            
            <div className="absolute left-3 top-3 z-10 flex flex-col space-y-1">
              <span className="text-[10px] font-mono font-semibold tracking-wider text-red-400 uppercase">
                {activePreset.driver} • {ingresFormingType === 'stf' ? 'STF Gelled Molding' : 'PU chemical Foam'}
              </span>
              <span className="text-[9px] font-mono text-slate-500">
                脊柱曲度: {activePreset.spinalCurve}
              </span>
            </div>

            <div className="absolute right-3 top-3 z-10 flex items-center gap-1 bg-slate-950/95 border border-slate-850 px-2.5 py-1 rounded-lg">
              <span className={`h-2 w-2 rounded-full ${
                ingresPhase === 4 ? 'bg-emerald-500' : 'bg-sky-400 animate-pulse'
              }`} />
              <span className="text-[9px] font-mono text-white uppercase">
                Phase {ingresPhase} ({ingresSinkingProgress}%)
              </span>
            </div>

            {/* MAIN SVG CANVAS RENDERING SITTING PROFILE AND MOLDING PROCESS */}
            <div className="flex-1 flex items-center justify-center py-6 select-none relative z-10">
              <svg viewBox="0 0 320 220" className="w-full h-full max-h-[300px]" fill="none">
                
                {/* Gradient shader definitions */}
                <defs>
                  {/* STF Gel active gradient */}
                  <linearGradient id="stfGelGrad" x1="0%" y1="100%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#047857" stopOpacity="0.8" />
                    <stop offset="50%" stopColor="#10b981" stopOpacity="0.4" />
                    <stop offset="100%" stopColor="#34d399" stopOpacity="0.1" />
                  </linearGradient>

                  {/* Polyurethane foaming gradient */}
                  <radialGradient id="puFoamGrad" cx="50%" cy="50%" r="50%" fx="30%" fy="30%">
                    <stop offset="0%" stopColor="#ea580c" stopOpacity="0.75" />
                    <stop offset="70%" stopColor="#f97316" stopOpacity="0.35" />
                    <stop offset="100%" stopColor="#ffedd5" stopOpacity="0.05" />
                  </radialGradient>

                  <linearGradient id="humanBodyGradRight" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.55" />
                    <stop offset="100%" stopColor="#0284c7" stopOpacity="0.02" />
                  </linearGradient>
                </defs>

                {/* Translucent Human Avatar Silhouette in sitting posture (展示人形) */}
                <path
                  d="M 193 18 C 210 18 215 30 215 42 C 215 54 200 64 190 68 C 185 70 180 75 160 85 C 140 95 130 115 115 130 C 105 140 95 155 100 168 C 105 180 120 190 145 195 C 170 200 190 200 215 195 C 220 194 220 205 200 205 C 170 205 130 205 110 195 C 95 185 85 170 91 155 C 98 135 108 118 122 98 C 135 80 160 68 178 62 C 180 55 182 45 174 38 C 168 32 172 20 193 18 Z"
                  fill="url(#humanBodyGradRight)"
                  opacity="0.22"
                  stroke="#38bdf8"
                  strokeWidth="0.8"
                  strokeDasharray="2 3"
                />

                {/* 1. Base Carbon Fiber Monocoque Bucket Shell */}
                <path 
                  d="M 290 25 L 235 55 L 175 65 L 125 125 L 90 162 L 120 205 L 240 205" 
                  stroke="#ef4444" 
                  strokeWidth="4.5" 
                  strokeLinecap="round" 
                  className="drop-shadow-[0_0_10px_rgba(239,68,68,0.5)]"
                />
                
                {/* 2. DYNAMIC MATERIAL LAYER SHAPING (Changes thickness & color based on Phase) */}
                
                {/* Phase 1: Flat undisturbed base gel */}
                {ingresPhase === 1 && (
                  <path 
                    d="M 288 28 L 234 57 L 174 67 L 124 127 L 91 163 L 118 201 L 238 201"
                    stroke={ingresFormingType === 'stf' ? '#047857' : '#ea580c'} 
                    strokeWidth="8"
                    strokeLinecap="round"
                    opacity="0.35" 
                    className="transition-all duration-700"
                  />
                )}

                {/* Phase 2: Under compression - squeezing outwards */}
                {ingresPhase === 2 && (
                  <g>
                    {/* Concentrated pressure zones get thin */}
                    <path 
                      d="M 288 28 L 234 57 L 174 67 L 124 127 L 91 163 L 118 201 L 238 201"
                      stroke={ingresFormingType === 'stf' ? 'url(#stfGelGrad)' : '#f97316'} 
                      strokeWidth="5"
                      strokeLinecap="round"
                      opacity="0.5" 
                    />
                    {/* Lateral squish arrows */}
                    <g stroke={ingresFormingType === 'stf' ? '#34d399' : '#ea580c'} strokeWidth="1.2" opacity="0.8">
                      <path d="M 124 127 L 110 115" />
                      <path d="M 91 163 L 73 158" />
                      <line x1="150" y1="201" x2="185" y2="201" />
                    </g>
                  </g>
                )}

                {/* Phase 3: Gel flowing back to fill gaps / Foam bubbles expanding */}
                {ingresPhase === 3 && (
                  <g>
                    {/* Highly thickened fill behind target spine gaps */}
                    {ingresFormingType === 'stf' ? (
                      <path 
                        d="M 288 28 Q 220 50 178 72 Q 132 118 123 128 T 121 184" 
                        stroke="url(#stfGelGrad)" 
                        strokeWidth="15" 
                        strokeLinecap="round" 
                        opacity="0.75" 
                        className="transition-all duration-500 animate-pulse"
                      />
                    ) : (
                      // Render expanding polymer foaming bubbles
                      <g fill="url(#puFoamGrad)" stroke="#f97316" strokeWidth="0.8" opacity="0.8">
                        {/* Bubbles of different sizes along the lumbar/hip shell pocket */}
                        <circle cx="115" cy="144" r="14" />
                        <circle cx="145" cy="115" r="9" />
                        <circle cx="95" cy="172" r="12" />
                        <circle cx="160" cy="85" r="7" />
                        <circle cx="210" cy="62" r="5" />
                        <circle cx="120" cy="195" r="11" />
                        {/* Smaller outer foaming circles */}
                        <circle cx="132" cy="130" r="4" className="animate-ping" />
                        <circle cx="85" cy="182" r="3" />
                      </g>
                    )}
                  </g>
                )}

                {/* Phase 4: Perfectly solid enveloping structure (Absolute Fit Contour) */}
                {ingresPhase === 4 && (
                  <g>
                    {/* Perfectly Custom Cured Seat Pad Contour */}
                    <path 
                      d="M 289 27 Q 235 56 172 66 Q 120 120 119 123 T 120 184" 
                      stroke={ingresFormingType === 'stf' ? '#10b981' : '#f97316'} 
                      strokeWidth="18" 
                      strokeLinecap="round"
                      opacity="0.32"
                      className="drop-shadow-[0_0_8px_rgba(16,185,129,0.3)] animate-pulse"
                    />
                    <path 
                      d="M 289 27 Q 235 56 172 66 Q 120 120 119 123 T 120 184" 
                      stroke={ingresFormingType === 'stf' ? '#047857' : '#ea580c'} 
                      strokeWidth="1.5"
                      strokeDasharray="4 4"
                      strokeLinecap="round"
                    />
                    {/* Fully filled indicator tags */}
                    <g fill="#10b981" fontSize="6" fontFamily="monospace" opacity="0.9">
                      <text x="55" y="112">L1 LUMBAR FULLY SUPPORTED</text>
                      <text x="60" y="85">CERVICAL BEAD ENVELOPE [100%]</text>
                      <circle cx="172" cy="66" r="2.5" className="animate-ping" />
                      <circle cx="123" cy="140" r="2.5" className="animate-ping" />
                    </g>
                  </g>
                )}

                {/* 3. THE SKELETON VECTOR GRID (Translates lower as Phase progress) */}
                {(() => {
                  // Mathematical vertical sinking translation based on states
                  const sdY = ingresPhase === 1 ? -32 : ingresPhase === 2 ? -12 : 0;
                  const sdX = ingresPhase === 1 ? 7 : ingresPhase === 2 ? 3 : 0;

                  return (
                    <g transform={`translate(${sdX}, ${sdY})`} className="transition-all duration-750 ease-out">
                      
                      {/* Thigh Bone */}
                      <path d="M 120 184 L 210 195" stroke="#f8fafc" strokeWidth="4.5" strokeLinecap="round" />
                      <circle cx="210" cy="195" r="3" fill="#38bdf8" />

                      {/* Hip bone joint socket details */}
                      <circle cx="120" cy="184" r="5.5" fill="#f8fafc" stroke="#38bdf8" strokeWidth="1.5" />

                      {/* Spine curving profile drawn from Preset curves */}
                      <path 
                        d={
                          activePreset.spinalCurve === 'S-Shape Deep'
                            ? "M 120 184 Q 112 150 134 122 T 184 62"
                            : activePreset.spinalCurve === 'S-Shape Flat'
                            ? "M 120 184 Q 109 157 124 127 T 182 64"
                            : activePreset.spinalCurve === 'Highly Arched'
                            ? "M 120 184 Q 115 146 136 117 T 186 60"
                            : "M 120 184 Q 111 152 131 123 T 183 62" // default standard
                        }
                        stroke="#0ea5e9"
                        strokeWidth="4"
                        strokeLinecap="round"
                        fill="none"
                        className="transition-all duration-500 relative drop-shadow-[0_0_4px_rgba(14,165,233,0.3)]"
                      />

                      {/* Head support socket */}
                      <circle cx="183" cy="62" r="3.5" fill="#38bdf8" />

                      {/* F1 Driver Helmet (Sinks downwards too) */}
                      <g>
                        {/* Head ball */}
                        <circle cx="193" cy="38" r="14" fill="none" stroke="#f8fafc" strokeWidth="1.8" />
                        {/* Helmet visor details */}
                        <path d="M 191 35 L 205 32 L 208 38 Q 205 42 196 44 Z" fill="#ef4444" opacity="0.85" />
                        {/* Air intakes top shelf */}
                        <path d="M 184 27 C 195 24 201 29 203 33" stroke="#f1f5f9" strokeWidth="1.5" />
                      </g>

                      {/* Simulated gravity stress indicator arrows - Visible during phase 2 when pushing down */}
                      {ingresPhase === 2 && (
                        <g stroke="#f43f5e" strokeWidth="1.5" opacity="0.9" className="animate-pulse">
                          <path d="M 120 155 Q 115 174 120 178" markerEnd="url(#arrow)" />
                          <path d="M 148 105 L 142 115" />
                          <circle cx="120" cy="184" r="8" fill="none" stroke="#f43f5e" strokeWidth="1" strokeDasharray="2 2" />
                        </g>
                      )}

                    </g>
                  );
                })()}

                {/* Structural Reference Line Annotations */}
                <g opacity="0.3" stroke="#475569" strokeWidth="0.5" strokeDasharray="3 3">
                  {/* Spine angle line */}
                  <line x1="125" y1="125" x2="230" y2="45" />
                  {/* Level ground reference */}
                  <line x1="20" y1="205" x2="300" y2="205" />
                </g>

                {/* Markers */}
                <defs>
                  <marker id="arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                    <path d="M 0 0 L 10 5 L 0 10 z" fill="#f43f5e" />
                  </marker>
                </defs>

              </svg>
            </div>

            {/* Quick explanatory label bar */}
            <div className="p-3 bg-slate-950/80 border border-slate-850 rounded-xl">
              <p className="text-[11px] text-slate-300 leading-normal font-sans">
                <strong>物理释义：</strong>
                {ingresPhase === 1 && '第1步：外置硬质凯夫拉单体壳内喷刷隔离膜，活性微气阀排空空气。成型垫包内分子链松弛平顺。'}
                {ingresPhase === 2 && '第2步：车手落座沉入。骨盆最突出点下压，迫使高流态聚合物流速加快，材料被往外围及盲区强力排空挤出。'}
                {ingresPhase === 3 && (ingresFormingType === 'stf' ? '第3步：反向注入机制。被挤压分流的凝胶向两肋、腰椎、骨缝反升堆高，填满并形成完美的微观包络承托面积。' : '第3步：化学气化膨胀反应释放。多维内部网格迅速发白蓬松硬化，表面紧绷咬合车手全部体表缝隙，放热48.5摄氏度。')}
                {ingresPhase === 4 && '第4步：多晶网络常数硬化锁定。材料反应终点达成。获得绝对贴身、零局部剪切痛点的永久赛车驾驶座圈模型。'}
              </p>
            </div>
          </div>

          {/* COLUMN 3: Ingress Logs & Science Terminal */}
          <div className="lg:col-span-3 flex flex-col justify-between space-y-4">
            
            {/* Science terminal details */}
            <div className="bg-slate-900/40 border border-slate-850 p-4 rounded-xl space-y-3.5">
              <h4 className="font-display font-semibold text-xs text-white uppercase tracking-wider flex items-center gap-1.5 border-b border-slate-800 pb-2">
                <FileText className="w-4 h-4 text-emerald-400" />
                生力学材料反应对比 (Physics)
              </h4>

              <div className="space-y-3 text-[11px] font-sans text-slate-400 leading-relaxed">
                <p>
                  <strong className="text-white">【传统工艺弊端】</strong>: 普通PU发泡模具在车手重压下往往<strong>瞬间压陷见底</strong>。无法在长宽不同的侧边提供自流平调节，造成肩膀、尾骨段存在10-15mm大量接触悬空，极易在4G超大路震下导致腰背骨髓震颤撕裂。
                </p>
                <p>
                  <strong className="text-emerald-400">【STF液凝解耦】</strong>: 在缓慢落座（低剪切）时提供<strong className="text-white">高柔顺性</strong>完美贴配；在车辆遭受瞬时路震、冲击刚碰撞（高剪切）时，微粉团聚锁合，刚度倍增提升，防止车手剧烈倾翻碰壁，是目前世界顶尖F1主力车队最主流的防护科技。
                </p>
              </div>
            </div>

            {/* Simulated Live logging panel */}
            <div className="flex-1 flex flex-col justify-between">
              <span className="font-mono text-[9px] text-slate-500 uppercase tracking-widest block font-medium mb-1.5">成型时域自诊断信息日志</span>
              
              <div className="bg-black/90 p-4 rounded-xl border border-slate-850 font-mono text-[10px] leading-relaxed h-[130px] overflow-y-auto space-y-1.5 text-slate-300">
                <span className="text-slate-600 font-bold block">📋 COMPILING INGRESS MESHING TRANSCRIPT_</span>
                
                {currentMoldingLogs.map((log, index) => (
                  <div key={index} className="flex gap-1.5">
                    <span className="text-emerald-500">✔</span>
                    <span className="text-slate-200">{log}</span>
                  </div>
                ))}

                {ingresSinkingProgress < 100 && (
                  <div className="text-blue-400 animate-pulse flex items-center gap-1">
                    <span className="inline-block h-1 w-1 rounded-full bg-blue-400 animate-ping" />
                    <span>正在进行时域参数插值 {ingresSinkingProgress}% ...</span>
                  </div>
                )}
              </div>
            </div>

          </div>

        </div>
      </div>

      {/* 3. NEW SECTION: CAD Topology Surface Reconstruction & Model Export (如何导出做模型) */}
      <div className="bg-slate-950/40 border border-slate-850 rounded-2xl p-6 shadow-2xl" id="model-export-console">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-800 mb-6">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-emerald-950/50 border border-emerald-800 text-emerald-400">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-display font-medium text-base text-white">
                3D数字孪生曲面重构与逐层防震固化打印线舱 (CAD & 3D-Print Manufacturing Sandbox)
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                当现场取得车手 <strong>{activePreset.driver}</strong> 的生力学拟合曲面点云信息后，3D打印机开始沿刀轨（G-code）高速逐层熔融沉积高弹TPU防震网膜，重塑兼顾物理抗冲突与均压托举的座椅晶格填充体。
              </p>
            </div>
          </div>

          {/* Exporting format selector */}
          <div className="flex items-center bg-slate-900 border border-slate-800 rounded-lg p-1.5 font-mono text-xs text-slate-400 shrink-0">
            <span className="px-2 font-display text-[10px] text-slate-500 uppercase">生成格式:</span>
            {(['STL', 'STEP', 'OBJ'] as const).map((fmt) => (
              <button
                id={`btn-fmt-${fmt}`}
                key={fmt}
                onClick={() => setExportFormat(fmt)}
                className={`px-2.5 py-1 rounded transition-all cursor-pointer ${
                  exportFormat === fmt
                    ? 'bg-slate-850 text-white font-bold border border-slate-750'
                    : 'hover:text-white'
                }`}
              >
                .{fmt}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* COLUMN 1: Material Profiles & G-code Console */}
          <div className="lg:col-span-3 bg-slate-950/80 p-4 rounded-xl border border-slate-850 flex flex-col justify-between space-y-4">
            <div className="space-y-4">
              <h4 className="font-display font-medium text-xs text-slate-300 uppercase tracking-wider flex items-center gap-1.5 border-b border-slate-850 pb-2">
                <Layers className="w-4 h-4 text-emerald-400" />
                打印材料与动力学参数 (Specs)
              </h4>

              {/* Material Dropdown/Selector */}
              <div className="space-y-1.5">
                <span className="text-[10px] text-slate-500 font-mono block">选择3D打印微细高聚物</span>
                <div className="grid grid-cols-1 gap-1.5">
                  {(['tpu_95a', 'carbon_cf', 'bio_pc'] as const).map((mat) => {
                    const isSelected = printMaterial === mat;
                    return (
                      <button
                        id={`btn-print-mat-${mat}`}
                        key={mat}
                        onClick={() => {
                          setPrintMaterial(mat);
                          setPrintLayer(0);
                        }}
                        className={`text-left p-2 rounded border text-xs font-mono transition-all ${
                          isSelected
                            ? 'bg-emerald-950/30 border-emerald-500 text-white shadow-soft'
                            : 'bg-slate-900/40 border-slate-800 text-slate-400 hover:text-white'
                        }`}
                      >
                        <div className="font-sans font-bold text-slate-100">
                          {mat === 'tpu_95a' ? 'BASF TPU-95A 防振膜' : mat === 'carbon_cf' ? '碳纤维凯夫拉硬骨骼' : 'Sabic 医用聚碳酸酯'}
                        </div>
                        <div className="text-[9px] text-slate-500 mt-0.5">
                          温控: {mat === 'tpu_95a' ? '220℃' : mat === 'carbon_cf' ? '265℃' : '285℃'} / 柔韧抗拉
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Print Speed Slider */}
              <div>
                <div className="flex justify-between text-[11px] mb-1">
                  <span className="text-slate-400">打印喷头移动速率</span>
                  <span className="font-mono text-emerald-400">{printSpeed} mm/s</span>
                </div>
                <input
                  id="print-speed-slider"
                  type="range"
                  min="30"
                  max="120"
                  step="5"
                  value={printSpeed}
                  onChange={(e) => setPrintSpeed(Number(e.target.value))}
                  className="w-full h-1 bg-slate-900 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                />
                <div className="flex justify-between text-[8px] text-slate-500 mt-0.5">
                  <span>30 mm/s (高精度慢速)</span>
                  <span>120 mm/s (极速熔敷)</span>
                </div>
              </div>

              {/* Current Printer State Metrics */}
              <div className="p-3 bg-black/50 border border-slate-850 rounded-lg space-y-2 text-[10px] font-mono">
                <div className="flex justify-between text-slate-400">
                  <span>喷头熔体温度:</span>
                  <span className="text-white font-bold">{materialProfile.temp} ℃</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>热床附着温度:</span>
                  <span className="text-white">{materialProfile.bedTemp} ℃</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>材料拉伸极限:</span>
                  <span className="text-emerald-400">{materialProfile.tensile}</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>微控材料延伸率:</span>
                  <span className="text-white text-right">{materialProfile.elasticity}</span>
                </div>
              </div>
            </div>

            {/* Simulated topology file status */}
            <div className="pt-2 border-t border-slate-850">
              <button
                id="btn-trigger-print-sim"
                onClick={trigger3DPrintingSimulation}
                className="w-full py-2.5 px-3 bg-emerald-600 hover:bg-emerald-500 text-slate-950 rounded-lg text-xs font-bold font-display tracking-wide transition-all flex items-center justify-center gap-1.5 shadow-[0_0_12px_rgba(16,185,129,0.2)]"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${isPrinting ? 'animate-spin' : ''}`} />
                {printLayer > 0 ? (printLayer === 100 ? '重新开始成膜打印' : '正在打印成膜...') : '启动 3D 逐层固化成膜'}
              </button>
            </div>
          </div>

          {/* COLUMN 2: Large Visual SVG Vector 3D Print Sandbox (3D打印动态一步步成膜) */}
          <div className="lg:col-span-6 bg-black border border-slate-850 p-5 rounded-xl flex flex-col justify-between relative overflow-hidden min-h-[350px]">
            
            {/* Coordinate markings */}
            <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />
            
            <div className="absolute left-3 top-3 z-10 flex flex-col space-y-1">
              <span className="text-[10px] font-mono font-bold text-left text-emerald-400 uppercase tracking-wide">
                F1 3D-Lattice Polymeric Membrane Printer
              </span>
              <span className="text-[9px] font-mono text-slate-400 text-left">
                材料: {materialProfile.name}
              </span>
            </div>

            <div className="absolute right-3 top-3 z-10 flex items-center gap-1 bg-slate-950/95 border border-slate-850 px-2.5 py-1 rounded-lg">
              <span className={`h-1.5 w-1.5 rounded-full ${
                isPrinting ? 'bg-orange-500 animate-ping' : printLayer === 100 ? 'bg-emerald-500' : 'bg-slate-500'
              }`} />
              <span className="text-[9px] font-mono text-white">
                LAYER {printLayer}/100 ({printLayer === 100 ? '已固化成膜' : `${printLayer}%`})
              </span>
            </div>

            {/* Render 3D printer SVG with active nozzle, heat bed, and printed mesh */}
            <div className="flex-1 flex items-center justify-center py-6 select-none relative z-10">
              <svg viewBox="0 0 320 220" className="w-full h-full max-h-[290px]" fill="none">
                
                {/* SVG definitions */}
                <defs>
                  {/* Clip path which moves upwards as printLayer increments */}
                  <clipPath id="printClip">
                    <rect 
                      x="20" 
                      y={180 - (printLayer / 100) * 132} 
                      width="280" 
                      height="200" 
                    />
                  </clipPath>
                  
                  {/* Glowing print platform heat wave */}
                  <linearGradient id="heatBedGGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#f97316" stopOpacity="0.4" />
                    <stop offset="100%" stopColor="#ef4444" stopOpacity="0.0" />
                  </linearGradient>
                </defs>

                {/* Heatbed Glow Overlay - fades slightly during printing home */}
                {printLayer > 0 && printLayer < 100 && (
                  <rect 
                    x="40" 
                    y="178" 
                    width="240" 
                    height="12" 
                    fill="url(#heatBedGGrad)" 
                    className="animate-pulse" 
                    opacity="0.6"
                  />
                )}

                {/* 1. Translucent Sitting Driver Outline (人形) inside build space providing scale side-by-side */}
                <g opacity="0.06" stroke="#ffffff" strokeWidth="0.5">
                  <path
                    d="M 183 18 C 200 18 205 30 205 42 C 205 54 190 64 180 68 C 175 70 170 75 150 85 C 130 95 120 115 105 130 C 95 140 85 155 90 168 C 95 180 110 190 135 195 M 100 195 L 200 195"
                    strokeDasharray="2 2"
                  />
                  <text x="110" y="100" fontSize="8" fontFamily="sans-serif">车手生理包络投影</text>
                </g>

                {/* 2. THE 3D PRINTED SEAT CUSHION LATTICE (Revealed step-by-step via printClip) */}
                <g clipPath="url(#printClip)">
                  {/* Outer solid bezel boundaries */}
                  <path 
                    d="M 68 50 Q 115 65 178 75 Q 230 135 229 138 T 230 190" 
                    stroke={materialProfile.color} 
                    strokeWidth="4" 
                    strokeLinecap="round" 
                    opacity="0.8"
                    className="drop-shadow-[0_0_8px_rgba(16,185,129,0.3)]"
                  />
                  <path 
                    d="M 58 48 Q 112 62 172 72 Q 225 130 224 133 T 225 190" 
                    stroke={materialProfile.color} 
                    strokeWidth="1" 
                    strokeDasharray="3 3"
                    opacity="0.5"
                  />

                  {/* Procedurally generated dense multi-cell shock absorbing lattice beams (BCC lattice) */}
                  {latticeLines}

                  {/* Finished cured fill highlight */}
                  <path 
                    d="M 68 50 Q 115 65 178 75 Q 230 135 229 138 T 230 190" 
                    stroke={materialProfile.color} 
                    strokeWidth="10" 
                    strokeLinecap="round" 
                    opacity="0.12"
                  />
                </g>

                {/* 3. PRINTED BASE PLATFORM / HEATED BED */}
                <rect x="40" y="190" width="240" height="10" fill="#1e293b" rx="2" stroke="#475569" strokeWidth="1" />
                <line x1="50" y1="195" x2="270" y2="195" stroke="#f97316" strokeWidth="1.2" strokeDasharray="4 2" opacity="0.4" />
                <text x="135" y="198" fill="#e2e8f0" fontSize="7" fontFamily="monospace">HEATED BUILD PLATE: {materialProfile.bedTemp}℃</text>

                {/* 4. HORIZONTAL HOT-END XY-GANTRY CROSS RAIL (Slides up depending on layer height) */}
                <g className="transition-all duration-305">
                  {/* Metal slide bar shaft */}
                  <line 
                    x1="20" 
                    y1={nozzleY} 
                    x2="300" 
                    y2={nozzleY} 
                    stroke="#475569" 
                    strokeWidth="3.5" 
                    strokeLinecap="round" 
                  />
                  <line 
                    x1="20" 
                    y1={nozzleY + 0.8} 
                    x2="300" 
                    y2={nozzleY + 0.8} 
                    stroke="#cbd5e1" 
                    strokeWidth="0.8" 
                    opacity="0.5"
                  />
                  
                  {/* Sintering thermal boundary line at nozzle layer height */}
                  {isPrinting && (
                    <line 
                      x1="45" 
                      y1={nozzleY} 
                      x2="275" 
                      y2={nozzleY} 
                      stroke="#f59e0b" 
                      strokeWidth="1" 
                      strokeDasharray="2 1" 
                      opacity="0.9" 
                    />
                  )}
                </g>

                {/* 5. ACTIVE HEATED PRINT NOZZLE EXTRUDER CARRIAGE (Slides left/right horizontally at nozzleX) */}
                <g transform={`translate(${nozzleX - 10}, ${nozzleY - 22})`} className="transition-all duration-100">
                  {/* Fans casing */}
                  <rect x="0" y="0" width="20" height="16" fill="#334155" rx="2" stroke="#0f172a" strokeWidth="1" />
                  {/* Fan grill circles */}
                  <circle cx="10" cy="8" r="4.2" fill="#1e293b" stroke="#475569" strokeWidth="0.5" />
                  <path d="M 10 3.8 L 10 12.2 M 5.8 8 L 14.2 8" stroke="#64748b" strokeWidth="0.6" />
                  
                  {/* Brass extruder block */}
                  <rect x="4" y="16" width="12" height="4" fill="#d97706" />
                  {/* Nozzle brass triangle point */}
                  <path d="M 7 20 L 13 20 L 10 24 Z" fill="#b45309" />
                  <circle cx="10" cy="24" r="1.2" fill="#78350f" />
                </g>

                {/* 6. EXTUSION SPARK OR LASER SPOT SINTER BEAM */}
                {isPrinting && (
                  <g>
                    {/* Laser melting filament spot line */}
                    <line 
                      x1={nozzleX} 
                      y1={nozzleY + 2} 
                      x2={nozzleX} 
                      y2={nozzleY + 4} 
                      stroke="#f59e0b" 
                      strokeWidth="2.5" 
                      strokeLinecap="round"
                    />
                    
                    {/* Sintering halos spark */}
                    <circle 
                      cx={nozzleX} 
                      cy={nozzleY + 3.8} 
                      r="6" 
                      fill="none" 
                      stroke="#f97316" 
                      strokeWidth="1" 
                      className="animate-ping" 
                    />
                    <circle 
                      cx={nozzleX} 
                      cy={nozzleY + 3.8} 
                      r="3.5" 
                      fill="#ef4444" 
                      opacity="0.8" 
                    />
                    <circle 
                      cx={nozzleX} 
                      cy={nozzleY + 3.8} 
                      r="1.2" 
                      fill="#fef08a" 
                    />
                  </g>
                )}

              </svg>
            </div>

            {/* Manual Layer progress Scrubbing Controller */}
            <div className="bg-slate-950/90 border border-slate-850 p-3 rounded-lg flex flex-col sm:flex-row items-center justify-between gap-3">
              <div className="flex-1 w-full space-y-1">
                <div className="flex items-center justify-between text-[11px] font-mono">
                  <span className="text-slate-400">手动推演固化进度 (Layer scrubber)</span>
                  <span className="text-emerald-400 font-bold">{printLayer} / 100 层膜</span>
                </div>
                <input
                  id="print-layer-scrub-slider"
                  type="range"
                  min="0"
                  max="100"
                  value={printLayer}
                  onChange={(e) => {
                    setPrintLayer(Number(e.target.value));
                    setIsPrinting(false); // Pause auto-play when user manually scrubs
                  }}
                  className="w-full h-1 bg-slate-900 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                />
              </div>

              {/* Reset layer */}
              <button
                id="btn-reset-print"
                onClick={() => {
                  setPrintLayer(0);
                  setIsPrinting(false);
                }}
                className="py-1 px-3 border border-slate-800 hover:border-slate-700 bg-slate-900/60 rounded text-[10px] text-slate-400 hover:text-white font-mono cursor-pointer transition-all self-end sm:self-auto"
              >
                复位
              </button>
            </div>
          </div>

          {/* COLUMN 3: Real-Time Slicing Logs & Zip Export Package */}
          <div className="lg:col-span-3 flex flex-col justify-between space-y-4">
            
            {/* CNC / G-code live console log display */}
            <div className="flex-1 flex flex-col justify-between">
              <span className="font-mono text-[9px] text-slate-500 uppercase tracking-widest block font-medium mb-1.5">G-code 刀轨物理数据流 (Printer Console)</span>
              
              <div className="bg-black/95 p-4 rounded-xl border border-slate-850 font-mono text-[10px] h-[160px] overflow-y-auto space-y-1 text-slate-300">
                <span className="text-red-500 font-bold block">📟 PRINTER CORE ACTIVE STREAM_</span>
                
                <div className="text-slate-500 leading-none mb-1.5 border-b border-slate-900 pb-1.5">
                  ID: aistudio_F1_3dp_v1.5<br />
                  COM_PORT: DEV_TTYUSB3000
                </div>

                {isPrinting ? (
                  <div className="space-y-1">
                    <div className="text-amber-400 select-all">{gcodeLine}</div>
                    <div className="text-emerald-500 animate-pulse text-[9px] text-left">» {materialProfile.name}固沉积中... 喷头温度: {materialProfile.temp}℃</div>
                  </div>
                ) : printLayer === 100 ? (
                  <div className="space-y-0.5">
                    <div className="text-emerald-400 text-left">✓ M104 S0 ; Extruder cooldown</div>
                    <div className="text-emerald-400 text-left">✓ M140 S0 ; Bed cooling down</div>
                    <div className="text-emerald-400 text-left">✓ M84 ; Shut off steppers</div>
                    <div className="text-emerald-500 font-bold mt-1.5 text-left">✓ [PRINTED 100%] 弹性均压膜已完全成固就绪！</div>
                  </div>
                ) : (
                  <div className="text-slate-600 italic select-none text-left">
                    等待接收 3D G-code 流数据... <br />
                    点击“启动 3D 逐层固化成膜”开始投料。
                  </div>
                )}
                
                {printLayer > 0 && printLayer < 100 && (
                  <div className="text-sky-400 text-[10px] pt-1 text-left">
                    [Z轴投影]: {( (printLayer / 100) * 38.5 ).toFixed(2)} / 38.50 mm
                  </div>
                )}
              </div>
            </div>

            {/* Combined export tool files button */}
            <div className="pt-2">
              {printLayer === 100 ? (
                <div className="p-3 bg-emerald-950/20 border border-emerald-500/30 rounded-xl space-y-3">
                  <div>
                    <div className="font-display font-medium text-xs text-white">3D 打印生产包已编译 OK!</div>
                    <p className="text-[10px] text-slate-500 font-mono mt-0.5 leading-snug text-left">
                      包含: F1_MEMB_TWIN_{activePresetId.toUpperCase()}.{exportFormat.toLowerCase()} 和 LCT-Mesh-V2 的完全成膜切片。
                    </p>
                  </div>

                  <button
                    id="btn-download-print-pkg"
                    onClick={() => alert(`[3D打印包导出成功] 车手 ${activePreset.driver} 专属的防震膜 3D 打印切片已成功打包。文件名称：F1_MEMB_S_TWIN_${activePresetId.toUpperCase()}.${exportFormat.toLowerCase()}`)}
                    className="w-full py-2 px-3 bg-emerald-500 hover:bg-emerald-400 text-slate-900 font-bold font-display text-xs rounded-lg shadow-md flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    下载 CNC 3D 生产固化 ZIP
                  </button>
                </div>
              ) : (
                <div className="p-3.5 bg-slate-950/40 border border-slate-850 rounded-xl text-center text-[10px] text-slate-500 font-mono">
                  📊 请将 3D 打印成膜进度拉到 100% 或自动打印完毕，以释放高精度生产制造 ZIP 包（含 CNC 切削及晶格 STL 点云模型）。
                </div>
              )}
            </div>
          </div>

        </div>
      </div>
      
    </div>
  );
}
