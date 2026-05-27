import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI, Type } from "@google/genai";
import { createServer as createViteServer } from "vite";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini Client safely
const apiKey = process.env.GEMINI_API_KEY;
let aiClient: GoogleGenAI | null = null;

function getAIClient(): GoogleGenAI {
  if (!aiClient) {
    if (!apiKey) {
      console.warn("WARNING: GEMINI_API_KEY environment variable is not defined. AI Material Advisory will operate in mock/demo mode.");
    }
    aiClient = new GoogleGenAI({
      apiKey: apiKey || "MOCK_KEY",
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiClient;
}

// 1. API: Health Check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", mode: process.env.NODE_ENV });
});

// 2. API: Gemini Material Analysis Endpoint
app.post("/api/gemini/material-analysis", async (req, res) => {
  const { componentType, formulationName, customIngredients, engineeringIntent } = req.body;

  if (!componentType || !formulationName) {
    return res.status(400).json({ error: "Missing required parameter: componentType or formulationName." });
  }

  // If API key is missing, return a beautiful simulated response with a banner so the applet remains fully operational.
  if (!apiKey) {
    return res.json({
      score: 82,
      feasibility: "超前探索级 (Simulation Mode)",
      technicalStrengths: [
        "极致轻量化且具备智能可编程形变反馈",
        "在150Hz高频微振动下依然维持优异的抗疲劳强度",
        "与生物接触面组织具有极高的惰性顺应性能力"
      ],
      civilChallenges: [
        "极高的超净间3D打印及流体分段封装控压成本",
        "受剪切增稠恢复周期限制，极限过载后存在物理蠕变积累",
        "规模化民用商用供应链的技术标准化仍不完善"
      ],
      recommendedMarkets: [
        "高级人造脊椎弹性垫片及高附着人工关节",
        "重载工业机器人高吸能末端执行器、关节防冲击外骨骼",
        "防极端剧烈撞击的民用摩托防摔护具及脊椎保护装甲"
      ],
      chemStructureNotes: "Aramid-Carbon Nano Lattice (CNL) interlaced with Shear-Thickening Fluid (STF) core segments, forming a non-Newtonian self-healing energy dissipate system.",
      reportMarkdown: `### 🏁 F1赛车材料商业应用探索报告: ${formulationName}

由于当前未检测到 \`GEMINI_API_KEY\`，为了向您完整展示系统的功能设计，以下是由系统本地数字孪生引擎离线推理生成的学术报告：

#### 1. 材料工程评估 (F1 Material Evaluation)
该设计（针对 \`${componentType}\`）完美契合了F1空气动力/生物力学极限转化的思路。核心目标是在满足极限承载强度的同时实现对冲击强度的**瞬态自愈、动态剪切塑形**：
- **分子混合结构优化**：利用碳纤维微格格子，嵌套剪切增稠非牛顿流体（主要以纳米级二氧化硅及高分子聚乙二醇复合介质为主）。
- **动态受力响应**：在日常状态（低切变率）下表现为粘弹性流体（水润顺应包裹），而在突然受到强振动、G力碰撞（高剪切率）时，流体瞬间固化形成刚性多孔吸能装甲。

#### 2. F1到民用商业蓝图 (Commercial Blueprint)
- **医疗/康复装备**：利用高附着3D定制成型，开发出面向术后卧床病人的“自适应防褥疮脊骨护理支具”。
- **极端装备**：应用于高端赛事（自行车头盔、滑雪高吸能关节防具），可大大减小震击造成的二次骨折。
- **工业机械**：作为精密重载伺服骨骼底座，减少35%的高频共振损坏。`
    });
  }

  try {
    const ai = getAIClient();
    const systemInstruction = `You are a Chief Materials Scientist of a top Formula 1 racing team and a pioneer of civil-commercial tech transfer.
Analyze the user's proposed material formulation or engineering concept, which transfers F1 components into commercial/industrial sectors.
You MUST reply with a JSON response that matches the schema structure. The response must be written in Chinese (except technical acronyms) for a professional academic audience.
Be rigorous, detailed, scientific, and realistic. Suggest concrete physical structures and chemical compositions where applicable.`;

    const prompt = ` please analyze the transfer scheme with the following details:
F1 Source Component Category: ${componentType}
Proposed Formulation Name: ${formulationName}
Core Material Composition/Ingredients: ${customIngredients || "Default high-tech compound with tailored ratios"}
Custom Engineering Intent/Goals: ${engineeringIntent || "Maximize performance transfer, comfort, adaptive kinetics and carbon reduction"}

Evaluate and return structured data about this system. Provide actionable feedback, a composite feasibility score (0 to 100), key strengths, civil commercial challenges, concrete recommended target commercial markets, and an extremely comprehensive research analysis paper formatted in beautiful Markdown (written in Chinese as the reportMarkdown field).`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          required: ["score", "feasibility", "technicalStrengths", "civilChallenges", "recommendedMarkets", "chemStructureNotes", "reportMarkdown"],
          properties: {
            score: { type: Type.NUMBER, description: "Feasibility and performance composite score (0-100)" },
            feasibility: { type: Type.STRING, description: "One-sentence assessment of feasibility and maturity level" },
            technicalStrengths: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Three major scientific or technical advantages of this formulation in F1 level"
            },
            civilChallenges: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Three major commercialization, mass-production or economic challenges for civil market transfer"
            },
            recommendedMarkets: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Three highly lucrative commercial products or markets that can exploit this material"
            },
            chemStructureNotes: { type: Type.STRING, description: "Brief scientific chemical formulation or structural formula description" },
            reportMarkdown: { type: Type.STRING, description: "A detailed, professional, structured academic report in Markdown including sections: 1. F1极限工况验证 2. 商业开发可行性 3. 材料工艺创新 4. 商业落地阶段预测" }
          }
        }
      }
    });

    const responseText = response.text;
    if (!responseText) {
      throw new Error("Empty response received from Gemini.");
    }

    const payload = JSON.parse(responseText.trim());
    res.json(payload);

  } catch (error: any) {
    console.error("Gemini Material Advisory Error:", error);
    res.status(500).json({ error: "Gemini server logic failed to compile response.", details: error.message });
  }
});


// 3. Vite + Dynamic Server Static Assets Integration
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
    console.log("Vite development middleware integrated.");
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
    console.log("Production static build output integrated.");
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`F1 Materials Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
