import fs from 'fs';
import path from 'path';
import { GoogleGenAI, Type, ThinkingLevel } from '@google/genai';
import { TOP_CLUBS, TOP_NATIONS } from '../src/data/teamsList.js';
import { AI_PRICING_TIERS, PricingTierId } from '../src/lib/pricingTiers.js';
import { KitType } from '../src/types.js';

export interface AnalyzeJerseyInput {
  frontImage?: string;
  backImage?: string;
  uploadsDir?: string;
  apiKey: string;
}

export interface AnalyzeJerseyResult {
  teamType: 'club' | 'nation';
  matchedTeamSlug: string;
  teamSlug: string;
  teamNameEn: string;
  teamNameKa: string;
  seasonOrYear: string;
  kitDesign: string;
  hasPlayerPrint: boolean;
  playerNameEn: string;
  playerNameKa: string;
  playerSlug: string;
  playerNumber: number;
  pricingTier: PricingTierId;
  price: number;
  kitType: KitType;
  sleeve: 'short' | 'long';
  titleKa: string;
  titleEn: string;
  descriptionKa: string;
  descriptionEn: string;
  confidenceNote: string;
}

const resolveImageToInlinePart = async (src?: string, uploadsDir?: string) => {
  if (!src || typeof src !== 'string' || !src.trim()) return null;
  const trimmed = src.trim();

  const dataMatch = trimmed.match(/^data:(image\/[a-zA-Z0-9.+-]+);base64,(.+)$/);
  if (dataMatch) {
    return {
      inlineData: {
        mimeType: dataMatch[1],
        data: dataMatch[2]
      }
    };
  }

  if (uploadsDir && trimmed.startsWith('/uploads/')) {
    const filename = path.basename(trimmed);
    const filepath = path.join(uploadsDir, filename);
    if (fs.existsSync(filepath)) {
      const ext = path.extname(filename).toLowerCase().replace('.', '');
      const mimeType = ext === 'png' ? 'image/png' : ext === 'webp' ? 'image/webp' : 'image/jpeg';
      const data = fs.readFileSync(filepath).toString('base64');
      return { inlineData: { mimeType, data } };
    }
  }

  if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) {
    try {
      const resp = await fetch(trimmed);
      if (!resp.ok) return null;
      const contentType = resp.headers.get('content-type') || 'image/jpeg';
      const buf = Buffer.from(await resp.arrayBuffer());
      return {
        inlineData: {
          mimeType: contentType.split(';')[0],
          data: buf.toString('base64')
        }
      };
    } catch {
      return null;
    }
  }

  return null;
};

const isTransientError = (err: unknown): boolean => {
  const msg = err instanceof Error ? err.message : String(err);
  return (
    msg.includes('503') ||
    msg.includes('UNAVAILABLE') ||
    msg.includes('429') ||
    msg.includes('RESOURCE_EXHAUSTED') ||
    msg.includes('high demand') ||
    msg.includes('temporarily')
  );
};

const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export async function analyzeJerseyPhotos(input: AnalyzeJerseyInput): Promise<AnalyzeJerseyResult> {
  const { frontImage, backImage, uploadsDir, apiKey } = input;
  const parts: Array<{ inlineData: { mimeType: string; data: string } } | { text: string }> = [];

  const frontPart = await resolveImageToInlinePart(frontImage, uploadsDir);
  const backPart = await resolveImageToInlinePart(backImage, uploadsDir);

  if (!frontPart && !backPart) {
    const err = new Error('Please upload at least one valid jersey photo (front or back).');
    (err as any).statusCode = 400;
    throw err;
  }

  if (frontPart) {
    parts.push({ text: 'Image 1 (FRONT of the jersey):' });
    parts.push(frontPart);
  }
  if (backPart) {
    parts.push({ text: 'Image 2 (BACK of the jersey):' });
    parts.push(backPart);
  }

  const clubsGuide = TOP_CLUBS.map(c => `${c.nameEn} (${c.nameKa})`).join(', ');
  const nationsGuide = TOP_NATIONS.map(n => `${n.nameEn} (${n.nameKa})`).join(', ');

  parts.push({
    text: `Analyze these football jersey photos for our store FUT Universe Tbilisi.
Identify:
1. Whether this is a club or national team jersey ('club' or 'nation').
   Prefer exact canonical English & Georgian names from these lists if it matches:
   Clubs: ${clubsGuide}
   Nations: ${nationsGuide}
   If not in those lists, provide the standard English name and accurate Georgian translation.
2. Season or year (e.g., "2025/26", "2026", "2006", "1998/99") and kitDesign ('Home', 'Away', 'Third', or 'Goalkeeper').
3. Back print: Look closely at the back photo.
   - Set hasPlayerPrint = true ONLY if there is an actual printed player name and/or squad number on the back.
   - If the back has NO printed player name and NO number (blank back), or if you cannot clearly see a back print, set hasPlayerPrint = false, playerNameEn = "", playerNameKa = "", playerNumber = 0.
   - Do NOT invent or guess a star player when the back is blank.
4. Choose STRICTLY ONE pricingTier from these 4 options based on sleeve length (short vs long sleeves) and era/style (Retro classic/vintage vs modern Fan Version):
   - "fan_short_55": Modern Fan Version with SHORT sleeves (55 GEL)
   - "fan_long_67": Modern Fan Version with LONG sleeves (67 GEL)
   - "retro_short_67": Retro / vintage classic jersey with SHORT sleeves (67 GEL)
   - "retro_long_75": Retro / vintage classic jersey with LONG sleeves (75 GEL)
   Never suggest any other price or tier outside these 4 options.
5. Generate clean titles and short 1-sentence descriptions in both Georgian and English:
   - If hasPlayerPrint is true:
     titleKa: "<Georgian Player Name> (<English Player Name>) — <Team> <Season/Year> <kitDesign>"
     titleEn: "<English Player Name> — <Team> <Season/Year> <kitDesign>"
   - If hasPlayerPrint is false (blank back):
     titleKa: "<Georgian Team> (<English Team>) — <kitDesign> <Season/Year>"
     titleEn: "<English Team> — <kitDesign> Kit <Season/Year>"
6. Provide a short 1-sentence confidenceNote explaining the crest/sponsor/collar/sleeve/print clues observed.`
  });

  const ai = new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build'
      }
    }
  });

  const responseSchema = {
    type: Type.OBJECT,
    properties: {
      teamType: { type: Type.STRING, enum: ['club', 'nation'] },
      teamNameEn: { type: Type.STRING },
      teamNameKa: { type: Type.STRING },
      seasonOrYear: { type: Type.STRING },
      kitDesign: { type: Type.STRING, enum: ['Home', 'Away', 'Third', 'Goalkeeper'] },
      hasPlayerPrint: { type: Type.BOOLEAN },
      playerNameEn: { type: Type.STRING },
      playerNameKa: { type: Type.STRING },
      playerNumber: { type: Type.INTEGER },
      pricingTier: {
        type: Type.STRING,
        enum: ['fan_short_55', 'fan_long_67', 'retro_short_67', 'retro_long_75']
      },
      titleKa: { type: Type.STRING },
      titleEn: { type: Type.STRING },
      descriptionKa: { type: Type.STRING },
      descriptionEn: { type: Type.STRING },
      confidenceNote: { type: Type.STRING }
    },
    required: [
      'teamType',
      'teamNameEn',
      'teamNameKa',
      'seasonOrYear',
      'kitDesign',
      'hasPlayerPrint',
      'playerNameEn',
      'playerNameKa',
      'playerNumber',
      'pricingTier',
      'titleKa',
      'titleEn',
      'descriptionKa',
      'descriptionEn',
      'confidenceNote'
    ]
  };

  const attempts: Array<{ model: string; useThinkingLow: boolean; delayMs: number }> = [
    { model: 'gemini-4-hydrogen', useThinkingLow: true, delayMs: 0 },
    { model: 'gemini-4-hydrogen', useThinkingLow: true, delayMs: 900 },
    { model: 'gemini-3.1-flash-lite', useThinkingLow: false, delayMs: 500 }
  ];

  let response: any = null;
  let lastError: unknown = null;

  for (const attempt of attempts) {
    if (attempt.delayMs > 0) {
      await sleep(attempt.delayMs);
    }
    try {
      response = await ai.models.generateContent({
        model: attempt.model,
        contents: { parts },
        config: {
          ...(attempt.useThinkingLow ? { thinkingConfig: { thinkingLevel: ThinkingLevel.LOW } } : {}),
          responseMimeType: 'application/json',
          responseSchema
        }
      });
      break;
    } catch (err) {
      lastError = err;
      if (!isTransientError(err)) {
        throw err;
      }
    }
  }

  if (!response) {
    throw lastError instanceof Error ? lastError : new Error('AI service temporarily unavailable.');
  }

  const rawText = (response.text ?? '{}').trim();
  const parsed = JSON.parse(rawText);

  const tierKey: PricingTierId =
    parsed.pricingTier && parsed.pricingTier in AI_PRICING_TIERS
      ? (parsed.pricingTier as PricingTierId)
      : 'fan_short_55';
  const tier = AI_PRICING_TIERS[tierKey];

  const teamType: 'club' | 'nation' = parsed.teamType === 'nation' ? 'nation' : 'club';
  const teamList = teamType === 'nation' ? TOP_NATIONS : TOP_CLUBS;
  const needle = String(parsed.teamNameEn || '').toLowerCase().trim();
  const matchedTeam = teamList.find(t =>
    t.nameEn.toLowerCase() === needle ||
    t.slug === needle.replace(/\s+/g, '-') ||
    t.nameEn.toLowerCase().includes(needle) ||
    needle.includes(t.nameEn.toLowerCase().replace(/\s*(fc|cf|sc|bc|ssc|as|sl|afc)\s*/gi, '').trim())
  );

  const finalTeamEn = matchedTeam ? matchedTeam.nameEn : (String(parsed.teamNameEn || '').trim() || 'Football Club');
  const finalTeamKa = matchedTeam ? matchedTeam.nameKa : (String(parsed.teamNameKa || '').trim() || finalTeamEn);
  const finalTeamSlug = matchedTeam ? matchedTeam.slug : finalTeamEn.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

  const hasPlayer = Boolean(parsed.hasPlayerPrint) && Boolean(String(parsed.playerNameEn || '').trim() || Number(parsed.playerNumber) > 0);
  const playerNameEn = hasPlayer ? String(parsed.playerNameEn || '').trim() : '';
  const playerNameKa = hasPlayer ? (String(parsed.playerNameKa || '').trim() || playerNameEn) : '';
  const playerNumber = hasPlayer ? Math.max(0, Number(parsed.playerNumber) || 0) : 0;
  const playerSlug = hasPlayer && playerNameEn
    ? playerNameEn.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
    : '';

  const season = String(parsed.seasonOrYear || '2025/26').trim();
  const kitDesign = String(parsed.kitDesign || 'Home').trim();

  const titleKa = hasPlayer
    ? (String(parsed.titleKa || '').trim() || `${playerNameKa} (${playerNameEn}) — ${finalTeamKa} ${season} ${kitDesign}`)
    : `${finalTeamKa} (${finalTeamEn}) — ${kitDesign} ${season}`;

  const titleEn = hasPlayer
    ? (String(parsed.titleEn || '').trim() || `${playerNameEn} — ${finalTeamEn} ${season} ${kitDesign}`)
    : `${finalTeamEn} — ${kitDesign} Kit ${season}`;

  return {
    teamType,
    matchedTeamSlug: matchedTeam ? matchedTeam.slug : 'custom',
    teamSlug: finalTeamSlug,
    teamNameEn: finalTeamEn,
    teamNameKa: finalTeamKa,
    seasonOrYear: season,
    kitDesign,
    hasPlayerPrint: hasPlayer,
    playerNameEn,
    playerNameKa,
    playerSlug,
    playerNumber,
    pricingTier: tier.id,
    price: tier.price,
    kitType: tier.kitType,
    sleeve: tier.sleeve,
    titleKa,
    titleEn,
    descriptionKa: String(parsed.descriptionKa || '').trim() || `${titleKa} | 💰 ${tier.price}₾ | 📏 L`,
    descriptionEn: String(parsed.descriptionEn || '').trim() || `${titleEn} | ${tier.price} GEL | Size L`,
    confidenceNote: String(parsed.confidenceNote || '').trim()
  };
}
