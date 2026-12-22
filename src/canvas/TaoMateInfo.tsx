// The lines under the TaoMate-RefVSR settings (STUDIO_ONE v1.99.0): the picked files, what the upscale costs, and what is missing.
import { useEffect, useState } from 'react';
import { getJson } from '../backend/http';
import { useInstall } from '../backend/installNeed';
import { TAOMATE_NODES } from '../backend/post';
import { useT } from '../i18n';

export const TAO_CHANGED = 'canvers:tao-models';

export function TaoMateInfo() {
  const T = useT();
  const missing = useInstall((s) => s.missing);
  const [cfg, setCfg] = useState<Record<string, string>>({});
  useEffect(() => {
    const read = () => void getJson<Record<string, string>>('/minimax_h3_one/config').then(setCfg).catch(() => undefined);
    read(); window.addEventListener(TAO_CHANGED, read);
    return () => window.removeEventListener(TAO_CHANGED, read);
  }, []);
  const line = (label: string, v?: string) => <div key={label} className="tao-pick" title={v}><b>{label}</b> {v && v !== 'none' ? v.split(/[\\/]/).pop() : T('not picked — Settings → Video models → MiniMax H3')}</div>;
  return (
    <div className="tao-info">
      {line('Model', cfg.tao_unet)}{line('LoRA', cfg.tao_lora)}{line('Upsampler', cfg.tao_upsampler)}
      <p>{T('Slow: 7–14 minutes for a 10 s clip to 2.0 MP on a 16GB card. Colors and contrast get deeper, a white background can turn yellowish, and small logos or makeup can change.')}</p>
      {TAOMATE_NODES.some((n) => missing.has(n)) && <p className="sw-warn">{T('⚠ ComfyUI-TaoMate-RefVSR is not installed — install it and restart ComfyUI.')}</p>}
    </div>
  );
}
