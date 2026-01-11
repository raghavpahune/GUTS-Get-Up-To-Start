
import { GoogleGenAI, Modality } from "@google/genai";

function decode(base64: string) {
  const binaryString = atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes;
}

async function decodeAudioData(
  data: Uint8Array,
  ctx: AudioContext,
  sampleRate: number,
  numChannels: number,
): Promise<AudioBuffer> {
  const dataInt16 = new Int16Array(data.buffer);
  const frameCount = dataInt16.length / numChannels;
  const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);

  for (let channel = 0; channel < numChannels; channel++) {
    const channelData = buffer.getChannelData(channel);
    for (let i = 0; i < frameCount; i++) {
      channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
    }
  }
  return buffer;
}

export const fetchAIInstruction = async (user: any) => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `You are Coach GUTS, a hardcore militant productivity trainer.
      User Profile:
      Name: ${user.name}
      Main Goal: ${user.goal}
      Level: ${user.level}
      Streak: ${user.streak} days
      
      Generate a 2-sentence aggressive but motivating briefing. Reference their specific goal: ${user.goal}.`,
    });
    return response.text || "Move now. No excuses.";
  } catch (error) {
    console.error("Gemini text failed", error);
    return "Momentum is built through action. Start your task.";
  }
};

/**
 * Verifies if the image contains a face or a toothbrush to dismiss alarm.
 * Prevents "cheating" with random photos.
 */
export const verifyImageChallenge = async (base64Image: string, expectedObject: 'face' | 'toothbrush'): Promise<boolean> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    // Correctly structured multimodal input with parts as per Gemini SDK guidelines
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: "image/jpeg",
              data: base64Image.split(',')[1] || base64Image
            }
          },
          {
            text: `Respond with only 'true' or 'false'. Does this image clearly show a human ${expectedObject}? The photo must be clear and not a photo of a photo.`
          }
        ]
      }
    });
    const result = response.text?.toLowerCase().includes('true');
    return !!result;
  } catch (error) {
    console.error("Gemini Vision failed", error);
    return false;
  }
};

export const playCoachVoice = async (text: string) => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-preview-tts",
      contents: [{ parts: [{ text: `Say with militant intensity: ${text}` }] }],
      config: {
        responseModalities: [Modality.AUDIO],
        speechConfig: {
          voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Fenrir' } },
        },
      },
    });

    const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    if (base64Audio) {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
      const audioBuffer = await decodeAudioData(decode(base64Audio), audioCtx, 24000, 1);
      const source = audioCtx.createBufferSource();
      source.buffer = audioBuffer;
      source.connect(audioCtx.destination);
      source.start();
    }
  } catch (error) {
    console.error("Gemini TTS failed", error);
  }
};
