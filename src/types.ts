/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type CreativeType = "post" | "banner" | "infographic";

export interface GenerationSettings {
  temperature: number;
  topK: number;
  topP: number;
  rigidity: number; // 0 (creative) to 100 (rigid brand book compliance)
  aspectRatio: "1:1" | "16:9" | "9:16";
  model: "gemini-3.1-flash-lite-image" | "gemini-3.1-flash-image";
}

export interface Attachment {
  data: string; // base64
  mimeType: string;
  name: string;
}

export interface GeneratedImage {
  id: string;
  url: string; // Data URL or base64
  prompt: string;
  adaptedPrompt: string;
  type: CreativeType;
  createdAt: string;
  settings: GenerationSettings;
  hasAttachment: boolean;
  explanation?: string;
}
