import { create } from 'zustand';
import { KO_CARDS } from './i18n.cards';
import { KO_DIRECTOR } from './i18n.director';

export type Lang = 'ko' | 'en';

const KO: Record<string, string> = {
  // chrome
  // Director mode
  'How generation is started': '생성을 시작하는 방식', Manual: '수동', 'Approval required': '승인 후 실행', 'Step by step': '한 단계씩', Hybrid: '혼합',
  'Run next': '다음 샷 실행', 'Run all approved': '승인된 샷 모두 실행', 'Sync results': '결과 가져오기', 'Results added': '추가된 결과', 'No new results.': '새 결과가 없습니다.',
  'Manual: nothing is generated from this screen. Generate in Canvas mode.': '수동: 이 화면에서는 아무것도 생성하지 않습니다. 캔버스 모드에서 생성하세요.',
  'Approval required: each approved shot has a Run button and asks before it starts.': '승인 후 실행: 승인된 샷마다 실행 버튼이 있고, 시작 전에 물어봅니다.',
  'Step by step: "Run next" runs the next approved shot, one at a time, and asks every time.': '한 단계씩: "다음 샷 실행"이 승인된 다음 샷 하나만 실행하고, 매번 물어봅니다.',
  'Hybrid: "Run all approved" asks once, then runs the approved shots one after another and stops at the first failure.': '혼합: "승인된 샷 모두 실행"은 한 번 묻고 승인된 샷을 차례로 실행하며, 처음 실패에서 멈춥니다.',
  'Manual mode: nothing is run from this screen.': '수동 모드: 이 화면에서는 아무것도 실행하지 않습니다.', 'Only approved shots can be run.': '승인된 샷만 실행할 수 있습니다.',
  'No approved shot is waiting to run.': '실행을 기다리는 승인된 샷이 없습니다.', 'In step-by-step mode use "Run next".': '한 단계씩 모드에서는 "다음 샷 실행"을 쓰세요.', 'Use the Run button of a shot.': '샷의 실행 버튼을 쓰세요.',
  'This shot has no cards in the canvas yet. Press "Update Canvers canvas".': '이 샷은 캔버스에 카드가 아직 없습니다. "Canvers 캔버스 갱신"을 누르세요.', 'Unknown shot.': '알 수 없는 샷입니다.',
  'Make the Canvers canvas first.': '먼저 Canvers 캔버스를 만드세요.', 'The prompts changed after the canvas was made. Press "Update Canvers canvas" first.': '캔버스를 만든 뒤 프롬프트가 바뀌었습니다. 먼저 "Canvers 캔버스 갱신"을 누르세요.',
  'The linked canvas is not open.': '연결된 캔버스를 열지 못했습니다.', 'A card of this shot is missing in the canvas. Press "Update Canvers canvas".': '이 샷의 카드가 캔버스에 없습니다. "Canvers 캔버스 갱신"을 누르세요.',
  'This shot is already running.': '이 샷은 이미 실행 중입니다.', 'Run these shots now? Generating uses the GPU and takes time.': '이 샷들을 지금 실행할까요? 생성은 GPU를 쓰고 시간이 걸립니다.',
  'A shot failed. The rest were not started.': '샷 하나가 실패했습니다. 나머지는 시작하지 않았습니다.', 'Cancelled. The rest were not started.': '취소했습니다. 나머지는 시작하지 않았습니다.',
  Picked: '선택됨', 'Pick this result': '이 결과 선택',
  'Card made for each shot': '샷마다 만들 카드', 'Make Canvers canvas': 'Canvers 캔버스 만들기', 'Update Canvers canvas': 'Canvers 캔버스 갱신', 'Open in Canvas': '캔버스에서 열기',
  'Save the project to keep the link to this canvas.': '이 캔버스와의 연결을 남기려면 프로젝트를 저장하세요.', 'Add at least one shot first.': '먼저 샷을 하나 이상 추가하세요.',
  'Cards made': '만든 카드', 'Cards updated': '갱신한 카드', 'Cards made again (deleted in the canvas)': '다시 만든 카드 (캔버스에서 지워져 있었음)',
  'Prompts you changed in the canvas were kept (shots)': '캔버스에서 직접 고친 프롬프트는 그대로 둠 (샷)', 'Shots that are no longer in the project (their cards were left alone)': '프로젝트에서 빠진 샷 (카드는 그대로 둠)',
  'Shots with an empty prompt': '프롬프트가 빈 샷', 'Shots with assets (assets are not connected to cards yet)': '에셋이 있는 샷 (에셋은 아직 카드에 연결되지 않음)', 'Not built': '만들지 못함', 'Nothing to change.': '바꿀 것이 없습니다.',
  'Director projects': '디렉터 프로젝트', 'No Director projects yet.': '아직 디렉터 프로젝트가 없습니다.', scenes: '씬', shots: '샷',
  'Plan the film here: brief, story, scenes and shots. Nothing is generated from this screen.': '여기서 영상을 기획합니다: 브리프, 스토리, 씬, 샷. 이 화면에서는 아무것도 생성하지 않습니다.',
  'New project': '새 프로젝트', 'Project name': '프로젝트 이름', 'That name cannot be used as a file name.': '이 이름은 파일 이름으로 쓸 수 없습니다.',
  'This project has unsaved changes. Continue?': '저장하지 않은 변경이 있습니다. 계속할까요?', 'Read-only (saved by a newer version)': '읽기 전용 (더 새 버전에서 저장됨)',
  'Not saved': '저장 안 됨', Brief: '브리프', Story: '스토리', 'Scenes & shots': '씬 / 샷', Title: '제목', Purpose: '목적', Audience: '대상',
  Tone: '분위기', Notes: '메모', 'Brief approved': '브리프 승인', Logline: '한 줄 요약', Synopsis: '시놉시스', Draft: '초안', Approved: '승인본',
  'Replace the approved story with this draft?': '승인된 스토리를 이 초안으로 바꿀까요?', 'Approve draft': '초안 승인',
  'Nothing approved yet. Approving copies the draft here; a new draft never overwrites it.': '아직 승인된 것이 없습니다. 승인하면 초안이 여기로 복사되고, 새 초안이 이것을 덮어쓰지 않습니다.',
  'Scene title': '씬 제목', 'Scene summary': '씬 요약', Shot: '샷', Scene: '씬', Camera: '카메라', 'In this project': '이 프로젝트의 에셋',
  'No assets yet. Add some from the Asset Library below.': '아직 에셋이 없습니다. 아래 에셋 라이브러리에서 추가하세요.', 'The Asset Library is not available': '에셋 라이브러리를 쓸 수 없습니다',
  'The Asset Library is empty.': '에셋 라이브러리가 비어 있습니다.',
  Director: '디렉터', Canvas: '캔버스', Simple: '심플', Settings: '설정', Gallery: '갤러리', Nodes: '노드', Assets: '에셋',
  Models: '모델', Search: '검색', 'Search nodes…': '노드 검색…', Run: '실행', Stop: '중지', 'Run all': '전체 실행',
  Save: '저장', 'Save as': '다른 이름으로 저장', Open: '열기', New: '새로 만들기', Undo: '실행 취소', Redo: '다시 실행',
  Delete: '삭제', Duplicate: '복제', Group: '그룹', Ungroup: '그룹 해제', Lock: '잠금', Unlock: '잠금 해제',
  'Zoom to fit': '화면에 맞춤', Close: '닫기', Apply: '적용', Cancel: '취소', Download: '다운로드',
  'Add node': '노드 추가', 'Clear results': '결과 지우기', 'Copy to input': '입력으로 복사',
  // settings
  'Make this video on RunningHub? It costs points, and video costs far more than an image (7+1 cannot be used).': 'RunningHub에서 영상을 만들까요? 포인트가 들며, 영상은 그림보다 훨씬 많이 듭니다 (7+1은 쓸 수 없습니다).',
  'saved model not on RunningHub': '저장한 모델은 RunningHub에 없음', 'Models used': '사용하는 모델',
  'Make this video on RunningHub? It costs points, and video costs far more than an image.': 'RunningHub에서 영상을 만들까요? 포인트가 들며, 영상은 그림보다 훨씬 많이 듭니다.',
  'Turbo steps: 8 for an 8-step LoRA, 4 for the 4-step LoRA, 7 for pika.': '터보 스텝: 8-step LoRA는 8, 4-step LoRA는 4, pika는 7.',
  'Without a turbo LoRA it runs the full steps and costs the most.': '터보 LoRA가 없으면 전체 스텝으로 돌아 가장 많이 듭니다.',
  'Choose a turbo LoRA on the H3 Turbo card (Turbo LoRA, reference)': 'H3 터보 카드의 터보 LoRA(참조)를 고르세요',
  'Choose a turbo LoRA on the H3 Turbo card (Turbo LoRA, first/last)': 'H3 터보 카드의 터보 LoRA(첫/끝)를 고르세요',
  'Tiled upscaler is not available on RunningHub — choose the H3 upscaler': 'Tiled 업스케일러는 RunningHub에서 쓸 수 없습니다 — H3 업스케일러를 고르세요',
  'Choose the models first: Settings → Video models → MiniMax H3.': '모델을 선택하세요: 설정 → 비디오 모델 → MiniMax H3.',
  'Choose the models first: Settings → Image models': '모델을 선택하세요: 설정 → 이미지 모델',
  '(choose a model)': '(모델 선택)', '(choose)': '(모델 선택)', '(no model file found)': '(모델 파일 없음)',
  'The stored translation setting could not be read from the server, so nothing was saved. Try again in a moment.': '서버에 저장된 번역 설정을 읽지 못해 저장하지 않았습니다. 잠시 뒤 다시 눌러 주세요.',
  'Saving and checking… (free)': '저장하고 확인하는 중입니다… (무료)',
  'Files checked': '확인한 파일',
  'On RunningHub': 'RunningHub에 있는 것',
  'Check failed': '확인 실패',
  'Found': '있음',
  'Not found': '없음',
  'This kind cannot be checked': '확인할 수 없는 종류',
  'RunningHub model files': 'RunningHub 모델 파일',
  'Files found on RunningHub are added to the model lists; names it does not have cannot be chosen. Nothing is selected for you.': 'RunningHub에 있는 파일은 모델 목록에 추가되고, 없다고 확인된 이름은 고를 수 없습니다. 대신 골라 주지는 않습니다.',
  'ComfyUI models folder on this computer (optional, one per line)': '이 PC의 ComfyUI models 폴더 (선택 사항, 한 줄에 하나)',
  'Save & check': '저장하고 확인',
  'Needs install': '설치 필요',
  'Local': '로컬',
  'Costs RunningHub points': 'RunningHub 포인트가 듭니다',
  'Enter the RunningHub API key and workflow ID first (Settings).': 'RunningHub API Key와 Workflow ID를 먼저 입력하세요 (설정).',
  'There is no ComfyUI on this computer, so only RunningHub can be used.': '이 PC에 ComfyUI가 없어서 RunningHub만 쓸 수 있습니다.',
  'The app is in cloud mode. Switch the app to your local ComfyUI? Other cards stay on RunningHub.': '지금은 클라우드 모드입니다. 앱을 내 ComfyUI로 바꿀까요? 다른 카드는 RunningHub 그대로입니다.',
  'RunningHub needs the STUDIO ONE node pack v1.76 or newer.': 'RunningHub를 쓰려면 원노드 팩 v1.76 이상이 필요합니다.',
  'RunningHub: uploading': 'RunningHub: 업로드 중',
  'RunningHub: waiting for a free slot': 'RunningHub: 자리 기다리는 중',
  'RunningHub does not have this file. Type the name the same model has on RunningHub (it is remembered).': 'RunningHub에 이 파일이 없습니다. RunningHub에 있는 같은 모델의 파일 이름을 적어 주세요 (기억해 둡니다).',
  'RunningHub: generating': 'RunningHub: 생성 중',
  'RunningHub: queued': 'RunningHub: 대기 중',
  'This RunningHub task was cancelled or has expired': 'RunningHub에서 취소됐거나 만료된 작업입니다',
  'The refined part could not be joined back, so only that part is shown.': '고친 구간을 원본에 이어 붙이지 못해 그 구간만 보여 줍니다.', 'The local ComfyUI is off, so the RunningHub settings cannot be checked. Switch the app to the cloud backend in Settings.': '로컬 ComfyUI가 꺼져 있어 RunningHub 설정을 확인할 수 없습니다. 설정에서 앱을 클라우드 백엔드로 바꾸세요.', 'Select the H3 models in Settings.': '설정에서 H3 모델을 선택하세요.', 'Pick from the RunningHub list': 'RunningHub 모델 고르기', 'VAE / text encoder': 'VAE / 텍스트 인코더', 'VAE': 'VAE', 'RunningHub cannot search this kind: pick a name the app knows, or type the file name.': 'RunningHub는 이 종류를 검색할 수 없습니다. 앱이 아는 이름을 고르거나 파일 이름을 직접 입력하세요.', 'Type it in': '직접 입력', 'Checks that RunningHub has it, then uses it.': 'RunningHub에 있는지 확인한 뒤 사용합니다.', 'Not a name RunningHub has.': 'RunningHub에 없는 이름입니다.', 'Not on RunningHub': 'RunningHub에 없음', 'Finds the public items on RunningHub. Files you uploaded privately may not appear.': 'RunningHub에 공개된 항목을 찾습니다. 직접 올린 비공개 파일은 나오지 않을 수 있습니다.', 'Name (e.g. qwen, turbo)': '이름 (예: qwen, turbo)', 'Searching…': '찾는 중…', 'Trigger': '트리거', 'Nothing found.': '찾은 항목이 없습니다.', 'Show more': '더 보기', 'Search on RunningHub': 'RunningHub에서 검색', 'account': '계정', 'points left': '남은', 'points are charged': '포인트 차감', ' and ': '와 ', '⚠ RunningHub {x} missing — click to enter': '⚠ RunningHub {x} 미입력 — 눌러서 입력', '⚠ RunningHub {x} is not entered': '⚠ RunningHub {x}가 입력되지 않았습니다', 'You cannot generate with RunningHub until it is entered. Type it below and press Close.': '입력하기 전에는 RunningHub로 생성할 수 없습니다. 아래에 입력하고 닫기를 누르세요.', 'Recharge needed': '충전 필요', 'Recharge points': '포인트 충전하기', 'Open the subscription page': '구독 페이지 열기', 'Your RunningHub points are running low': 'RunningHub 포인트가 부족합니다', '{n}P left (under 1000P).': '남은 포인트가 {n}P입니다 (1000P 미만).', 'The balance is too low, so the task was not accepted.\nRecharge and generate again.': '잔액이 모자라 작업이 접수되지 않았습니다.\n충전한 뒤 다시 생성하세요.', 'A RunningHub subscription is needed': 'RunningHub 구독이 필요합니다', 'The API works only on a paid subscription account.\nSubscribe and generate again.': 'API 사용은 유료 구독 계정에서만 됩니다.\n구독한 뒤 다시 생성하세요.', 'clicked at frame': '클릭한 프레임', 'Stop on a scene and click the face (one person)': '장면에서 멈추고 얼굴을 클릭하세요 (한 명)', 'The local backend is not connected, so this was not run.': '로컬 백엔드가 연결되어 있지 않아 실행하지 않았습니다.', 'Not available on RunningHub, generating without': 'RunningHub에서 사용할 수 없어 빼고 생성합니다',
  'RunningHub cancel failed': 'RunningHub 취소 실패',
  'If the task keeps running you are charged. Task number': '작업이 계속 돌면 과금됩니다. 작업 번호',
  'RunningHub GPU (H3 only). 15 s at 2.0 MP needs 48 GB. 48 GB costs more points.': 'RunningHub GPU (H3 전용). 15초 2.0MP는 48GB가 필요합니다. 48GB는 포인트가 더 듭니다.',
  'There are RunningHub tasks left. They are charged if they run to the end. Cancel them?': 'RunningHub에 남은 작업이 있습니다. 끝까지 돌면 과금됩니다. 취소할까요?',
  'The page was closed while this was being sent to RunningHub. It was not sent again: check your RunningHub task list.': 'RunningHub로 보내는 중에 화면이 닫혔습니다. 다시 보내지 않았으니 RunningHub 작업 목록을 확인하세요.',
  'RunningHub API key': 'RunningHub API 키',
  'Saved (type only to change)': '저장됨 (바꿀 때만 입력)',
  'Workflow ID': '워크플로 ID',
  'Instance': '인스턴스',
  '(same as the H3 video choice)': '(H3 영상에서 고른 것과 같게)',
  'Diffusion model': '생성 모델',
  'Checkpoint': '체크포인트',
  'Not available on RunningHub': 'RunningHub에서는 사용할 수 없습니다',
  'Backend': '백엔드', 'In use': '사용 중', 'Local ComfyUI': '로컬 ComfyUI', 'Cloud (RunningHub)': '클라우드 (RunningHub)', 'Needs your own ComfyUI': '내 ComfyUI 가 필요합니다',
  'Never switches by itself. It can only be changed on the computer running Canvers.': '자동으로 바뀌지 않습니다. Canvers 를 실행하는 컴퓨터에서만 바꿀 수 있습니다.',
  'Switch to the cloud backend? Everything you generate there costs RunningHub points. Images, MiniMax H3 video and music can be made there; LTX 2.5 video and YuE2 cover music cannot. Prompt AI and translation use OpenRouter / Connect Custom.': '클라우드 백엔드로 바꿀까요? 거기서 생성할 때마다 RunningHub 포인트가 차감됩니다. 이미지, MiniMax H3 영상, 음악을 만들 수 있고, LTX 2.5 영상과 YuE2 커버 음악은 안 됩니다. 프롬프트 AI·번역은 OpenRouter / Connect Custom 을 씁니다.',
  'This backend needs your own ComfyUI. Choose OpenRouter or Connect Custom.': '이 방식은 내 ComfyUI 가 필요합니다. OpenRouter 나 Connect Custom 을 고르세요.',
  'Cloud backend: images, prompt AI and translation': '클라우드 백엔드: 이미지·프롬프트 AI·번역',
  'ComfyUI connection': 'ComfyUI 연결', 'Server address': '서버 주소', 'Same origin (proxy)': '동일 출처(프록시)',
  Test: '테스트', Connected: '연결됨', 'Not connected': '연결 안 됨', Language: '언어',
  'LLM backend': 'LLM 백엔드', 'Local GGUF (llama.cpp)': '로컬 GGUF (llama.cpp)', 'ComfyUI TextGenerate': 'ComfyUI TextGenerate',
  OpenRouter: 'OpenRouter', 'Connect Custom': 'Connect Custom (OpenAI 호환)', 'GGUF model': 'GGUF 모델', 'Vision projector (mmproj)': '비전 프로젝터 (mmproj)',
  'Text encoder': '텍스트 인코더', 'Loader type': '로더 타입', 'API key': 'API 키', 'Text model': '텍스트 모델', 'Vision model': '비전 모델',
  'Basalt LLM server - free the GPU for this app (one setting)': 'Basalt LLM 서버 - 이 앱이 쓸 때 GPU 비우기 (공용 설정 하나)', 'On (unload Basalt while this app needs the VRAM)': '켬 (이 앱이 VRAM을 쓰는 동안 Basalt를 내림)',
  'Basalt address (this PC)': 'Basalt 주소 (이 PC)', 'Basalt API key file (only its path is stored)': 'Basalt API 키 파일 (경로만 저장됩니다)', 'C:\\path\\api-key.txt (empty = no key)': 'C:\\경로\\api-key.txt (비우면 키 없음)',
  'Basalt is not running at this address. Generations start as usual.': '이 주소에서 Basalt가 실행 중이 아닙니다. 생성은 평소처럼 시작됩니다.', 'Basalt is finishing its answer. Your job starts right after it.': 'Basalt가 답변을 마치는 중입니다. 끝나면 바로 작업을 시작합니다.',
  'Before a generation or a local LLM call of this app Basalt unloads its model; an answer it is writing is finished first. One minute after the last job it loads the model again. Other programs can still use Basalt meanwhile: their request loads the model at once, which then shares the VRAM with your job. Connect Custom with this address uses the same key file, so no key has to be typed there.': '이 앱이 생성하거나 로컬 LLM을 부르기 전에 Basalt가 모델을 내립니다. 쓰고 있던 답변은 먼저 끝냅니다. 마지막 작업이 끝나고 1분 뒤 모델을 다시 올립니다. 그동안에도 다른 프로그램은 Basalt를 쓸 수 있습니다. 요청이 오면 모델이 바로 올라오고, 그때는 VRAM을 작업과 나눠 씁니다. Connect Custom에 이 주소를 쓰면 같은 키 파일을 쓰므로 키를 따로 넣지 않아도 됩니다.',
  'Base URL': '기본 URL', Model: '모델', 'Context size': '컨텍스트 크기', 'Connect & test': '연결 및 테스트',
  'Key is kept in server memory only.': '키는 서버 메모리에만 보관됩니다.', 'Key stored on server': '서버에 키 저장됨',
  Temperature: '온도', 'Max tokens': '최대 토큰', 'Save LLM settings': 'LLM 설정 저장', Saved: '저장됨',
  'Output folder': '출력 폴더', 'Image models': '이미지 모델',
  // nodes (titles)
  Prompt: '프롬프트', 'Prompt Concatenator': '프롬프트 결합', 'Prompt Enhancer': '프롬프트 강화', 'Image Describer': '이미지 설명',
  'LLM (TJ)': 'LLM (TJ)', 'Image Generate': '이미지 생성', 'Image Edit': '이미지 편집', Inpaint: '인페인트', Outpaint: '아웃페인트',
  'Remove Background': '배경 제거', 'Face Swap': '얼굴 교체', Upscale: '업스케일', 'Video Generate': '비디오 생성',
  Crop: '자르기', Resize: '크기 조정', Blur: '블러', Levels: '레벨', 'Rotate and flip': '회전/반전', 'Color correction': '색 보정',
  Sharpen: '선명하게', Grayscale: '흑백', Threshold: '임계값', Posterize: '포스터화', 'Hue Rotate': '색상 회전', Vignette: '비네트',
  Pixelate: '픽셀화', Blend: '블렌드', Invert: '반전', Channels: '채널', 'Color palette': '색상 팔레트', 'Extract Video Frame': '비디오 프레임 추출',
  'Matte Grow/Shrink': '마스크 확장/축소', Painter: '페인터', Import: '가져오기', Export: '내보내기', Preview: '미리보기', Router: '라우터',
  Compare: '비교', 'Sticky Note': '메모', Number: '숫자', Text: '텍스트', Toggle: '토글', Seed: '시드',
  // categories
  'Text / LLM': '텍스트 / LLM', Image: '이미지', Video: '비디오', Edit: '편집', Matte: '마스크', Utility: '유틸리티', Data: '데이터',
  // node bodies
  'Replace…': '바꾸기…', 'Choose file…': '파일 선택…', 'or drop a file on the canvas': '또는 캔버스에 파일을 끌어다 놓으세요', 'Connect A and B': 'A와 B를 연결하세요',
  'Nothing connected yet': '아직 연결된 것이 없습니다', Advanced: '고급', 'Open painter': '페인터 열기', planned: '예정',
  Mask: '마스크', Paint: '페인트', Brush: '브러시', Eraser: '지우개', Size: '크기', Fill: '채우기', Empty: '비우기', Clear: '초기화',
  'Aspect ratio': '화면 비율', 'Size (MP)': '크기 (MP)', Steps: '스텝', Guidance: '가이던스', Sampler: '샘플러', Scheduler: '스케줄러', 'Negative prompt': '네거티브 프롬프트',
  Batch: '배치', 'LoRA 1': 'LoRA 1', 'LoRA 2': 'LoRA 2', 'LoRA 1 strength': 'LoRA 1 강도', 'LoRA 2 strength': 'LoRA 2 강도', Denoise: '디노이즈',
  'System prompt': '시스템 프롬프트', 'Temperature (0 = settings)': '온도 (0 = 설정값)', Guidelines: '지침', 'Write in English': '영어로 작성', For: '용도',
  'Describe as': '설명 방식', 'Extra guidelines': '추가 지침', Separator: '구분자', 'Add-ons': '추가', Texts: '텍스트', Images: '이미지',   'Left px': '왼쪽 px', 'Top px': '위 px', 'Right px': '오른쪽 px', 'Bottom px': '아래 px', 'File name': '파일 이름', Note: '메모', Value: '값', Scale: '배율', 'Final scale': '최종 배율',
  Radius: '반경', Amount: '양', Level: '레벨', Degrees: '각도', Strength: '강도', Softness: '부드러움', 'Block size': '블록 크기', Opacity: '불투명도', Mode: '모드',
  Brightness: '밝기', Contrast: '대비', Saturation: '채도', Warmth: '색온도', Gamma: '감마', 'Black point': '블랙 포인트', 'White point': '화이트 포인트', Channel: '채널',
  'Canvas width': '캔버스 너비', 'Canvas height': '캔버스 높이', Feather: '페더', 'Position %': '위치 %', Colors: '색상',   // simple mode
  Generate: '생성', Reference: '참조', Options: '옵션', Enhance: '프롬프트 강화', 'Use as reference': '참조로 사용', 'To canvas': '캔버스로',
  'Describe your image…': '만들고 싶은 이미지를 설명하세요…', 'Describe what you want below and press Generate.': '아래에 원하는 것을 적고 생성을 누르세요.',
  'Leave empty to use the built-in proxy (recommended).': '비워두면 내장 프록시를 사용합니다 (권장).',
  'Write a prompt first.': '먼저 프롬프트를 입력하세요.', Restore: '되돌리기',
  'Load workflow (API JSON)…': '워크플로우 불러오기 (API JSON)…', 'Replace workflow…': '워크플로우 바꾸기…', 'ComfyUI Workflow': 'ComfyUI 워크플로우', Workflow: '워크플로우', 'Prompt field': '프롬프트 칸', 'Image 1 field': '이미지 1 칸', 'Image 2 field': '이미지 2 칸', 'Video field': '비디오 칸', 'Seed field': '시드 칸',
  'Music models': '음악 모델', 'Music Generate': '음악 생성', Audio: '오디오', 'Length (s)': '길이 (초)', Key: '키', Lyrics: '가사', Style: '스타일',
  'Video models': '비디오 모델', 'First frame': '첫 프레임', 'Last frame': '마지막 프레임', 'Stage-2 sigmas': '2단계 시그마',
  'Model downloads': '모델 다운로드', 'Start the server with COMFY_DIR=<ComfyUI folder> to download here. Links below open in your browser.': '서버를 COMFY_DIR=<ComfyUI 폴더> 로 실행하면 여기서 바로 내려받습니다. 지금은 링크가 브라우저에서 열립니다.',
  'Open melody editor': '멜로디 에디터 열기', 'empty — open the editor': '비어 있음 — 에디터를 여세요', Play: '재생', Record: '녹음', notes: '음표', bars: '마디', Bars: '마디', 'overlapping notes dropped': '겹친 음 제외', 'Melody Editor': '멜로디 에디터', 'Melody (ABC)': '멜로디 (ABC)',
  'Click = add note · drag = move · drag right edge (or Shift+drag) = length · double-click / right-click = delete · Space = play': '클릭 = 음 추가 · 드래그 = 이동 · 오른쪽 끝 드래그(또는 Shift+드래그) = 길이 · 더블클릭/우클릭 = 삭제 · 스페이스 = 재생',
  // messages
  'Nothing here yet.': '아직 아무것도 없습니다.', 'Connect an input first.': '먼저 입력을 연결하세요.',
};
for (const [k, v] of Object.entries(KO_CARDS)) if (!(k in KO)) KO[k] = v;
for (const [k, v] of Object.entries(KO_DIRECTOR)) if (!(k in KO)) KO[k] = v;

interface LangState { lang: Lang; setLang: (l: Lang) => void }

const read = (): Lang => {
  // a language picked in Settings wins; otherwise the system language (Korean -> Korean, anything else -> English)
  try { const v = localStorage.getItem('canvers.lang'); if (v === 'en' || v === 'ko') return v; } catch { /* ignore */ }
  return /^ko/i.test(typeof navigator === 'undefined' ? '' : navigator.language) ? 'ko' : 'en';
};

/** the desktop app's shell (menu, update dialog) follows the language too: tell the local server (ignored where there is none) */
const report = (lang: Lang) => { try { void fetch('/canvers/applang', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ lang }) }).catch(() => undefined); } catch { /* ignore */ } };

export const useLang = create<LangState>((set) => ({
  lang: read(),
  setLang: (lang) => {
    try { localStorage.setItem('canvers.lang', lang); } catch { /* ignore */ }
    report(lang);
    set({ lang });
  },
}));
report(useLang.getState().lang);

/** Translate a UI string. English text is the key; unknown strings fall through unchanged. */
export function t(key: string): string {
  return useLang.getState().lang === 'ko' ? (KO[key] ?? key) : key;
}

/** Hook that re-renders on language change and returns t(). */
export function useT(): (key: string) => string {
  const lang = useLang((s) => s.lang);
  return (key) => (lang === 'ko' ? (KO[key] ?? key) : key);
}
