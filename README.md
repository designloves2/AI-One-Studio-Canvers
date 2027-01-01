# AI ONE Studio Canvers

카드를 선으로 이어 이미지·영상·음악을 만드는 웹 화면(프론트엔드)입니다. 화면은 **디렉터 · 캔버스 · 심플** 세 가지 모드가 있습니다.
**생성·LLM 같은 실제 작업은 전부 [ComfyUI-TJ_NODE_STUDIO_ONE](https://github.com/designloves2/ComfyUI-TJ_NODE_STUDIO_ONE) 가 설치된 ComfyUI(백엔드 API)** 가 처리하고,
LLM 4가지 방식은 [ComfyUI-TJ_NODE](https://github.com/designloves2/ComfyUI-TJ_NODE) 의 `LLM (TJ)` 노드와 동일합니다.

> 캔버스 구조는 [freavy](https://github.com/FrameDeptCo/freavy)(MIT)의 개념을 분석해 **코드 복사 없이 새로 구현**했습니다.

## 실행 방법 (3단계)

1. ComfyUI에 `ComfyUI-TJ_NODE_STUDIO_ONE`, `ComfyUI-TJ_NODE` 를 설치하고 ComfyUI를 켭니다 (기본 주소 `127.0.0.1:8188`).
2. (모델 다운로드를 쓰려면 `set COMFY_DIR=C:\ComfyUI\ComfyUI` 처럼 ComfyUI 폴더를 지정) 이 폴더에서 **`start.bat`** (Windows) 또는 `./start.sh` (Mac/Linux) 를 실행합니다.
   - 처음 한 번은 Node.js(18 이상)가 필요합니다. 패키지 설치와 빌드는 자동입니다.
   - ComfyUI 주소가 다르면 `COMFY_URL` 환경변수로 지정: `set COMFY_URL=http://192.168.0.10:8188`
3. 브라우저에서 **http://127.0.0.1:8765** 를 엽니다(포트 8765).

왼쪽 **모델** 탭에서 연결·모델·필수 커스텀 노드가 갖춰졌는지 한눈에 확인할 수 있습니다.

## 데스크톱 앱 (Windows · macOS)

브라우저 대신 **독립 창 앱**으로 쓸 수 있습니다. 위의 `start.bat` 실행 방식도 그대로 쓸 수 있습니다. 받는 곳: [Releases](https://github.com/designloves2/AI-One-Studio-Canvers/releases)

| | Windows 앱 | macOS 앱 |
|---|---|---|
| 릴리즈 태그 | `v2.x` (예: `v2.70.0`) | `mac-vX.Y.Z` (예: `mac-v1.0.2`) |
| 받을 파일 | `Canvers_<버전>_windows-x64.zip` (압축을 풀고 `canvers.exe` 실행, 설치 불필요) · 설치형 `Canvers_<버전>_x64-setup.exe` | `Canvers_<버전>_macos.dmg` (열어서 응용 프로그램 폴더로 끌어 넣기) |
| 만든 방식 | Rust([Tauri](https://tauri.app)) 껍데기 + 앱 안에 Node 서버 포함 | Xcode 프로젝트(`macos/`, Swift + WKWebView) |
| 연결 | **이 PC(로컬)** 또는 **다른 곳(원격)** 을 처음에 고름 | **원격 전용** — Canvers 서버 주소만 입력 |
| 자동 업데이트 | 켤 때 확인 → "지금 설치할까요?" → 자동 설치·재시작 | 켤 때 확인 → 새 버전이 있으면 내려받기 안내(받은 앱을 응용 프로그램 폴더에 덮어 넣기) |
| 작업물 저장 | `%APPDATA%\cloud.tjtj.canvers\` (앱을 지워도 남음) | 서버(Windows PC)에 저장되므로 맥에는 따로 저장하지 않음 |
| 언어 | 설정에서 고른 언어 → 없으면 시스템 언어(한글이면 한글, 아니면 영어) | 같음 |
| 서명 | 코드 서명 없음(처음 실행 시 SmartScreen "추가 정보 → 실행") | 공증 전: 처음 실행은 **우클릭 → 열기** |

**연결하는 법**
- **Windows, 같은 PC에서 ComfyUI 를 켜 둔 경우**: 첫 화면에서 *이 PC (로컬)* 을 누르면 끝입니다.
- **Windows, 다른 PC·도메인·Cloudflare 터널**: *다른 곳 (원격)* 을 눌러 주소(도메인·터널·`IP:포트`)를 넣으면 ① Canvers 서버인지 ② ComfyUI 인지 자동으로 알아봅니다. 로그인(Cloudflare Access)이 필요한 주소는 앱 창 안에서 로그인하고, 로그인 상태는 기억됩니다. 로그인 없이 쓰는 ComfyUI 는 *서비스 토큰*(Client ID/Secret)도 넣을 수 있습니다.
- **macOS**: 앱을 켜면 서버 주소를 묻습니다(예: `canvers.tjnode.cloud`). 로그인이 필요하면 창 안에서 로그인합니다. 주소를 바꾸려면 메뉴의 **연결 설정…**(`⇧⌘K`). 파일을 내려받으면 `~/Downloads` 에 저장됩니다.
- 두 앱 모두 창은 **하나**만 열립니다(로그인 팝업이나 새 창 링크도 지금 창에서 열림). Windows 앱에서는 화면 왼쪽 아래 작은 **⇄** 버튼이나 `Ctrl+Shift+K` 로 연결 화면에 돌아갑니다.

**Windows 앱을 직접 만들려면** (개발자용): `npm run app:build` — Rust, Windows SDK(`rc.exe`), 업데이트 서명 키가 필요합니다. 만드는 법·함정은 [docs/DESKTOP_APP.md](docs/DESKTOP_APP.md), macOS 작업 명세는 [docs/DESKTOP_APP_MACOS.md](docs/DESKTOP_APP_MACOS.md), 두 PC 사이 인수인계는 [docs/MAC_HANDOFF.md](docs/MAC_HANDOFF.md).

## 사용법

| 동작 | 방법 |
|---|---|
| 노드 추가 | 빈 곳 더블클릭 또는 `Tab` → 검색 후 Enter. 왼쪽 **노드** 탭에서 끌어다 놓기도 가능 |
| 연결 | 오른쪽 점을 끌어 다른 노드의 왼쪽 점에 연결 (타입이 같은 색끼리) |
| 실행 | 노드의 ▶ (앞단 노드가 비어 있으면 자동으로 먼저 실행), 아래 **전체 실행** |
| 이미지 불러오기 | 파일을 캔버스에 끌어다 놓기 / 붙여넣기(Ctrl+V) / 가져오기 노드 |
| 결과 크게 보기 | 결과 이미지 더블클릭 (휠=확대, 드래그=이동, ←/→=이전/다음 결과) |
| 저장 / 열기 | 왼쪽 **프로젝트** 메뉴에서 열기 · 새로 만들기 · 복제 · 내보내기/가져오기 · 삭제. 한 프로젝트에 디렉터 · 캔버스 · 심플 작업이 함께 들어 있고, 여러 프로젝트를 맨 위 탭으로 열어 둘 수 있습니다. 상단 **저장됨/저장 안 됨** 표시(누르면 저장, Ctrl+S). 이미지·영상 결과도 함께 저장되고, 새로고침해도 유지(생성 중이던 작업은 끝나면 이어서 붙음) |
| 카드 중지 | 실행 중인 카드의 ■ — 그 카드의 작업만 취소(큐 고유 ID) |
| 심플 모드 | 상단 **심플** — 프롬프트 입력 → 생성 (대화 말풍선 화면, 결과 클릭 시 확대) |
| 디렉터 모드 | 상단 **디렉터** — 채팅으로 작품을 지시 (아래 [디렉터 모드](#director)) |
| 메모리 비우기 | 맨 위 줄의 🗑 — 모든 모델을 VRAM·RAM에서 내리고 ComfyUI 캐시를 비운 뒤 전후 사용량을 알려 줍니다. 생성 중에 누르면 그 작업이 끝난 뒤 비웁니다. ComfyUI가 연결되지 않으면 눌리지 않습니다 |

## LLM 설정 (설정 → LLM)

`LLM (TJ)`, `프롬프트 강화`, `이미지 설명` 노드와 심플 모드의 ✨는 여기서 고른 방식을 씁니다. 브리프 · 이미지 설명 · 라이브 캔버스 · 디렉터 · 번역마다 따로 고르거나 다른 메뉴의 설정을 따라가게 할 수 있습니다.

1. **로컬 GGUF (llama.cpp)** — ComfyUI 안에서 .gguf 모델 실행
2. **ComfyUI TextGenerate** — ComfyUI 자체 텍스트 인코더 LLM(예: Gemma)
3. **OpenRouter** — 클라우드 모델 (키는 서버에 저장, 화면엔 마스킹 표시)
4. **Connect Custom** — LM Studio · Ollama · llama.cpp 서버 등 OpenAI 호환 주소 (키는 서버 메모리에만 보관)

설정은 서버에 저장되어 브라우저를 바꿔도 같습니다. `Test` 버튼으로 바로 확인하세요.

**생각 모드(Thinking)**: 스위치 하나가 모든 LLM 호출(강화 · 수정 · 이미지 설명 · 라이브 캔버스 · 디렉터 · 번역)에 적용됩니다. 기본은 꺼짐(바로 답함)이고, 켜면 먼저 생각한 뒤 답해 느려지고 출력 토큰이 더 필요합니다. 원노드와 같은 값을 쓰며(STUDIO_ONE v1.101.0 이상), 생각을 끌 수 없는 모델도 있습니다. 켤 때는 고른 모델이 제공하는 단계(예: low · high · xhigh)도 고를 수 있습니다(STUDIO_ONE v1.102.7 이상). 단계는 모델마다 다르고, 그 단계가 없는 모델은 자기 기본값을 씁니다.

**번역 LLM**: 원노드와 같은 설정을 씁니다. 한쪽에서 저장하면 다른 쪽에도 바로 반영되고, 저장하지 않은 값은 새로고침하면 사라집니다. "같게 사용"으로 두면 고른 메뉴의 LLM 으로 번역하고 공용 설정은 바꾸지 않습니다.

**Basalt LLM 서버(GPU 비우기)**: 이 PC 에서 로컬 LLM 서버 Basalt 를 쓸 때만 생각 모드 바로 아래에 보이는 설정입니다(기본 꺼짐, 원노드와 같은 값, STUDIO_ONE v1.102.3 이상). 켜 두면 생성이나 다른 로컬 LLM 을 쓰기 직전에 Basalt 가 GPU 를 비우고, 마지막 작업이 끝나고 1분 뒤 다시 올라옵니다. 그동안에도 다른 프로그램은 Basalt 를 쓸 수 있고, 그때는 모델이 바로 올라와 GPU 메모리를 작업과 나눠 씁니다. RunningHub·OpenRouter 작업으로는 내려가지 않습니다. 내려가 있는 동안 화면 아래에 상태 줄(`💤 Basalt · …`)이 나옵니다(STUDIO_ONE v1.102.5 이상).

> **생성 중에는 OpenRouter 만 바로 실행됩니다.** 1~2, 4번(로컬)은 ComfyUI 가 이미지/영상을 만드는 동안 같이 돌리면 생성이 실패하고 ComfyUI 가 종료될 수 있어서, 앱이 **생성이 끝날 때까지 대기**시키고 이유를 노란 글씨로 알려 줍니다(라이브 캔버스는 채팅 안, 그 밖은 캔버스 하단 툴바 위). 로컬 LLM 요청은 한 번에 하나씩 차례로 실행되고, 로컬 LLM 이 도는 동안 새 생성도 기다립니다.

## 지원 현황 (v2.70.0)

| 구분 | 상태 |
|---|---|
| **이미지 생성·편집**: Krea 2, Qwen Image 2.1, Ideogram 4.6(비상업 라이선스), Z-Image Turbo, Flux.2 Klein, Qwen Image Edit 2511, Anima, SDXL, Moss Image(T2I·I2I·R2I 박스·Depth·Edit), MiniMax H3 Image | ✅ |
| 인페인트 · 아웃페인트 · 얼굴 교체(Klein) · 배경 제거 · ControlNet · Krea 2 부분 편집 · 카메라 앵글(Qwen) | ✅ |
| **이미지 업스케일**: Kandinsky(기본) · VOSR · SeedVR2 · ESRGAN (SDXL) | ✅ |
| **비디오: LTX 2.5** (텍스트→영상, 첫/마지막 프레임→영상, 오디오 포함, 2단계 업스케일), LTX Director, Video Edit | ✅ |
| **비디오: MiniMax H3** — 텍스트 / 첫·마지막 프레임 / 멀티 레퍼런스(이미지 9장), 여러 클립(`---`로 구분) + 마지막 프레임 이어가기 + **One-Take(latent 연속)** + 자동 스티치, **Audio Lock**, Turbo(None · Turbo LoRA (Basic) · AnyFlow2), **Split Sigma**(7+1), CodecOPSD, RefMod, 어텐션 백엔드·패치·캐시·H3 최적화·Spectrum | ✅ |
| **영상 후처리**: Deblur · Denoise · Video Upscale · Skin Retouch · Film Grain · Frame Interpolation · Motion Smooth · Video Resize, **Face Refine**, Character Sheet | ✅ |
| **Film Grain**: 이미지 카드의 켜기/끄기 옵션 + 영상 후처리 카드 | ✅ |
| **음악: Ace-Step 1.5 / MiniMax Music 3 / YuE2** (스타일+가사 → 오디오) | ✅ |
| **YuE2 전체** — 텍스트→음악(자동 ABC), **커버 음악**(녹음 파일), **멜로디 에디터**(피아노롤·MIDI 건반/컴퓨터 키보드 녹음·MIDI 가져오기/내보내기·재생) → YuE2 멜로디로 연결 | ✅ |
| **RunningHub(클라우드 생성)** — 카드마다 로컬/RunningHub 선택 ([아래](#runninghub)) | ✅ 일부 기능은 로컬 전용 |
| **디렉터 모드** — 채팅으로 기획부터 영상까지 ([아래](#director)) | ✅ |
| **모델 다운로드 관리자** (모델 탭 — `COMFY_DIR` 설정 시 ComfyUI/models 로 직접 내려받기) | ✅ |
| **ComfyUI Workflow 노드** — API 형식 JSON을 불러와 어떤 워크플로우든 실행 | ✅ |
| **MCP 서버** — Claude Code 등에서 생성·캔버스 실행 | ✅ |
| 브라우저 편집 노드 20종, 페인터(마스크 그리기) | ✅ |
| LLM 노드 4종(LLM · 프롬프트 강화 · 이미지 설명 · Music Writer) + 4가지 백엔드, 프롬프트 노드 ✨ 강화 버튼, 프롬프트 한국어/영어 번역 | ✅ |
| 그룹, 잠금, 실행취소/다시실행, 비교, 메모, 갤러리 | ✅ |
| 프롬프트 기록(🕘), Asset 탭(에셋 + 모드 등록/가져오기/삭제 — 라이브러리·갤러리·내 컴퓨터 파일) | ✅ |
| freavy 전용: Foley · Image→3D · Alpha Matte · Mask by Text | ➖ 미포함 |

**그 밖의 비디오/고급 H3:** ComfyUI에서 워크플로우를 `Save (API Format)`으로 저장 → `ComfyUI Workflow` 노드에서 불러오기 → 프롬프트·이미지·시드 칸 선택.

**모델 위치 설정:** 설정 → 모델의 *이미지/비디오/음악*에서 파일을 고르거나 `(auto)`로 두면 STUDIO_ONE에 저장된 선택 또는 파일 이름으로 자동 선택합니다.

## Claude에서 쓰기 (MCP)

```
npm run build:mcp
claude mcp add canvers -e COMFY_URL=http://127.0.0.1:8188 -- node C:\경로\AI-One-Studio-Canvers\mcp\server.mjs
```

도구: `canvers_generate`(이미지·편집·비디오·음악 한 번 실행), `canvers_llm`, `canvers_build_canvas`(프롬프트 여러 개 → 캔버스 파일), `canvers_run_canvas`(캔버스 파일 실행), `canvers_list_nodes`, `canvers_status`.

자세한 구조·백엔드 API 목록은 [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

## 개발

```
npm install
npm run dev        # http://127.0.0.1:8765 (ComfyUI는 COMFY_URL 로 프록시)
# vite.config.ts 로 띄우는 개발 서버는 127.0.0.1 에서 열립니다(cloudflared 터널용). 터널 도메인은 .trycloudflare.com, .tjnode.cloud, .tjtj.cloud
# 와 CANVERS_ALLOWED_HOSTS=a.example.com,b.example.com 으로 허용합니다.
npm run typecheck
npm run build && npm start
npm run mock       # GPU 없이 UI 시험용 가짜 ComfyUI (:8188)
```

<a id="director"></a>
## 디렉터 모드
상단 **디렉터**에서 채팅으로 만들 작품을 말하면 AI 작업팀이 브리프 → 캐스팅 → (뮤직비디오는 노래) → 시나리오 → 편별 작업(작성 · 프롬프트 · 생성 · 검토) 순서로 결과를 내놓고, 사용자는 승인하거나 고칠 점을 말합니다.
- 작품 종류: 드라마 시리즈 · 단편 영화 · 광고 · 뮤직비디오 · 브이로그 · 숏폼.
- 영상·이미지 생성은 사용자가 누르고 확인창에 "예"라고 한 것만 시작합니다. 만들어진 카드는 같은 프로젝트의 캔버스에서 열어 고칠 수 있습니다.
- 작업팀이 쓸 LLM은 설정 → LLM → 디렉터에서 고릅니다. 첫 화면의 데모를 켜면 LLM과 그래픽카드 없이 전 단계를 둘러볼 수 있습니다.

<a id="runninghub"></a>
## RunningHub (클라우드 생성)
이 PC의 그래픽카드 대신 [RunningHub](https://www.runninghub.ai)에서 생성합니다. **생성할 때마다 RunningHub 포인트가 듭니다.**
- 설정 → 연결·언어에서 API 키와 Workflow ID를 넣습니다. 생성 카드마다 **로컬 / RunningHub**를 고르고, 처음 값은 같은 화면의 *사용 중* 버튼으로 정합니다. 저절로 바뀌지 않습니다.
- H3 카드는 GPU 24GB / 48GB를 고를 수 있습니다(48GB는 포인트가 더 듭니다).
- RunningHub에서 못 쓰는 것은 흐리게 나옵니다: AnyFlow2, Split Sigma의 Tiled·2D 업스케일러, One-Take, Audio Lock, RefMod 등. **초록 점**이 붙은 것(피부 보정, Film Grain, Motion Smooth, Krea 2 부분 편집, ReCaVSR, TaoMate-RefVSR 등)은 이 PC의 ComfyUI로 실행합니다.
- ComfyUI가 없는 PC에서는 RunningHub만 쓸 수 있고, LTX 2.5 · Character Sheet · ControlNet 같은 카드는 더 빠집니다. 이때 LLM은 OpenRouter나 Connect Custom을 씁니다.

## Ideogram 4.6
이미지 생성·편집 카드에서 Ideogram 4.6 을 쓸 수 있습니다. 모델 가중치는 Ideogram 의 **Ideogram 4.6 Non-Commercial** 라이선스(비상업용)이며 이 저장소에 포함되지 않습니다.
- **생성**: 레이아웃 편집기에서 물체·글자 박스와 색을 지정할 수 있습니다.
- **편집**: 원본 + 참조 이미지 3장까지, Snapback(안 바꾼 부분 유지).
- 프롬프트는 LLM 대신 Ideogram 전용 **Magic Prompt**가 씁니다. ComfyUI 코어의 Ideogram 노드를 쓰므로 최신 ComfyUI가 필요합니다.

## H3 Turbo: AnyFlow2 (로컬 전용)
NVIDIA의 4스텝 Turbo LoRA입니다. STUDIO_ONE의 `install_requirements`를 다시 실행하고 ComfyUI를 재시작한 뒤, LoRA `.pt` 파일을 [dc-ai/AnyFlow2-LoRA-Collections](https://huggingface.co/dc-ai/AnyFlow2-LoRA-Collections)에서 받아 `models/loras`에 넣고 **H3 Turbo · 7+1** 카드에서 고르세요. 변환한 `.safetensors`는 쓸 수 없습니다.

## Krea 2 부분 편집 (Region Edit)
지시문으로 바뀌는 부분만 다시 그리고 나머지는 원본 그대로 둡니다. 로컬 전용이며 커스텀 노드 [comfyui-krea2-efficient-edit](https://github.com/BenDLH/comfyui-krea2-efficient-edit) 와 Krea 2 Identity Edit LoRA 가 필요합니다. 감사합니다, **BenDLH**(이 노드) · **Conrad Locke**(comfyui-krea2edit 와 Identity Edit LoRA).

## 스위치 아이콘 · 카메라 앵글 · 움직임 다듬기 · TaoMate-RefVSR
- **아이콘 한 줄**: 이미지·업스케일 카드에는 Grain · Camera · Turbo, H3 영상 카드에는 여기에 CodecOPSD까지 켜기/끄기 아이콘이 나옵니다. 그 카드에서 못 쓰는 것은 흐리게 보이고, 마우스를 올리면 이유가 나옵니다. 설정은 켜져 있을 때만 열립니다(캔버스 카드는 아이콘 아래, 심플 모드는 위 — 아이콘 자리는 움직이지 않습니다).
- **카메라 앵글 카드**: 원노드와 같은 3D 화면에서 분홍 고리(방향)·청록 호(높이)·노란 선(거리)을 끌거나 H / V / Z 목록에서 고릅니다. Qwen Image 2.1 엔진은 카드에 앵글 LoRA가 없으면 One Studio에 저장된 것을 씁니다.
- **움직임 다듬기 (Motion Smooth)**: 박자가 어긋난 프레임만 다시 맞추고 움직이는 부분에 모션 블러를 넣는 영상 후처리 카드(로컬 전용, ComfyUI-TJ_NODE v2.39.0 이상).
- **TaoMate-RefVSR**: 영상 업스케일 카드의 방식 중 하나(로컬 전용). 모델 3개는 설정 → 영상 모델 → MiniMax H3에서 고릅니다. 16GB 카드에서는 0.5MP 10초 영상의 2배가 한계라, 넘으면 시작하기 전에 멈춥니다.

## Face Refine 붙이기 · Qwen Image 2.1 카메라 앵글 🆕
- **Face Refine (H3)**: 보정한 얼굴을 [ComfyUI-H3-FaceRefine-Plus](https://github.com/AnniCodex/ComfyUI-H3-FaceRefine-Plus)로 붙입니다. 기존 [ComfyUI-H3-FaceRefine](https://github.com/Carasibana/ComfyUI-H3-FaceRefine)도 함께 필요합니다. STUDIO_ONE의 `install_requirements`를 다시 실행하고 ComfyUI를 재시작하세요.
- **Camera Angle (Qwen)** 카드에서 엔진을 Qwen Image 2.1로 고를 수 있습니다. [`qwen-image-2.1-qma-camera-angles.safetensors`](https://huggingface.co/gribbliest/qwen-image-2.1-qma-camera-angles)를 `models/loras`에 넣고 카드의 앵글 LoRA 칸에서 고르세요.

<a id="codecopsd-install"></a>
## CodecOPSD 직접 설치 / Installing CodecOPSD yourself 🆕

> ⚠ **CodecOPSD는 비상업 라이선스라 `install_requirements`로 자동 설치되지 않습니다.** 연구 목적 사용은 무료이고, 상업적 이용(제품·서비스·수익 목적)은 저작자의 별도 허락이 필요합니다. **유튜브 수익이나 판매용 영상처럼 돈과 관련된 용도라면 저작자에게 먼저 문의하세요.** 설치하기 전에 [라이선스 원문](https://github.com/Kiteretsu77/CodecOPSD/blob/main/LICENSE)을 확인하세요. LoRA 파일은 [MiniMax Community License](https://huggingface.co/HikariDawn/CodecOPSD-H3-Ref2VA/blob/main/LICENSE)를 따릅니다.
> ⚠ **CodecOPSD has a non-commercial license, so `install_requirements` does not install it.** Research use is free; commercial use needs a separate license from its authors. **For anything that involves money, such as monetized YouTube videos or videos made for sale, ask the authors first.** Read the [license](https://github.com/Kiteretsu77/CodecOPSD/blob/main/LICENSE) first. The LoRA file follows the [MiniMax Community License](https://huggingface.co/HikariDawn/CodecOPSD-H3-Ref2VA/blob/main/LICENSE).

필요한 것: Windows 또는 Linux(macOS 불가), NVIDIA RTX 30 시리즈 이상. / Needs Windows or Linux (no macOS) and an NVIDIA RTX 30 series card or newer.

**1. 노드 받기 / Get the node**

[CodecOPSD 저장소](https://github.com/Kiteretsu77/CodecOPSD)에서 **Code → Download ZIP**으로 받아 압축을 풀고, 그 안의 **`comfyui` 폴더만** `custom_nodes`에 복사한 뒤 이름을 `ComfyUI-CodecOPSD`로 바꿉니다. 저장소 전체를 `custom_nodes`에 넣으면 안 됩니다.
<sub>Download the repository as a ZIP, unzip it, copy **only its `comfyui` folder** into `custom_nodes` and rename it to `ComfyUI-CodecOPSD`. Do not put the whole repository there.</sub>

**2. LoRA 받기 / Get the LoRA**

[`codecopsd_minimax_h3_ref2va.safetensors`](https://huggingface.co/HikariDawn/CodecOPSD-H3-Ref2VA/blob/main/codecopsd_minimax_h3_ref2va.safetensors)(2.6GB)를 받아 `models/loras`에 넣습니다. `models/loras/MinimaxH3`처럼 하위 폴더에 넣어도 됩니다.
<sub>Put the 2.6 GB file into `models/loras`; a subfolder is fine.</sub>

두 가지를 넣은 뒤의 폴더 모양 / The folders afterwards:

```text
ComfyUI/
├─ custom_nodes/
│  └─ ComfyUI-CodecOPSD/          ← 저장소의 comfyui 폴더 / the repository's comfyui folder
│     ├─ __init__.py              ← 이 파일이 바로 보여야 정상 / must be directly here
│     ├─ nodes.py
│     ├─ requirements.txt
│     └─ codecopsd_lib/
└─ models/
   └─ loras/
      └─ codecopsd_minimax_h3_ref2va.safetensors
```

**3. 필요한 파이썬 패키지 설치 / Install its Python packages**

ComfyUI를 끄고, `custom_nodes/ComfyUI-CodecOPSD` 폴더에서 명령 창을 열어 실행합니다.
<sub>Close ComfyUI, open a terminal in `custom_nodes/ComfyUI-CodecOPSD` and run:</sub>

```bat
..\..\..\python_embeded\python.exe -m pip install -r requirements.txt
```

포터블이 아니면 ComfyUI가 쓰는 파이썬으로 `python -m pip install -r requirements.txt`를 실행합니다.
<sub>Not portable: run `python -m pip install -r requirements.txt` with the Python ComfyUI uses.</sub>

**4. 켜기 / Turn it on**

ComfyUI를 다시 시작하고 브라우저를 새로고침합니다. **영상 생성** 카드에서 엔진을 **MiniMax H3 — multi-reference**로 고르면 나오는 **CodecOPSD** 아이콘이 켜져 있으면, 그 아래 칸에서 LoRA를 한 번 고릅니다. 고른 LoRA는 기억되고, 고르기 전에는 적용되지 않습니다. 아이콘이 흐리면 마우스를 올려 이유를 확인하세요(설치 안 됨, 또는 AnyFlow2인데 Tiled 업스케일러가 아님).
<sub>Restart ComfyUI and refresh the page. On the **Video Generate** card with the engine **MiniMax H3 — multi-reference** the **CodecOPSD** icon is on; pick the LoRA once below it (it is remembered, and nothing is applied until then). If the icon is greyed out, hover over it for the reason (not installed, or AnyFlow2 without the Tiled upscaler).</sub>

## H3 여러 클립 쓰는 법
영상 생성 노드(H3)에 프롬프트를 **`---` 한 줄로 구분**해서 넣으면 클립이 여러 개 만들어집니다.
- *Several clips*: `lastframe`(앞 클립의 마지막 장면에서 이어서) · `onetake`(latent 그대로 이어서, TJ_NODE 필요) · `none`
- *Stitch*: 끝나면 ffmpeg로 하나의 영상으로 합칩니다 (STUDIO_ONE 의 stitch 라우트 사용).
- **Lock audio** 포트에 오디오(음악 노드 결과·가져온 파일)를 연결하면 그 소리에 맞춰 생성합니다.

## v2.8 — 제작 모드
라이브 캔버스에 프로젝트 이름만 말하면("맥도시락 30초 광고 영상 만들 준비해줘", "…뮤직비디오", "…브이로그", 숏폼·예고편·스토리보드 등) 기획안 메모, 샷 프롬프트, 레퍼런스 이미지, 영상 카드, 이어붙이기까지 구성합니다. 미리 만든 **제작 덱 7종**을 불러와 내용을 채우고, 모든 카드를 자유롭게 조합합니다. 입력창 ⚡ 템플릿 · 📎 이미지 첨부 · 💡 후속 제안 · 답변별 되돌리기. 메모 카드에는 ✨메모 다듬기 / ✎수정이 있습니다. (로컬 모델은 컨텍스트 8192 이상 필요 — 4096 에서는 실패합니다.)

## v2.7 — 라이브 캔버스
왼쪽 **라이브 캔버스** 메뉴의 채팅창에 말하면 LLM이 캔버스를 **읽고** 카드를 만들고 · 연결하고 · 수정하고 · 정렬하고 · 그룹으로 묶고 · (요청할 때만) 실행합니다.
- 예) "30초 광고 4샷 H3 프롬프트와 레퍼런스 이미지 프롬프트를 카드로 나열해줘", "프롬프트 1~4에 영상 생성 카드를 하나씩 연결해줘", "연결 흐름대로 정렬해줘", "같은 종류끼리 모아줘".
- 설정 → **라이브 캔버스 LLM**: 메인 LLM과 따로 고를 수 있습니다(로컬 GGUF · ComfyUI TextGenerate · OpenRouter · Connect Custom=Vertex 프록시/Ollama 등). 입력창은 Enter 전송, Shift/Ctrl+Enter 줄바꿈, ↶로 되돌리기.
- 그룹: 그룹 틀은 항상 카드 아래, 그룹을 움직이면 안의 카드가 함께, 카드 하나를 움직이면 그룹은 그대로.

## v2.6 — 새로 생긴 것
- **레퍼런스 이미지 순서**: 이미지를 여러 장 받는 포트 아래에 `@image1`, `@image2`… 칩(썸네일, ◀▶로 순서 변경)이 보입니다. 프롬프트에서는 이 번호로 지칭합니다.
- **프롬프트 작성 (원 스튜디오 방식)**: 프롬프트 카드에 ✨강화 · ✎수정(Refine) · ⚙옵션. 연결된 생성 카드의 모델(Z-Image/Flux/Krea2/SDXL/Anima/Qwen/LTX/H3)에 맞는 문체로 쓰고, 연결된 레퍼런스 이미지를 보고 `@imageN`으로 지칭합니다. 수정은 "무엇을 바꿀지" 입력 → 원본/수정본 비교 → 적용. 심플 모드도 동일.
- **에셋 라이브러리**: 왼쪽 **에셋 라이브러리** 메뉴에서 등록(업로드 · 끌어다 놓기 · 갤러리에서 선택) · 이름/카테고리/태그/메모 수정 · 파일 교체 · 삭제를 팝업으로. 카드에 선택한 에셋 썸네일이 보이고, 프롬프트 카드의 `@이름` 칩은 에셋 카드가 연결돼 있을 때만 나옵니다.
- **갤러리**: 이미지/영상 탭, 클릭=확대 · 더블클릭=캔버스 카드 · **끌어다 놓기=놓은 자리에 카드**. **선택** 버튼으로 여러 개를 골라 한 번에 삭제. 영상은 썸네일만 보이고 마우스를 올리거나 재생할 때만 불러옵니다(영상을 한꺼번에 받으면 ComfyUI `/view` 가 멈출 수 있음). **눈가리기**(👁): 항목별 블러, 헤더에서 한꺼번에 잠깐 보기. 에셋에도 같은 눈가리기(원 스튜디오 갤러리와 숨김 목록 공유). 캔버스·심플 어느 모드에서나 열립니다.
- **심플 모드**: 가운데 정렬 대화 화면 — 내 프롬프트는 오른쪽 말풍선, 결과는 왼쪽 말풍선. 결과 클릭 시 큰 화면. 파일이 삭제됐으면 "삭제됨"과 비활성 버튼, 로드 실패는 "다시 시도". 왼쪽 메뉴는 심플에서 캔버스 전용 항목(덱·노드)을 숨깁니다.
- **카드 색상**: 우클릭 → 카드 색상 → 맨 끝 무지개 칸 → 팝업에서 **배경색 / 글씨색**을 각각 고르고 저장·삭제(우클릭, 확인창).
- **LTX Director**: 오디오 트랙 · 모션(영상 가이드) 트랙 입력.
- **화면**: 미니맵 제거, 흰색 손 아이콘, 왼쪽 패널 너비 조절(경계 드래그, 더블클릭=기본), 다크 스크롤바, 전체 실행 버튼 보라색, 카드 디자인 정리, 앱 자체 확인/입력 창(내장 브라우저에서 기본 창이 막혀 '새로 만들기'가 안 되던 문제 해결).
- **고친 것**: Z-Image ControlNet·Face Redraw 그래프, LTX/H3 모델 자동 선택(영상·오디오 VAE, 음악용 텍스트 인코더를 잘못 고르던 것).
- 자세한 변경 내역은 `CHANGELOG.md`.

## v2.2 — 카드 덱 방식
기능은 **카드 한 장 = 기능 하나**로 나뉘어 있고 선으로 연결합니다. 모든 생성은 STUDIO_ONE / TJ_NODE 를 백엔드 API 로 사용합니다.
- 카드: LoRA, H3 Turbo·7+1, H3 Speed, H3 RefMod, H3 Audio Lock, 클립 이어서 생성(Continuity), 생성 영상 미리보기, Moss Boxes, Asset Library(@이름), Camera Prompt(프롬프트 카드에 연결)
- **Split Sigma (터보 스텝 = LOW + HIGH)**: 터보 카드의 Split Sigma는 전체 스텝이 터보 스텝(4·6·8스텝 로라)이고, HIGH Sigma step(기본 1)만큼은 잠재(latent) 업스케일 뒤 최종 MP에서, 나머지 LOW는 작게 실행합니다. 영상 업스케일의 'Latent Upscale (Use H3)'도 클립의 터보 스텝과 HIGH 스텝을 입력합니다(기본 8 / 1).
- **7+1 LoRA**: FL2VA용 / REF2VA용 두 가지를 고르면 영상 종류에 맞게 자동 적용되고, 마지막 선택은 One Studio 저장 설정에 기억되어 새 카드에 자동으로 들어갑니다.
- **여러 클립을 스티치로**: 영상 카드에 결과가 쌓여 있고 그 카드가 **영상 스티치에 연결돼 있으면**, 카드 아래 '스티치로 보낼 클립'에서 여러 개를 골라 고른 순서대로 이어붙입니다(고르지 않으면 보이는 클립만).
- **드롭다운 검색**: LoRA·모델 같은 긴 목록과 8개 이상 목록은 맨 위 검색창으로 거릅니다.
- 이미지: 생성·편집·인페인트·아웃페인트·페이스스왑·업스케일(Kandinsky/VOSR/SeedVR2/ESRGAN), Z-Image ControlNet·Face Redraw, Krea 2 ControlNet·Identity Edit·Region Edit, Anima Control/Inpaint, Qwen Camera Angle, H3 이미지(공식 MiniMax H3 Image 노드: 텍스트→이미지 / 레퍼런스→이미지, 샘플러·스케줄러·CFG·시프트·H3 프롬프트 가중), Character Sheet
- 영상: H3(텍스트/첫-끝/레퍼런스) · LTX · LTX Director · Video Edit(LTX) · Face Refine · Stitch · Transition Bridge · 오디오 넣기 · Scene/Beat Detect
- 음악: Ace-Step / MiniMax / YuE2(커버·멜로디), Music Writer(LLM)
- Postprocess: Deblur · Denoise · Upscale(Latent Upscale(H3) · FlashVSR · ReCaVSR · RelayVSR · TaoMate-RefVSR · LTX 2.5 · RTX VSR · 모델) · Skin · Grain · Interpolate · Motion Smooth · Resize (각각 카드)
- 왼쪽 **Decks** 에서 스타터 덱을 펼치거나 내가 만든 연결을 덱으로 저장
- 선을 빈 곳에 놓으면 연결 가능한 카드 메뉴가 뜹니다 / 우클릭 메뉴 / 카드 선택 후 추가하면 자동 연결
자세한 진행 상황과 남은 작업은 `docs/HANDOFF.md` 참고. (원본 패널 불러오기는 Settings 의 Legacy 옵션)

> 업데이트(git pull) 후에는 실행 중인 서버를 끄고 `start.bat`(또는 `start.sh`)을 다시 실행하세요. 시작할 때마다 git pull + 화면 빌드를 자동으로 합니다. (`dist/` 는 git 에 포함되지 않습니다.)

## 라이선스
GPL-3.0 (LICENSE, NOTICE.md 참고).

감사의 말 / Credits
- [NVlabs/AnyFlow](https://github.com/NVlabs/AnyFlow) — H3 4스텝 Turbo(AnyFlow2) 노드와 LoRA([dc-ai/AnyFlow2-LoRA-Collections](https://huggingface.co/dc-ai/AnyFlow2-LoRA-Collections)) / 4-step H3 turbo nodes and LoRAs by NVIDIA (Apache-2.0)
- [1Kynx/ComfyUI-TaoMate-RefVSR](https://github.com/1Kynx/ComfyUI-TaoMate-RefVSR) · [TaoLiveAIGC/TaoMate-RefVSR](https://github.com/TaoLiveAIGC/TaoMate-RefVSR) — 레퍼런스 기반 H3 영상 업스케일 / reference-guided H3 video upscale
- [AnniCodex/ComfyUI-H3-FaceRefine-Plus](https://github.com/AnniCodex/ComfyUI-H3-FaceRefine-Plus) — Face Refine 붙이기 단계(색 · 떨림 · 선명도) / stitch-back stage (MIT). 감사합니다, **AnniCodex**.
- [gribbliest/qwen-image-2.1-qma-camera-angles](https://huggingface.co/gribbliest/qwen-image-2.1-qma-camera-angles) — Qwen Image 2.1 카메라 앵글 LoRA / camera-angle LoRA (Apache-2.0)
- [Kiteretsu77/CodecOPSD](https://github.com/Kiteretsu77/CodecOPSD) — H3 레퍼런스 토큰 절약과 LoRA([HikariDawn/CodecOPSD-H3-Ref2VA](https://huggingface.co/HikariDawn/CodecOPSD-H3-Ref2VA)). **비상업 라이선스(연구 목적 무료, 상업적 이용은 저작자 허락 필요)라 이 패키지에 포함하지 않고 자동으로 설치하지도 않습니다. 유튜브 수익이나 판매용 영상처럼 돈과 관련된 용도라면 저작자에게 먼저 문의하세요** → [설치 방법](#codecopsd-install) / H3 reference token pruning and its LoRA. Non-commercial license (free for research, commercial use needs a license from the authors), so it is neither bundled nor installed automatically. For anything that involves money, such as monetized YouTube videos or videos made for sale, ask the authors first
