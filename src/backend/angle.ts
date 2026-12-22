// Camera Angle card (node ANGLE mode of Qwen 2511 and Qwen Image 2.1): the camera sentence and the LoRA saved in One Studio.
import { getJson } from './http';
import { FAMILIES } from './studio';
import type { Primitive } from '../types';

const n = (v: Primitive | undefined, d: number) => (v === undefined || v === '' || !Number.isFinite(Number(v)) ? d : Number(v));
export const angleOf = (p: Record<string, Primitive>) => ({ h: n(p.angle_h, 0), v: n(p.angle_v, 0), z: n(p.angle_zoom, 5) });

/** node buildAnglePrompt; Qwen Image 2.1's LoRA has no trigger word */
export function anglePrompt(p: Record<string, Primitive>, family: string): string {
  const { h, v, z } = angleOf(p);
  const az = ['front view', 'front-right quarter view', 'right side view', 'back-right quarter view', 'back view', 'back-left quarter view', 'left side view', 'front-left quarter view'][Math.round((((h % 360) + 360) % 360) / 45) % 8];
  const elev = v < -15 ? 'low-angle shot' : v < 15 ? 'eye-level shot' : v < 45 ? 'elevated shot' : 'high-angle shot';
  return `${family === 'qwen21' ? '' : '<sks> '}${az} ${elev} ${z < 4 ? 'close-up' : z < 7 ? 'medium shot' : 'wide shot'}`;
}

/** the Qwen Image 2.1 angle LoRA picked in One Studio's settings, used when the card has none */
export async function savedAngleLora(): Promise<{ name: string; strength: number } | null> {
  const c = await getJson<{ angle_lora_model?: string; angle_lora_strength?: number }>(`${FAMILIES.qwen21.prefix}/config`).catch(() => null);
  const name = c?.angle_lora_model;
  return name && name !== 'none' ? { name, strength: Number(c?.angle_lora_strength ?? 1) } : null;
}
