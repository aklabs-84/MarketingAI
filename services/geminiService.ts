import { GoogleGenAI, Type } from "@google/genai";
import type { BusinessProfile, ContentType, Template } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

export const generateMarketingContent = async (
  profile: BusinessProfile,
  contentType: ContentType,
  template: Template,
  request: string
): Promise<{ marketingText: string; imagePrompts: string[]; photoSuggestions: string[]; }> => {
  if (!process.env.API_KEY) {
    console.error("API key is missing.");
    return {
        marketingText: "API 키가 설정되지 않았습니다. 관리자에게 문의하세요.",
        imagePrompts: [],
        photoSuggestions: []
    };
  }

  const prompt = `
    당신은 대한민국 소상공인을 위한 전문 마케팅 콘텐츠 크리에이터입니다. 다음 정보를 바탕으로, 사용자의 요청에 맞춰 마케팅 텍스트와 그에 어울리는 이미지 아이디어를 생성해주세요.

    **비즈니스 정보:**
    - 상호명: ${profile.name || '입력되지 않음'}
    - 업종: ${profile.industry || '입력되지 않음'}
    - 주력 상품/서비스: ${profile.products || '입력되지 않음'}
    - 타겟 고객: ${profile.targetAudience || '입력되지 않음'}
    - 비즈니스 특징: ${profile.features.length > 0 ? profile.features.join(', ') : '입력되지 않음'}

    **콘텐츠 생성 요청:**
    - 콘텐츠 종류: ${contentType}
    - 콘텐츠 주제/템플릿: ${template}
    - 사용자의 추가 요청사항: "${request}"

    **생성 규칙:**
    1.  **마케팅 텍스트 (marketingText):**
        - 위 정보를 종합하여, 바로 사용할 수 있는 완성도 높은 마케팅 콘텐츠를 작성합니다.
        - ${contentType} 형식에 맞게, 친근하고 매력적인 톤앤매너로 작성합니다.
        - 글의 흐름에 맞게 이미지가 들어가면 좋을 위치에 **[이미지 1]**, **[이미지 2]** 와 같은 플레이스홀더를 반드시 2개 이상 포함해주세요.
        - 블로그의 경우 제목을 포함하고, 인스타그램의 경우 해시태그를 5개 이상 포함해주세요.
    2.  **AI 이미지 생성 프롬프트 (imagePrompts):**
        - 위 marketingText에 포함된 **[이미지 N]** 플레이스홀더의 수와 정확히 일치하는 개수의 AI 이미지 생성 프롬프트를 생성합니다.
        - 각 프롬프트는 해당 이미지가 들어갈 문맥과 가장 잘 어울려야 합니다.
        - AI 이미지 생성 모델(Midjourney, DALL-E 등)이 이해할 수 있도록, 상세하고 구체적인 **영어**로 작성합니다. (예: photorealistic, 4k, cinematic lighting 등 스타일 포함)
        - 결과는 반드시 문자열 배열(Array of strings) 형태로 반환합니다.
    3.  **사진 촬영/업로드 제안 (photoSuggestions):**
        - 위 marketingText에 포함된 **[이미지 N]** 플레이스홀더의 수와 정확히 일치하는 개수의 사진 촬영 아이디어를 생성합니다.
        - 사용자가 직접 사진을 찍거나 기존 사진을 사용할 경우를 대비하여, 어떤 사진이 좋을지 구체적인 아이디어를 제안합니다.
        - 결과는 반드시 문자열 배열(Array of strings) 형태로 반환합니다.
  `;

  try {
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
            responseMimeType: "application/json",
            responseSchema: {
                type: Type.OBJECT,
                properties: {
                    marketingText: { type: Type.STRING, description: "생성된 마케팅 콘텐츠 텍스트. [이미지 N] 플레이스홀더 포함." },
                    imagePrompts: { 
                        type: Type.ARRAY, 
                        items: { type: Type.STRING },
                        description: "각 [이미지 N]에 해당하는 AI 이미지 생성을 위한 상세한 영어 프롬프트 배열" 
                    },
                    photoSuggestions: { 
                        type: Type.ARRAY, 
                        items: { type: Type.STRING },
                        description: "각 [이미지 N]에 해당하는 사진 촬영/업로드 아이디어 배열"
                    },
                },
                required: ["marketingText", "imagePrompts", "photoSuggestions"]
            }
        }
    });
    
    const result = JSON.parse(response.text);
    return result;

  } catch (error) {
    console.error("Error generating content with Gemini API:", error);
    return {
        marketingText: "콘텐츠 생성 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요. 생성된 텍스트에 이미지 플레이스홀더가 포함되지 않았을 수 있습니다.",
        imagePrompts: ["오류가 발생하여 이미지 프롬프트를 생성할 수 없습니다."],
        photoSuggestions: ["오류가 발생하여 사진 촬영 제안을 생성할 수 없습니다."]
    };
  }
};