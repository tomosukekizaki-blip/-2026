import { GoogleGenAI, Type } from "@google/genai";
import { SurveyData, ProposalResult } from '../types';

export const generateProposal = async (data: SurveyData): Promise<ProposalResult> => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API Key is missing");
  }

  const ai = new GoogleGenAI({ apiKey });

  // 1. Generate Text Proposal
  const textPrompt = `
    あなたは株式会社NODEのCXコンサルタント兼Co-Marketingストラテジストです。
    
    【コンテキスト】
    ユーザーは「マーケティング＆テクノロジーフェア2026」の来場者です。
    あなたの目的は、来場者の「自社の強み」と「外部パートナーの強み」を掛け合わせた「共創（Co-Marketing）」企画を提案することです。
    
    【来場者プロフィール】
    - 業界: ${data.industry}
    - 所属部署: ${data.department}
    - 伸ばしたいKPI: ${data.kpi}
    - 会社の課題: ${data.challenge}
    - 会社の強み: ${data.strength}
    - 理想のパートナー像: ${data.idealPartner}

    【タスク】
    具体的で革新的、かつ実現可能性のある「共創ビジネス企画」を生成してください。
    特に、株式会社NODEが「CXコンサルティング」や「Co-Marketing支援」を通じてどのようにその実現をサポートできるかに焦点を当ててください。
    
    【出力要件 (JSON)】
    全ての項目は必ず**日本語**で出力してください。
    1. partnerType: 具体的なパートナーの業種・カテゴリ
    2. partnerExample: 架空の、しかし具体的でイメージしやすいパートナー名や説明
    3. conceptPrefix: 企画タイトルの前に付く短い修飾語 (例: 「AI共創型」「次世代」「データ駆動型」など。5文字以内)
    4. conceptTitle: 企画のメインタイトル。キャッチーで未来的。**conceptPrefixの内容は含めないこと**。
    5. conceptDescription: どのような顧客体験(CX)が生まれるか、2-3文の説明
    6. synergyLogic: なぜその組み合わせがうまくいくのかのロジック
    7. nodeRole: NODEがどのように支援するか (「CX戦略策定」「データ統合」「パートナーシップ管理」などのキーワードを含める)
  `;

  let proposal: ProposalResult;

  try {
    const textResponse = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: textPrompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            partnerType: { type: Type.STRING, description: "パートナーカテゴリ" },
            partnerExample: { type: Type.STRING, description: "パートナー例" },
            conceptPrefix: { type: Type.STRING, description: "タイトルの修飾語 (例: AI共創型)" },
            conceptTitle: { type: Type.STRING, description: "メインタイトル (修飾語を含まない)" },
            conceptDescription: { type: Type.STRING, description: "企画概要" },
            synergyLogic: { type: Type.STRING, description: "シナジー理由" },
            nodeRole: { type: Type.STRING, description: "NODEの役割" },
          },
          required: ["partnerType", "partnerExample", "conceptPrefix", "conceptTitle", "conceptDescription", "synergyLogic", "nodeRole"],
        },
      },
    });

    const text = textResponse.text;
    if (!text) {
        throw new Error("No response text from Gemini");
    }
    proposal = JSON.parse(text) as ProposalResult;

  } catch (error) {
    console.error("Gemini Text Error:", error);
    // Fallback
    proposal = {
      partnerType: "AIテクノロジープロバイダー",
      partnerExample: "グローバル生成AIプラットフォーム",
      conceptPrefix: "AI共創型",
      conceptTitle: "オートノマスCXエンジン",
      conceptDescription: "あなたのデータ資産と高度なAIエージェントを組み合わせ、自己進化する顧客体験を創出します。",
      synergyLogic: "保有データとパートナーの演算能力を掛け合わせることで、LTVを最大化します。",
      nodeRole: "NODEはCXアーキテクチャの設計とAI実装のロードマップ策定を支援します。"
    };
  }

  // 2. Generate Concept Image (Parallel if possible, but sequential here for simplicity/safety)
  try {
    const imagePrompt = `
      Futuristic abstract business concept art for a project titled "${proposal.conceptTitle}".
      Context: ${proposal.conceptDescription}.
      Style: High-tech, digital art, cyberpunk, glowing neon lines, professional, corporate innovation, cyan and dark blue color palette.
      No text in the image.
    `;

    const imageResponse = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: { parts: [{ text: imagePrompt }] },
      config: {
        imageConfig: {
          aspectRatio: "1:1",
        },
      },
    });

    for (const part of imageResponse.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        proposal.imageUrl = `data:image/png;base64,${part.inlineData.data}`;
        break;
      }
    }
  } catch (imageError) {
    console.warn("Gemini Image Error:", imageError);
    // Continue without image if generation fails
  }

  return proposal;
};