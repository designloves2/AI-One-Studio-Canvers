# 맥 세션 인수인계 (Windows → macOS) — 계속 갱신되는 문서

> **이 문서의 목적**: Windows PC 와 맥 PC 가 다르다. Windows 쪽에서 코드를 고치고 릴리즈하면, **맥 쪽은 이 문서만 보고 따라와서 그대로 컴파일·시험**할 수 있어야 한다.
> **갱신 규칙**: Windows 세션은 **커밋·릴리즈할 때마다** 아래 "5. 동기화 기록" 맨 위에 항목을 추가하고, "2. 현재 상태"를 고친다. 맥 세션은 **맥에서 한 일을 6. 맥 → Windows 보고** 에 적는다. (둘 다 같은 파일 = `git pull` 로 주고받는다)
> 함께 읽을 것: `docs/DESKTOP_APP_MACOS.md`(맥 앱 작업 명세서·결정 사항), `docs/DESKTOP_APP.md`(Windows 앱 만든 법·함정), `CLAUDE.md`

## 1. 맥에서 코드 받는 법 (항상 같은 순서)
```bash
git clone https://github.com/designloves2/AI-One-Studio-Canvers.git   # 처음 한 번
cd AI-One-Studio-Canvers
git pull --ff-only origin main        # 매번: 최신 받기 (충돌 나면 중단하고 Windows 세션에 보고)
git log --oneline -5                  # 아래 "현재 상태"의 커밋과 같은지 확인
git tag --list 'v2.*' --sort=-creatordate | head -3
```
- 릴리즈 기준으로 맞추려면: `git checkout vX.Y.Z` (태그). 작업은 항상 `main` 최신에서.
- **맥에서 만든 변경은 `main` 에 직접 커밋·푸시하지 말고 브랜치(`mac/<주제>`)로 올린다** → Windows 세션이 확인 후 합친다(두 PC 가 같은 파일을 동시에 고치지 않게). 예외: 이 문서의 "6. 맥 → Windows 보고" 만 맥이 직접 `main` 에 커밋해도 된다.

## 2. 현재 상태 (Windows 세션이 매번 갱신)
| 항목 | 값 |
|---|---|
| 최신 커밋 (`main`) | 마지막 코드/릴리즈 커밋 = 태그 `v2.70.1`(2027-01-02) — 기준은 `git log` |
| 최신 릴리즈 태그 | `v2.70.1` — https://github.com/designloves2/AI-One-Studio-Canvers/releases/tag/v2.70.1 |
| `package.json` 버전 | 2.70.1 (`src-tauri/tauri.conf.json`·`Cargo.toml` 은 빌드 때 이 값으로 맞춰짐) |
| 맥 앱 코드 상태 | **맥 앱 1.0.2 릴리즈** — `macos/`(Xcode, Swift + WKWebView, 원격 전용). 릴리즈 `mac-v1.0.2`(`Canvers_1.0.2_macos.dmg`). 서명·공증은 아직(ad-hoc, 첫 실행 우클릭 → 열기). `src-tauri/` 는 Windows 전용 그대로(맥에서 안 씀) |
| 릴리즈에 올라가는 것 | Windows: `v2.x` 릴리즈(`Canvers_<ver>_windows-x64.zip`, `Canvers_<ver>_x64-setup.exe`, `latest.json`) · 맥: **`mac-vX.Y.Z` 릴리즈**(`Canvers_<ver>_macos.dmg`) — 서로 다른 태그, 맥 릴리즈는 `latest` 로 잡히지 않게 해서 Windows 자동 업데이트를 건드리지 않음 |
| 열린 결정 사항 | Apple Developer 가입·공증(미정), 맥 앱 업데이트를 자동 설치로 바꿀지(지금은 알림 → 내려받기). 맥 시험 못 한 것: 다운로드·영상 재생·한글 입력·단축키 |

## 3. 맥에서 처음 한 번 준비 (명세서 6-1 요약)
1. **Xcode** 설치 후 `xcode-select --install`(명령줄 도구)과 `sudo xcodebuild -license accept`
2. Rust: `curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh` → `rustup target add aarch64-apple-darwin x86_64-apple-darwin`
3. Node(LTS) → `npm ci`
4. 확인: `rustc --version`, `node --version`, `npx tauri --version`(= `tauri-cli 2.x`)
5. 서명/공증/업데이트 키 환경변수는 **비밀**이다(저장소·채팅·로그에 쓰지 말 것). 값은 사용자가 맥의 키체인/비밀번호 관리자에 둔다. 목록은 명세서 6-2, 6-3.

## 4. 맥이 컴파일할 때 "무엇이 맥에 영향을 주는지" 판단표
Windows 세션이 5절 기록에 변경 파일마다 아래 분류를 적는다.
| 분류 | 의미 | 맥에서 할 일 |
|---|---|---|
| **A. 화면/서버 코드만** (`src/**`, `server-lib/**`, `serve.mjs`) | 원격 서버(Windows)에 반영되면 맥 앱은 **새 앱 빌드 없이** 바뀜(맥 앱은 원격 화면을 열기 때문) | 없음. 단 맥 웹뷰 시험 항목(명세서 7절)에 영향이 있으면 확인 |
| **B. 데스크톱 껍데기** (Windows: `src-tauri/**`, `scripts/prepare-app.mjs`, `scripts/release-app.mjs` · **맥: `macos/**`**) | 맥 앱 코드/설정이 바뀜 | `git pull` → 맥 빌드 → 명세서 7절 시험 |
| **C. 버전 올림 / 릴리즈** | 앱 버전·`latest.json` 이 바뀜 | 맥 앱도 같은 버전으로 다시 빌드·업로드(맥 업로드는 `latest.json` 을 **합쳐서**) |
| **D. 문서만** | 동작 변화 없음 | 읽기만 |
> 맥 앱(1단계)은 **원격 전용**이라, 대부분의 기능 수정(A)은 Windows 서버에 반영·재시작되면 맥에서도 즉시 보인다. 맥 빌드를 다시 해야 하는 건 B·C 뿐이다.

## 5. 동기화 기록 (Windows → 맥) — 최신이 위
> 항목 양식 (복사해서 맨 위에 추가):
> ```
> ### YYYY-MM-DD · 커밋 <해시> · 태그 <vX.Y.Z 또는 없음> · 분류 A/B/C/D
> - 요약: 한 줄(사용자가 보는 동작 기준)
> - 변경 파일: src-tauri/src/lib.rs, ...
> - 맥 할 일: (없음 | git pull 후 빌드/시험 항목 번호)
> - 주의: (맥에서 깨질 수 있는 부분, 시험 못 한 것)
> ```

### 2027-01-02 · 태그 v2.70.1 · 설정 설명 글 줄바꿈 · 분류 A·C
- 요약: 설정 화면의 설명 글에서 한글이 단어 중간에 끊기거나 긴 파일 이름이 잘리던 것 수정. CrispVAE 는 시험만 하고 넣지 않음(릴리즈에 들어간 적 없음).
- 변경 파일: src/styles.css, 버전 파일, 문서, src-tauri/(버전)
- 맥 할 일: 없음(화면만)

### 2027-01-01 · 문서 정리 (버전 그대로 2.70.0) · 분류 D
- 요약: v2.70.0 의 번역 설정·클라우드 LLM·Basalt 설명을 문서에 보충.
- 변경 파일: CLAUDE.md, README.md, docs/(ARCHITECTURE·HANDOFF·MAC_HANDOFF).md
- 맥 할 일: 없음

### 2027-01-01 · 태그 v2.70.0 · 생각 모드 단계 선택 · 분류 A·C
- 요약: LLM 설정의 생각 모드에 모델이 제공하는 단계(low · high · xhigh 등) 추가(원노드 v1.102.7, 클라우드 모드 포함). 번역 LLM 이 원노드의 공용 번역 설정을 계속 따라감.
- 변경 파일: src/backend/(translateConfig·translate·llm).ts, src/store/settings.ts, src/App.tsx, src/panels/SettingsPanel.tsx, src/backend/basalt.ts(주석), src/i18n.ts, src/i18n.director.ts, server-lib/cloud/(llm·longfetch 새 파일·local).mjs, 버전 파일, 문서
- 맥 할 일: 없음(화면·서버만. 맥 앱은 원격 화면을 열므로 새 빌드 불필요)
- 주의: 실제 Basalt 로 생성 1장·강화·번역·low 단계 확인. high·xhigh, 실제 OpenRouter·클라우드 모드 미확인

### 2027-01-01 · 문서 정리 (버전 그대로 2.69.0) · 분류 D
- 요약: v2.69.0 시험 결과와 릴리즈 순서(앱 파일 올리기·확인)를 문서에 보충.
- 변경 파일: CLAUDE.md, docs/(DESKTOP_APP·ARCHITECTURE·HANDOFF·MAC_HANDOFF).md
- 맥 할 일: 없음

### 2027-01-01 · 태그 v2.69.0 · 분류 A·C
- 요약: 화면 아래에 로컬 LLM(Basalt 등)이 GPU 에서 내려간 상태를 보여 주는 줄 추가, ComfyUI 재시작 뒤 자동 재연결.
- 변경 파일: src/ui/IdleLine.tsx(새 파일), src/App.tsx, src/backend/comfy.ts, src/styles.css, server-lib/cloud/local.mjs, 버전 파일, 문서, src-tauri/(버전)
- 맥 할 일: 없음(화면만)

### 2026-12-30 · 태그 v2.68.0 · 분류 C
- 요약: 아래 세 항목(Basalt 규칙, LLM 모델 목록, 클라우드 전환 문구)을 v2.68.0 으로 릴리즈.
- 변경 파일: 버전 파일, 문서, src-tauri/(Cargo.toml·Cargo.lock·tauri.conf.json 버전)
- 맥 할 일: 없음

### 2026-12-30 · Basalt 가 GPU 를 비켜 주는 규칙 (v2.68.0 에 포함) · 분류 A
- 요약: 로컬 생성·LLM 요청에 표시(X-TJ-Node)를 붙이고, LLM 설정에 Basalt 항목 추가(원노드 v1.102.0). Basalt 로 번역하면 번역이 끝난 뒤 생성을 보냄.
- 변경 파일: src/backend/(basalt·translationsFirst 새 파일, comfy·http·llm·llmGuard·translate).ts, src/panels/SettingsPanel.tsx, src/ui/(FreeMemory·refine).tsx, src/App.tsx, src/i18n.ts, server-lib/cloud/(local·llm).mjs
- 맥 할 일: 없음(화면·서버만)

### 2026-12-30 · 설정의 LLM 모델 목록 수정 (v2.68.0 에 포함) · 분류 A
- 요약: ComfyUI TextGenerate 목록에 safetensors 만 보이고, 새 모델 파일이 바로 보임. 번역 설정을 못 읽었을 때 기본값으로 저장되던 것 수정(원노드 v1.101.4).
- 변경 파일: src/backend/(llm·translate·translateConfig).ts, src/panels/(SettingsPanel·StatusPanel).tsx, src/director/DirectorView.tsx, src/store/settings.ts, src/i18n.ts
- 맥 할 일: 없음(화면만)

### 2026-12-23 · 클라우드 전환 확인창 문구 수정 (v2.68.0 에 포함) · 분류 A
- 요약: 영상·음악이 연결 안 됐다는 옛 안내를 고침.
- 변경 파일: src/panels/SettingsPanel.tsx, src/i18n.ts
- 맥 할 일: 없음

### 2026-12-23 · 문서 정리 (버전 그대로 2.67.0) · 분류 D
- 요약: README 지원 현황·기능 설명과 안내 문서를 v2.67.0 기준으로 갱신. 2절의 맥 앱 버전을 1.0.2 로 고침.
- 변경 파일: README.md, NOTICE.md, CLAUDE.md, docs/(ARCHITECTURE·HANDOFF·DESKTOP_APP·DESKTOP_APP_MACOS·MAC_HANDOFF).md
- 맥 할 일: 없음

### 2026-12-23 · 태그 v2.67.0 · 분류 C
- 요약: 아래 두 항목(메모리 비우기 버튼·영상 전송 멈춤, 버그 24건)을 v2.67.0 로 릴리즈.
- 변경 파일: 버전 파일, 문서, src-tauri/(Cargo.toml·tauri.conf.json 버전)
- 맥 할 일: 없음

### 2026-12-23 · 메모리 비우기 버튼, 영상 전송 멈춤 수정 (v2.67.0 에 포함) · 분류 A
- 요약: 맨 위 줄에 🗑(모델을 VRAM·RAM 에서 내림). 큰 영상 여러 개를 다룰 때 전송이 멈추던 것 수정. 버전은 2.66.1 그대로.
- 변경 파일: src/ui/FreeMemory.tsx(새 파일), src/App.tsx, src/boot.tsx, src/engine/(util·more·ppLat).ts, src/director/musicAction.ts, src/styles.css, src/i18n.cards.ts
- 맥 할 일: 없음(화면만)
- 주의: 없음

### 2026-12-23 · 버그 24건 수정 (v2.67.0 에 포함) · 분류 A
- 요약: 중지·이어받기·시드·실행 취소·탭·창 두 개·효과 없는 칸 정리. 버전은 2.66.1 그대로.
- 변경 파일: src/(engine·backend·store·canvas·simple·director·registry), src/main.tsx → src/boot.tsx, mcp/server.mjs
- 맥 할 일: 없음(원격 화면만 쓰므로 서버가 새로워지면 자동 반영)
- 주의: 실제 생성은 시험 안 함. 창마다 따로 저장하는 기능(Web Locks)은 https 또는 localhost 에서만 켜짐.

### 2026-12-23 · 태그 v2.66.1 · 분류 A·C
- 요약: 좁은 창에서 맨 위 줄 겹침과 디렉터 첫 화면 넘침 수정.
- 변경 파일: src/App.tsx, src/styles.css
- 맥 할 일: 없음(화면만)

### 2026-12-23 · 태그 v2.66.0 · 분류 A·C
- 요약: 원노드 v1.101.0 의 생각 모드(Thinking) 스위치를 모든 LLM 설정에 넣음(기본 꺼짐).
- 변경 파일: src/backend/translateConfig.ts(새), translate.ts, llm.ts, nativeOpts.ts, SettingsPanel.tsx, settings.ts, i18n.director.ts, styles.css, server-lib/cloud/llm.mjs
- 맥 할 일: 없음(화면/서버만)

### 2026-12-23 · 태그 없음 · 분류 B·D
- 요약: 접속 주소 안내를 `canvers.tjnode.cloud` 로 바꿈(예전 주소도 계속 열림).
- 변경 파일: macos/Canvers/connect.html(예시 문구만), README.md, CLAUDE.md, docs/DESKTOP_APP.md, docs/DESKTOP_APP_MACOS.md
- 맥 할 일: git pull. 새 예시 문구는 다음 맥 앱 빌드부터 보임. 저장된 주소는 바꾸지 않음.

### 2026-12-23 · 태그 없음 · 분류 A
- 요약: 개발 서버가 `.tjnode.cloud` 주소를 허용.
- 변경 파일: vite.config.ts
- 맥 할 일: 없음

### 2026-12-23 · 태그 v2.65.0 · 분류 A·C
- 요약: v2.64.0 검토 반영(아이콘 줄 고정, 심플 모드 글 겹침, 카메라 앵글 3D 패널, 저장된 앵글 LoRA 사용, Motion Smooth 카드).
- 변경 파일: src/camera/angle_scene.js(새), src/canvas/AngleBody.tsx(새), src/backend/angle.ts(새), SwitchStrip.tsx, SimpleView.tsx, post.ts, registry, server-lib/cloud
- 맥 할 일: 없음(화면/서버만)

### 2026-12-22 · 태그 v2.64.0 · 분류 A·C
- 요약: 원노드 v1.99.0·v1.100.0 이식(아이콘 줄, CodecOPSD, TaoMate, 얼굴 리파인 붙이기 교체, Qwen 2.1 카메라 앵글, 갤러리 모두 불러오기).
- 변경 파일: src/ui/SwitchStrip.tsx(새), src/backend/codecopsd.ts(새), src/canvas/TaoMateInfo.tsx(새), src/refmod/video_still.js(새), faceRefine.ts, h3.ts, post.ts, engine/run.ts·more.ts, registry, 갤러리 패널, server-lib/cloud
- 맥 할 일: 없음(화면/서버만)

### 2026-12-21 · 태그 v2.63.1 · 분류 A·C
- 요약: 부분 편집(Krea 2) 카드 배치·문구를 원노드와 맞춤.
- 변경 파일: src/canvas/Krea2Edit.tsx(새), CanvasNode.tsx, registry, engine/run.ts, styles.css, types.ts
- 맥 할 일: 없음(화면/서버만)

### 2026-12-21 · 태그 v2.63.0 · 분류 A·C
- 요약: "부분 편집 (Krea 2)" 카드 추가(로컬 ComfyUI + comfyui-krea2-efficient-edit 필요).
- 변경 파일: src/*, server-lib/cloud/local.mjs, NOTICE.md, README.md, 버전 파일
- 맥 할 일: git pull (껍데기 변경 없음)
- 주의: 맥 앱에서는 시험하지 않음.

### 2026-12-20 · 태그 v2.62.2 · 분류 A·C
- 화면만: 번역 LLM(로컬 GGUF) Thinking 선택(`src/**`). 맥 할 일: 없음.

### 2026-12-20 · 태그 v2.62.1 · 분류 A·C
- 화면만: RunningHub일 때 AnyFlow2 "로컬 전용" 문구·안내(`src/**`). 맥 할 일: 없음.

### 2026-12-20 · 태그 v2.62.0 · 분류 A·C
- 화면만: H3 Turbo AnyFlow2, Split Sigma 3D|2D 확대, Tiled `tile n/N` 표시, larryvrh·SLA Turbo 삭제(`src/**`). 맥 할 일: 없음(원격 서버에 반영되면 보임).

### 2026-12-17 · 태그 v2.61.0 · 분류 A·C
- 화면만: 이미지 카드 Film Grain 옵션(`src/backend/grain.ts`, `registry grainParams`), 카메라 카드 이름 Camera Prompt. 맥 할 일: 받아서 다시 빌드.

### 2026-12-17 · 태그 v2.60.0 · 분류 A·C
- 화면·서버만: 후처리 Film Grain(TJ)과 큰 영상 조각 처리(`src/engine/more.ts`, `src/backend/post.ts`, `server-lib/cloud`). 맥 할 일: 받아서 다시 빌드.

### 2026-12-15 · 태그 없음 · 분류 D
- 문서만: 작업자용 ComfyUI 재시작 규칙 변경(Manager 앱이 관리). 맥 할 일: 없음.

### 2026-12-15 · 태그 v2.59.0 · 분류 A·C
- 화면만: 디렉터 연출 스킬과 [대본 진단] 버튼(`src/director/skills.ts`). 맥 할 일: 받아서 다시 빌드.

### 2026-12-13 · 태그 v2.58.0 · 분류 A·C
- 화면만: 전체 실행 버튼 옆에 끝난/실행할 카드 수, 중지하면 다음 카드도 멈춤(`src/engine/actions.ts`, `src/App.tsx`). 맥 할 일: 받아서 다시 빌드.

### 2026-12-13 · 태그 v2.57.0 · 분류 A·C
- 라이브 프리뷰와 프리뷰 설정(`src/backend/preview.ts`, `ltxRefine.ts`, `engine/`, `canvas/CanvasNode.tsx`, `panels/SettingsPanel.tsx`). 맥 할 일: 받아서 다시 빌드.

### 2026-12-13 · 태그 v2.56.1 · 분류 A·C
- 터보 CFG 1, 프롬프트 칸 넘침 수정(`src/store/turboSteps.ts`, `src/styles.css`). 맥 할 일: 받아서 다시 빌드.

### 2026-12-13 · 태그 v2.56.0 · 분류 A·C
- 화면만(맥 작업 없음): 터보 스텝 설정(원노드 v1.95.0).

### 2026-12-13 · 태그 v2.55.0 · 분류 A·C
- 화면·서버만(맥 작업 없음): Ideogram 4.6 추가(원노드 v1.94.0), `serve.mjs` 프록시에 `/ideogram46_one`. Kandinsky 업스케일 노드 교체(원노드 v1.93.0).

### 2026-12-13 · 태그 v2.54.1 · 분류 A·C
- 화면·서버만(맥 작업 없음): RunningHub 모드에서 VOSR 업스케일을 RunningHub로 보냄(`server-lib/cloud/local.mjs`·`runninghub.mjs`, `src/backend/installNeed.ts`).

### 2026-12-12 · 태그 v2.54.0 · 분류 A·C
- 화면·서버만(맥 작업 없음): 업스케일 카드에 Kandinsky·VOSR 추가, Upscale 갤러리(원노드 v1.92.0).

### 2026-12-10 · 태그 v2.53.13 · 분류 A·C
- 화면만(맥 작업 없음): RunningHub 키 미입력 경고와 입력창(src/ui/rhKey.tsx).

### 2026-12-10 · 태그 v2.53.12 · 분류 A·C
- 화면만(맥 작업 없음): Stop 을 실패로 표시하지 않음.

### 2026-12-09 · 태그 v2.53.11 · 분류 A·B·C
- 창 제목에 버전(Tauri lib.rs 의 title). 맥 앱(WKWebView) 창 제목은 아직 버전 없음 — 맥 할 일: WebController/AppDelegate 창 title 에 앱 버전 붙이기.

### 2026-12-09 · 태그 v2.53.10 · 분류 A·C
- 화면·서버만(맥 작업 없음): 모델 이름 직접 적는 상자 제거, SeedVR2 목록 후보에 로컬 폴더.

### 2026-12-09 · 태그 v2.53.9 · 분류 A·C
- 화면·서버만(맥 작업 없음): 원노드와 맞춤(RunningHub 없는 모델 표시, 포인트 줄, 서버 모드 SeedVR2 목록).

### 2026-12-09 · 태그 v2.53.8 · 분류 A·C
- 화면만(맥 작업 없음): 앱 기본이 RunningHub일 때 SeedVR2 이름 목록·제출 직전 검사.

### 2026-12-09 · 태그 v2.53.7 · 분류 A·C
- 화면만(맥 작업 없음): RunningHub에서 SeedVR2 업스케일.

### 2026-12-09 · 태그 v2.53.6 · 분류 A·C
- 화면만(맥 작업 없음): 검색 대기열, 첫 로컬 전환 시 RH 이름 비움.

### 2026-12-09 · 태그 v2.53.5 · 분류 A·C
- 화면만(맥 작업 없음): 앱 기본 백엔드 전환에도 모델 설정 교체.

### 2026-12-09 · 태그 v2.53.4 · 분류 A·C
- 화면/서버만(맥 작업 없음): 직접 입력 이름 확인, 로컬/RunningHub 모델 따로 기억.

### 2026-12-09 · 태그 v2.53.3 · 분류 A·C
- 화면/서버만(맥 작업 없음): RunningHub 모델 고르기 창 개편, 없는 모델 생성 전 차단 문구.

### 2026-12-09 · 태그 v2.53.2 · 분류 A·C
- 화면/서버만(맥 작업 없음): 설정 모델 칸 RunningHub 검색.

### 2026-12-09 · 태그 v2.53.1 · 분류 A·C
- 화면/서버만(맥 작업 없음): ComfyUI 없으면 클라우드 기본·로컬 선택 차단, 카드 RunningHub 전환 안내, Face Refine 모델 안내.

### 2026-12-09 · 태그 v2.53.0 · 분류 B
- `macos/Canvers/WebController.swift`: RunningHub 충전/구독 페이지(`www.runninghub.ai/*vip-rights*`)는 앱 안이 아니라 시스템 브라우저로 연다.
- 맥 할 일: 다시 빌드해 설정의 "포인트 충전하기"가 Safari 로 열리는지 확인(Windows 에서는 빌드 불가, 미확인).

### 2026-12-09 · 태그 v2.52.0 · 분류 A·C
- 요약: 이미지 입력의 갤러리 창 안에서 에셋 라이브러리 선택
- 변경 파일: src/**, 버전 파일
- 맥 할 일: 없음

### 2026-12-09 · 태그 v2.51.0 · 분류 A·C
- 요약: 이미지 입력에서 에셋 불러오기, 결과 에셋 등록 창
- 변경 파일: src/**, 버전 파일
- 맥 할 일: 없음

### 2026-12-09 · 태그 v2.50.1 · 분류 A·C
- 요약: RunningHub에서 안 되는 H3 생성 옵션은 빼고 생성, Acc LoRA 특별 처리 제거
- 변경 파일: src/**, server-lib/cloud/**, 버전 파일
- 맥 할 일: 없음

### 2026-12-08 · 태그 v2.50.0 · 분류 A·C
- 요약: RunningHub 과금 방지(중지 즉시 취소, 새로고침 때 다시 보내지 않음), H3 GPU 24/48GB, 카드 삭제·새 캔버스에서 화면이 멈추던 수정
- 변경 파일: src/**, server-lib/cloud/**, 버전 파일 (src-tauri 는 버전만)
- 맥 할 일: 없음(원격 화면이 바뀜). 맥 앱 빌드는 필요 없음

### 2026-12-08 · 커밋 (Release 2.49.0) · 태그 v2.49.0 · 분류 A
- 요약: 카드별 [로컬 | RunningHub] 스위치.
- 변경 파일: src/ 화면 코드, server-lib/cloud/comfy.mjs
- 맥 할 일: 없음
- 주의: 서버 PC 의 원노드 팩 v1.76.1 이상 필요

### 2026-12-08 · 커밋 (Release 2.48.1) · 태그 v2.48.1 · 분류 A
- 요약: RunningHub 상태에서도 에셋 등록·디렉터 에셋 선택 가능.
- 변경 파일: src/ 화면 코드
- 맥 할 일: 없음

### 2026-12-08 · 커밋 (Release 2.48.0) · 태그 v2.48.0 · 분류 A
- 요약: RunningHub 상태에서도 에셋 참조 가능, 로컬 전용 기능은 연두색 점이 붙고 서버 PC 에서 실행(노드 v1.76.0).
- 변경 파일: serve.mjs, server-lib/cloud/(local.mjs 신규), src/ 화면 코드
- 맥 할 일: 없음 (원격 서버 화면에 반영)
- 주의: 서버 PC 의 원노드 팩 v1.76.1 이상 필요

### 2026-12-08 · 커밋 (Release 2.47.1) · 태그 v2.47.1 · 분류 A
- 요약: Qwen 2.1 모델 파일 자동 선택 수정.
- 변경 파일: src/backend/studio.ts.
- 맥 할 일: 없음.

### 2026-12-08 · 커밋 (Release 2.47.0) · 태그 v2.47.0 · 분류 A
- 요약: 클라우드에서 영상 후처리·H3 7+1, H3 이미지 16MP, Qwen 2.1 I2I 수정. 화면/서버만 변경.
- 변경 파일: server-lib/cloud/, src/.
- 맥 할 일: 없음.

### 2026-12-08 · 커밋 (Release 2.46.0) · 태그 v2.46.0 · 분류 A
- 요약: 클라우드(RunningHub) 백엔드 전환, 로컬에서 설치 안 된 노드 항목 "설치 필요" 표시. 화면/서버만 변경.
- 변경 파일: server-lib/cloud/ (새), serve.mjs, vite.config.ts, src/.
- 맥 할 일: 없음(원격 전용 앱이라 서버 쪽 변경은 서버를 다시 시작하면 반영).

### 2026-12-07 · 커밋 (Release 2.45.0) · 태그 v2.45.0 · 분류 A
- 모드 등록에 갤러리·내 컴퓨터 파일 추가(노드 v1.72.0). 화면/서버만 변경, 맥 앱 할 일 없음. 변경: src/refmod/create.js, src/refmod/gallery.js, serve.mjs, vite.config.ts.

### 2026-12-07 · 커밋 (Release 2.44.0) · 태그 v2.44.0 · 분류 A
- Asset 탭(에셋 + 모드). 화면만 변경, 맥 앱 할 일 없음. 변경: src/refmod/*, panels/ModsPanel.tsx, LibraryPanel.tsx, AssetDialog.tsx, App.tsx.

### 2026-12-07 · 커밋 (Release 2.43.0) · 태그 v2.43.0 · 분류 A
- 프롬프트 기록(🕘)과 H3 RefMod 카드(노드 v1.71.0). 화면/서버만 변경, 맥 앱 할 일 없음. 변경: PromptTools.tsx, promptHistory.ts, prompt_history.js, h3.ts, more.ts, run.ts, registry, SettingsPanel.tsx, serve.mjs.

### 2026-12-05 · 커밋 (Release 2.42.0) · 태그 v2.42.0 · 분류 A
- 요약: 카메라 "문장에 수치 넣기", CW/CCW 표시, H3 이미지 Save Prompt(노드 v1.69.0).
- 변경 파일: src/camera/, src/backend/camera.ts, src/canvas/PromptTools.tsx, 버전 파일
- 맥 할 일: 없음
- 주의: 수치 옵션은 ComfyUI-TJ_NODE v2.36.0 이상

### 2026-12-05 · 커밋 (Release 2.41.1) · 태그 v2.41.1 · 분류 A
- 요약: 카메라 H 좌/우 이름 바로잡기, 높이를 바꿔도 고른 앵글 유지(노드 v1.68.1).
- 변경 파일: src/camera/camera_panel.js, src/camera/camera_scene.js, 버전 파일
- 맥 할 일: 없음
- 주의: 좌우 이름은 ComfyUI-TJ_NODE v2.34.0 이상의 카메라 문장 기준

### 2026-12-05 · 커밋 (Release 2.41.0) · 태그 v2.41.0 · 분류 A
- 요약: 카메라 패널 개선, 프롬프트 카드 Save Prompt(노드 STUDIO_ONE v1.68.0).
- 변경 파일: src/camera/, src/canvas/PromptTools.tsx, src/backend/translate.ts, src/i18n.cards.ts, 버전 파일
- 맥 할 일: 없음
- 주의: 실제 저장·LLM·렌더 미확인

### 2026-12-05 · 커밋 (Release 2.40.0) · 태그 v2.40.0 · 분류 A
- 요약: 카메라 컨트롤 카드 추가, 프롬프트 카드의 카메라 입력(노드 STUDIO_ONE v1.67.0 이식).
- 변경 파일: src/camera/, src/backend/camera.ts, src/canvas/CameraBody.tsx 외 카드·엔진 파일, serve.mjs·vite.config.ts(프록시 `/tj/camera`), 버전 파일
- 맥 할 일: 없음 (원격 전용 앱, 접속하는 서버가 2.40.0 이상이면 보임)
- 주의: ComfyUI-TJ_NODE v2.32.0 이상 필요. 실제 렌더·실제 LLM 미확인

### 2026-12-03 · 커밋 (Release 2.39.0) · 태그 v2.39.0 · 분류 A
- 요약: 에셋 라이브러리 카테고리 관리 창(추가·이름 변경·순서·삭제)과 실시간 카테고리 목록(노드 v1.64.0 이식).
- 변경 파일: src/backend/assetlib.ts, src/panels/CategoryManager.tsx, src/panels/LibraryPanel.tsx, src/canvas/Pickers.tsx, src/styles.css, src/i18n.cards.ts, 버전 파일
- 맥 할 일: 없음
- 주의: ComfyUI(노드 a96bfd4) 재시작 필요, 드래그 순서 변경은 실제 마우스로 미확인

### 2026-12-01 · 커밋 (Release 2.38.1) · 태그 v2.38.1 · 분류 A
- 요약: 카드의 모델·LoRA 목록이 선택 상자에 마우스를 올리거나 창으로 돌아올 때 자동 갱신(3초 캐시, 바뀔 때만 다시 그림).
- 변경 파일: src/backend/options.ts, src/ui/SearchSelect.tsx, src/ui/Controls.tsx, 버전 파일
- 맥 할 일: 없음
- 주의: 설정 화면의 모델 목록은 그대로(다시 열어야 갱신)

### 2026-12-01 · 커밋 (Release 2.38.0) · 태그 v2.38.0 · 분류 A
- 요약: H3 이미지 카드에 Asset Library 입력(@이름 → <Picture N>), R2I 자동 향상 입력을 공식 모양으로. 실행 파일 원본 scripts/windows/wait-and-start-canvers.bat 보관.
- 변경 파일: src/engine/more.ts, src/registry/index.ts, src/i18n.cards.ts, scripts/windows/wait-and-start-canvers.bat, 버전 파일
- 맥 할 일: 없음(화면/서버만, 원격 앱은 서버 업데이트로 반영)
- 주의: 실제 렌더·실제 LLM 향상 미검증

### 2026-11-25 · 릴리즈 v2.37.0 · 분류 A
- 요약: Moss I2I Depth·EDIT 엔진, Turbo Mode(설정에서 터보 LoRA 지정). 화면/서버만 바뀜.
- 맥 할 일: 없음(맥 앱 1.0.0 그대로, 서버 갱신으로 반영).

### 2026-11-25 · 릴리즈 v2.36.2 · 분류 A
- 요약: 로컬 LLM 모델이 없는 PC 에서 NO_GGUF 자리표시자 대신 안내 문구 표시(`src/backend/llm.ts`). 화면/서버만 바뀜.
- 맥 할 일: 없음(맥 앱은 원격 화면을 그대로 열므로 서버 갱신만으로 반영). 맥 앱 버전 변화 없음(1.0.0).

### 2026-11-21 · `main` 에 맥 브랜치 합침 · 태그 `mac-v1.0.0`(맥) · 분류 B(맥) + D
- 요약: 맥 앱 1.0.0(`macos/`, Xcode Swift + WKWebView, 원격 전용)을 `main` 에 합침. README 에 Windows·맥 데스크톱 앱 섹션 추가, `CLAUDE.md`·명세서에 "실제 구현은 Swift" 반영.
- 변경 파일: `macos/**`(신규), `README.md`, `docs/DESKTOP_APP_MACOS.md`, `docs/MAC_HANDOFF.md`, `CLAUDE.md`
- 맥 할 일: `git pull --ff-only origin main` 로 `main` 기준으로 옮겨 타기(브랜치 `mac/desktop-app` 은 합쳐졌으니 이후 작업은 새 `mac/<주제>` 브랜치로). 못 한 시험(다운로드·영상·한글 입력·단축키·⇄ 버튼 대응)과 서명·공증.
- 주의: Windows 앱(`v2.x`)은 변경 없음. 맥 앱 버전은 독립(1.0.0)이라 `package.json` 버전을 따라가지 않는다.

### 2026-11-21 · 커밋 `f3817ec` · 태그 없음 · 분류 D
- 요약: 이 인수인계 문서(`MAC_HANDOFF.md`)와 "커밋마다 갱신" 규칙(`CLAUDE.md`) 추가.
- 변경 파일: `docs/MAC_HANDOFF.md`, `CLAUDE.md`
- 맥 할 일: 1절 순서로 `git pull` 후 이 문서를 읽고 시작.
- 주의: 코드 변경 없음. 문서만 바뀐 커밋은 이후 5절에 일일이 적지 않고, 코드·릴리즈 커밋만 적는다.

### 2026-11-21 · 커밋 `0303fa7` · 태그 없음 · 분류 D
- 요약: 맥 앱 작업 명세서 추가(원격 전용 얇은 앱, 서명·공증·업데이트·CI, 시험 항목, 결정 사항).
- 변경 파일: `docs/DESKTOP_APP_MACOS.md`
- 맥 할 일: 명세서 정독 → 11절 결정 사항을 사용자에게 확인.
- 주의: 코드 변경 없음.

### 2026-11-18 · 커밋 `5e95e13` · 태그 `v2.36.1` · 분류 B + C
- 요약: 앱이 비정상 종료돼 남은 서버(node.exe)가 업데이트 설치를 막던 문제 수정(시작할 때·업데이트 직전에 남은 서버 정리).
- 변경 파일: `src-tauri/src/lib.rs`(`kill_stale`, `start_server`), `CHANGELOG.md`, 버전 4곳
- 맥 할 일: 없음(이 코드는 **Windows 전용**: PowerShell·`node.exe`). 맥 앱은 서버를 띄우지 않으므로 `#[cfg(windows)]` 로 격리해야 함(명세서 4절 1항).
- 주의: 지금 `lib.rs` 는 `#[cfg]` 로 맥을 구분하지 않는다 → **맥에서 그대로 컴파일하면 `node.exe` 를 찾다가 실패**한다. 맥 작업 1순위.

### 2026-11-18 · 커밋 `3fb6017` · 태그 `v2.36.0` · 분류 A + B + C
- 요약: 노드 5dcc490 이식(H3 이미지 라이브 프리뷰, 갤러리 frames 분리 탭, 영상 포스터 캐시 키) + 데스크톱 앱 "연결 화면으로 돌아가기"(⇄ 버튼, Ctrl+Shift+K).
- 변경 파일: `src-tauri/src/lib.rs`(`SWITCH_JS`, `on_page_load`, 메뉴 항목), `src/backend/preview.ts`·`h3Image.ts`·`studio.ts`, `src/engine/run.ts`·`more.ts`, `src/registry/index.ts`, `src/panels/AssetsPanel.tsx`·`AssetDialog.tsx`, `src/director/DirectorView.tsx`, `src/i18n.cards.ts`
- 맥 할 일: ⇄ 버튼 이동 주소가 `http://127.0.0.1:8775/canvers/connect` 로 박혀 있다 → 맥(서버 없음)에서는 `tauri://localhost/connect.html` 로 바꿔야 함(명세서 3절 6항).
- 주의: 갤러리 탭·이미지 프리뷰는 실제 렌더/화면 확인 못 함(맥과 무관).

### 2026-11-18 · 커밋 `87baca9` · 태그 `v2.35.1` · 분류 B + C
- 요약: 앱 창을 하나로 고정(새 창을 요청하는 링크·로그인 팝업은 지금 창에서 열림).
- 변경 파일: `src-tauri/src/lib.rs`(창을 `setup` 에서 만들고 `on_new_window` 로 막음), `src-tauri/tauri.conf.json`(`app.windows: []`)
- 맥 할 일: 맥 웹뷰에서 팝업이 같은 창에서 열리는지 시험(명세서 7절 2번).
- 주의: 맥에서는 미검증.

### 2026-11-18 · 커밋 `b5c06e7` · 태그 `v2.35.0` · 분류 A + B + C
- 요약: **Tauri 설치형 앱 최초 릴리즈**(자동 업데이트, 로컬/원격 연결 화면, https 중계, 시스템 언어 따라가기), 입력 중 포커스 유실·휠 스크롤 수정.
- 변경 파일: `src-tauri/**`(신규), `scripts/prepare-app.mjs`·`release-app.mjs`(신규), `server-lib/connection.mjs`(신규), `serve.mjs`, `src/i18n.ts`, `src/canvas/Flow.tsx`, `src/ui/Controls.tsx`, `docs/DESKTOP_APP.md`, 버전 4곳
- 맥 할 일: 맥 앱의 출발점 — 위 코드를 맥용으로 갈라내는 것이 이번 작업(명세서 전체).
- 주의: 업데이트 서명 키(`C:\Users\desig\.tauri\canvers.key`)는 Windows PC 에만 있음 → 맥/CI 에서 업데이트 파일을 만들려면 사용자가 안전하게 옮겨야 함(명세서 6-3).

> (그 이전 릴리즈 2.34.0 이하는 `CHANGELOG.md` 참고 — 모두 분류 A, 맥 영향 없음)

## 6. 맥 → Windows 보고 (맥 세션이 쓰는 곳) — 최신이 위
> 항목 양식:
> ```
> ### YYYY-MM-DD · 맥 브랜치 <mac/주제> · 커밋 <해시>
> - 한 일 / 빌드 결과(성공·실패, 에러 앞부분) / 시험한 항목 번호와 결과
> - Windows 세션에 요청할 것(예: 이 파일 합쳐 주세요, 이 결정이 필요합니다)
> ```

### 2026-12-02 · `main` · 맥 앱 1.0.2 (태그 `mac-v1.0.2`)
- 한 일: 창 제목에 버전 표시("AI ONE Studio Canvers v1.0.2", 번들 버전에서 읽음). `mac-v1.0.1` 아이콘 수정은 이미 main 에 합쳐짐. 분류 B(맥). Windows 쪽 영향 없음.

### 2026-12-02 · 맥 브랜치 `mac/desktop-app` · 맥 앱 1.0.1 (태그 `mac-v1.0.1`)
- 한 일: PC 쪽 v2.36.2~2.38.1(모두 분류 A)을 확인 → 맥 앱은 원격 화면을 그대로 열므로 **새 빌드 불필요**(서버가 2.38.1 이면 맥에서도 바로 반영). 앱 아이콘 수정(1.0.1, `AppIcon` 에셋 카탈로그)은 `mac/desktop-app` 에만 있었으므로 `origin/main` 을 이 브랜치에 합쳤다(충돌 없음, Release 빌드 성공).
- Windows 세션에 요청: `mac/desktop-app` 을 `main` 에 합쳐 주세요(1.0.1 아이콘 수정이 main 에 아직 없음 — main 의 `macos/Canvers/icon.icns` 는 옛 방식).

_(아직 없음)_

## 7. 맥 세션이 지킬 것 (요약)
- 시작할 때 `git pull --ff-only` → 이 문서 2·5절을 읽고 **마지막으로 처리한 커밋** 이후 항목만 처리한다.
- 비밀(서명 키, Apple 인증서·암호, 업데이트 키)은 어디에도 기록하지 않는다. 저장소는 **공개**다.
- `src-tauri/` 를 고칠 때 **Windows 빌드가 깨지지 않게** 맥 전용은 `#[cfg(target_os = "macos")]` / `tauri.macos.conf.json` 으로만 분리한다(공통 파일을 맥 기준으로 바꾸지 말 것).
- 시험 못 한 것은 "못 함"이라고 정확히 적는다. 빌드 성공과 실행 확인은 다른 말이다.
- 버전 올림·태그·릴리즈는 **사용자가 시켰을 때만**(Windows 세션과 같은 규칙).

### 2026-11-21 · 맥 브랜치 `mac/desktop-app` · 맥 앱 1.0.0 (태그 `mac-v1.0.0`)
- 한 일: `macos/` 에 **Xcode 프로젝트(Swift + WKWebView)** 로 맥 앱을 만들었다(원격 전용, 연결 화면, 맥 메뉴, 한 창, 다운로드→~/Downloads, 업데이트 알림). Tauri/Rust 는 쓰지 않았다(맥에 Rust 없음). 버전은 맥 앱 독립 1.0.0, 릴리즈 태그는 `mac-vX.Y.Z`(Windows 의 `v2.x` 와 분리, `latest` 로 잡히지 않게 함 — Windows 자동 업데이트가 `latest.json` 을 읽기 때문).
- 시험: `xcodebuild` Debug/Release 빌드 성공, 실행, `canvers.tjtj.cloud` 입력 → Cloudflare 로그인 → Canvers 화면 열림, 재실행 시 로그인 유지 확인. **못 한 것**: 다운로드·영상 재생·한글 입력·단축키·⇄ 버튼, 서명·공증(지금은 ad-hoc 서명, 첫 실행은 우클릭 → 열기).
- Windows 세션에 요청: `DESKTOP_APP_MACOS.md` 의 "같은 Tauri 프로젝트" 방침과 달라졌다(Swift 앱). 방침 확인 필요. `src-tauri/` 는 건드리지 않았다.
