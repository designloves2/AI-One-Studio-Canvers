# Notice / 고지

**AI ONE Studio Canvers** is licensed under the **GNU General Public License v3.0 only** (see [LICENSE](LICENSE)).
이 프로젝트는 **GPL-3.0** 으로 배포됩니다.

Why GPL-3.0: this project talks to ComfyUI-TJ_NODE_STUDIO_ONE, which is distributed under GPL-3.0, and ports the LTX 2.5 Director
timeline format from it (derived from LTX-2.5-Director by CGlide, itself a fork of WhatDreamsCost's LTX Director, both GPL-3.0).

## Third-party
- ComfyUI-TJ_NODE_STUDIO_ONE / ComfyUI-TJ_NODE (designloves2) — GPL-3.0 / MIT, used through their HTTP API and node interfaces.
- `server-lib/cloud/` is copied from AI One Studio Web (designloves2); it ports the LLM and ComfyUI-compatible routes of ComfyUI-TJ_NODE_STUDIO_ONE (GPL-3.0), includes its Z-Image / Klein workflow templates (`data/workflows/`) and carries data files of ComfyUI-TJ_NODE (MIT, see `server-lib/cloud/data/LICENSE-TJ_NODE`).
- `src/refmod/` and `src/camera/` are ported from ComfyUI-TJ_NODE_STUDIO_ONE (GPL-3.0); each file names its source.
- LTX-2.5-Director (CGlide) and LTX Director (WhatDreamsCost) — GPL-3.0; timeline data format ported in `src/backend/ltxTimeline.ts`.
- Kandinsky ImageSR 2.0 (kandinskylab/kandinsky-image-sr, MIT) — used through the ComfyUI-KandinskySR nodes (https://github.com/PedroMarinhoDev/ComfyUI-KandinskySR, GPL-3.0); not included here.
- comfyui-krea2-efficient-edit (BenDLH, https://github.com/BenDLH/comfyui-krea2-efficient-edit, Apache-2.0) — used by the Krea 2 Region Edit card; not included here. It builds on comfyui-krea2edit and the Identity Edit LoRA by Conrad Locke. Thanks to both.
- TaoMate-RefVSR — used through the ComfyUI-TaoMate-RefVSR nodes (https://github.com/1Kynx/ComfyUI-TaoMate-RefVSR, Apache-2.0), an adaptation of https://github.com/TaoLiveAIGC/TaoMate-RefVSR; no code is copied. Models: https://huggingface.co/Denoche/ComfyUI-TaoMate-RefVSR (MiniMax H3 Community license), downloaded by the user.
- AnyFlow2 (NVIDIA) — the H3 Turbo option uses the nodes of https://github.com/NVlabs/AnyFlow (branch `anyflow2-comfyui`, Apache-2.0); no code is copied. LoRAs: https://huggingface.co/dc-ai/AnyFlow2-LoRA-Collections (Apache-2.0), downloaded by the user.
- CodecOPSD — https://github.com/Kiteretsu77/CodecOPSD and https://huggingface.co/HikariDawn/CodecOPSD-H3-Ref2VA. The code is free for research use; commercial use needs a license from the authors (LICENSE in that repository). For anything that involves money, such as monetized YouTube videos or videos made for sale, ask the authors first. The LoRA follows the MiniMax Community License. Neither bundled nor installed automatically: this app only calls its nodes `CodecOPSDRef2VAEncode` and `CodecOPSDLoRA` when the user has installed them.
- Face Refine — used through the nodes of https://github.com/Carasibana/ComfyUI-H3-FaceRefine (MIT) and https://github.com/AnniCodex/ComfyUI-H3-FaceRefine-Plus (MIT); no code is copied.
- Qwen Image 2.1 camera-angle LoRA — https://huggingface.co/gribbliest/qwen-image-2.1-qma-camera-angles (Apache-2.0), downloaded by the user.
- freavy (MIT) — the node-canvas interaction concept was studied; no code is copied.
- Libraries: React, @xyflow/react, zustand, Vite … under their own (MIT) licenses.

Ideogram 4.6: the graphs and screens in src/ideogram46 are copied from ComfyUI-TJ_NODE_STUDIO_ONE (GPL-3.0). The Ideogram 4.6 model weights are by Ideogram under the Ideogram 4.6 Non-Commercial license; they are not part of this repository.
