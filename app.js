const repoBase = "https://github.com/SJ97p/Interactive-Game-Systems-CodeMap/blob/main/";
const projectName = "Interactive Game Systems";

const evidence = {
  photonPlay: { src: "assets/evidence/photon-rhythm-play.png", caption: "플레이 중 상대 점수 표시 — 왼쪽 내 점수 1,292점이 오른쪽 화면의 상대 점수로, 반대쪽 216점도 서로 대응합니다." },
  photonResult: { src: "assets/evidence/photon-rhythm-result.png", caption: "종료 후 결과 — 최종 점수 2,133점과 5,169점이 각 화면의 내 점수·상대 점수에 대응합니다." },
};

// 사이트의 정지 이미지는 그대로 쓴다. GIF가 생기면 media/의 MP4·대표 프레임을 쓴다.
function mediaOf(item) {
  if (!item.src.endsWith(".gif")) return { poster: item.src, video: null };
  const base = item.src.replace("assets/evidence/", "assets/evidence/media/").replace(/\.gif$/, "");
  return { poster: `${base}.jpg`, video: `${base}.mp4` };
}

// 회사 원본 소스는 공개하지 않는다. 코드 칸에는 공개용으로 다시 쓴 설계 노트를 보여 준다.
function note(name, language, source) {
  return { name, language, source };
}

function graph(lines) {
  return ["flowchart LR", ...lines].join("\n");
}

const designNotes = {
  rhythmModel: note("박자 기반 타이밍 모델", "텍스트", `공개 설계 노트 — 회사 원본 소스가 아닙니다

secondsPerBeat = 60 / bpm
beatPosition = (playbackTime - musicOffset) / secondsPerBeat
scheduledTime = musicOffset + beatIndex * secondsPerBeat

포트폴리오 데모는 음악 위치를 박자 중심 데이터로 저장하고
실행 시점에 재생 시간으로 변환합니다.`),

  rhythmTool: note("채보 제작 작업 흐름", "텍스트", `공개 의사 코드 — 독립적으로 다시 작성한 요약

곡 메타데이터 선택
BPM, 오프셋, 활성 레인 설정
익명화한 채보 JSON 불러오기
박자 그리드에서 노트 기록 또는 편집
레인과 타이밍 데이터 검증
새 JSON 채보 내보내기

회사 음원, 채보 데이터, UI 에셋과 원본 소스는 포함하지 않습니다.`),

  bleFlow: note("장치 진단 상태 흐름", "텍스트", `공개 의사 코드 — 장치 프로토콜은 의도적으로 생략

Idle -> Scanning -> DeviceSelected -> Connecting -> Ready
Ready -> InputReceived -> HighlightChannel -> Ready
Ready -> RefreshRequested -> CleanupConnection -> Scanning

공개 데모는 원본 BLE 플러그인과 패킷 형식 대신
가상 장치 어댑터와 의미 없는 테스트 채널을 사용합니다.`),

  bleBoundary: note("어댑터 책임 경계", "텍스트", `공개 인터페이스 개요

IDeviceScanner
  scan(): DeviceSummary[]

IDeviceConnection
  connect(deviceId)
  disconnect()
  observeState()
  observeInput()

DiagnosticsView
  renderConnectionState(state)
  flashInputChannel(channel)

회사 코드를 복사한 것이 아닌, 포트폴리오용 일반화 설계입니다.`),

  poseFlow: note("포즈 데이터 파이프라인", "텍스트", `공개 아키텍처 요약

Camera -> Pose inference -> Coordinate normalization
       -> Local relay -> Independent Unity consumers
       -> Rigging prototype / pose-classification consumer

목적지 세부 정보, 내부 스키마, 제품 식별자와
원본 패키징 실행 파일은 의도적으로 제외했습니다.`),

  poseEvaluation: note("실행 환경 선정 기록", "텍스트", `정성적 기술 검증

Candidates: Python, Linux runtime, Web runtime
Checks: camera compatibility, frame mode support, motion continuity,
        visual jitter, and landmark stability
Decision: Web runtime selected after hands-on comparison

카메라 출력과 관절 오버레이를 보며 움직임의 연속성과 흔들림을 비교했습니다.
환경별 지연 시간과 인식 정확도는 별도로 측정하지 않았습니다.`),

  serverFlow: note("서버 응용 계층 경계", "텍스트", `공개 아키텍처 요약

Unity client -> Open-source network API -> request dispatch
             -> worker queue -> database connection pool
             -> application response

인증 정보, 패킷 식별자, 스키마명, 쿼리, 주소와
서드파티 네트워크 소스는 공개하지 않습니다.`),

  scope: note("기여 범위", "텍스트", `직접 구현
- BPM 채보 작업 흐름과 Unity 제작 도구
- BLE 연결 장면 UI와 진단 흐름
- Web 설정 및 데이터 중계 응용
- Unity와 서버 응용 기능 통합

수정 또는 통합
- 기존 사내 BLE 연결 모듈
- 공개 MediaPipe 및 리깅 예제
- 오픈 소스 네트워크 API

외부 기술 및 팀원 담당
- 저수준 BLE 플러그인
- 포즈 추론 모델
- 포즈 분류기 학습 로직
- 서드파티 Unity 에셋`)
};

const nodes = {
  overview: {
    title: "인터랙티브 게임 시스템",
    summary: "하나의 2열 × 3단 BLE 타격 장치를 격투와 리듬이라는 두 플레이 규칙으로 확장한 시스템 통합 포트폴리오",
    intent: "공통 장치의 실제 타격 입력을 격투게임에서는 카메라 포즈와, 리듬게임에서는 음악의 노트 타이밍과 결합해야 했습니다.",
    issue: "연결 성공만으로는 센서 정상을 알 수 없었고, 포즈 전달 환경과 실시간 키 입력 녹화 시점에 의존한 리듬 채보도 각각 불안정했습니다.",
    final: "격투·리듬 두 게임이 함께 쓰는 장치의 연결·진단 화면을 만들고, 리듬의 BPM 채보 도구와 격투의 포즈 데이터 도구를 각각 맡았습니다. 두 게임 본체와 자세·타격 결합 판정은 팀원·기존 코드입니다.",
    next: "각 사례에서 담당 구현과 결과를 확인할 수 있습니다. 채보·BLE는 재구성한 데모로, Photon은 두 클라이언트 실행 화면으로 소개합니다.",
    graph: graph([
      'O["2열 × 3단 BLE 타격 장치"] --> B["연결·6개 입력 진단"]',
      'B --> F["격투게임 판정"]',
      'B --> R["리듬게임"]',
      'P["카메라 포즈 데이터"] --> F',
      'F --> J["자세 + 타격 위치 결과"]',
      'R --> C["상·중단 4개 입력"]',
      'C --> T["BPM 채보 도구"]',
      'O --> S["게임 서버 통합"]'
    ]),
    links: { "BPM 채보 도구": "rhythm", "연결·6개 입력 진단": "ble", "카메라 포즈 데이터": "pose", "격투게임 판정": "pose", "리듬게임": "rhythm", "게임 서버 통합": "server" },
    notes: [designNotes.scope]
  },

  rhythm: {
    title: "BPM 리듬 채보 편집기",
    summary: "사람의 시간 감각에 의존한 채보를 BPM 중심 제작·재생 방식으로 전환",
    intent: "작업자마다 달라지는 노트 타이밍을 음악의 박자 체계에 맞추고 비개발자도 편집할 수 있어야 했습니다.",
    issue: "음악 재생 중 4개 레인 키 입력을 실시간 녹화하고 입력 시점을 절대 시간으로 저장해, 반응 시점에 따른 박자 오차가 생기고 수정 비용도 컸습니다.",
    final: "BPM·오프셋·레인 데이터를 중심으로 EditorWindow, 기록, 편집, JSON 입출력과 인게임 타이밍을 구현했습니다.",
    next: "저를 포함한 3명의 작업자가 같은 박자 기준으로 채보를 제작했습니다. 제작 시간과 오차율의 정량 비교는 별도로 진행하지 않았습니다.",
    graph: graph([
      'A["절대 시간 기반 채보"] --> Q{"타이밍 정확도"}',
      'Q --> M["BPM + 오프셋 모델"]',
      'M --> E["Unity 편집 도구"]',
      'E --> J["채보 JSON"]',
      'J --> G["박자 기반 런타임 출력"]'
    ]),
    links: { "BPM + 오프셋 모델": "rhythm_model", "Unity 편집 도구": "rhythm_editor", "박자 기반 런타임 출력": "rhythm_runtime" },
    notes: [designNotes.rhythmModel, designNotes.rhythmTool],
    doc: "docs/case-studies/bpm-rhythm-chart-editor.md",
    demo: "demos/index.html#rhythm-demo"
  },

  rhythm_model: {
    title: "박자 기반 타이밍 모델",
    summary: "BPM과 음악 오프셋을 공통 기준으로 사용하는 데이터 모델",
    intent: "제작 화면과 인게임 재생이 동일한 음악적 기준을 사용해야 했습니다.",
    issue: "실시간 키 입력의 개별 float 시점만 저장하면 박자 의미가 사라지고, 기록 시점 자체가 편집 기준이 됩니다.",
    final: "초당 박자 길이와 오프셋을 기준으로 음악 위치와 노트 타이밍을 대응시켰습니다.",
    next: "공개 데모에서 BPM·Offset에 따라 노트의 박자 위치가 재생 시간으로 바뀌는 흐름을 확인할 수 있습니다.",
    graph: graph(['B["BPM"] --> T["박자당 초"]', 'O["오프셋"] --> C["박자 기준 시계"]', 'T --> C', 'C --> N["노트 시점"]']),
    notes: [designNotes.rhythmModel]
  },

  rhythm_editor: {
    title: "Unity 채보 제작 흐름",
    summary: "곡 설정부터 채보 기록·편집·내보내기를 하나의 EditorWindow로 연결",
    intent: "개발자가 아닌 작업자도 동일한 기준으로 채보를 만들 수 있어야 했습니다.",
    issue: "데이터와 장면 편집이 분리돼 있으면 반복 작업과 실수가 늘어납니다.",
    final: "곡 메타데이터, 활성 레인, 기록, 시각 편집과 JSON 내보내기를 한 흐름으로 묶었습니다.",
    next: "공개 데모는 원본 Unity 에디터와 구분되는 웹 예제로, 박자 기준의 편집 흐름을 재구성했습니다.",
    graph: graph(['S["곡 메타데이터"] --> W["EditorWindow"]', 'R["입력 기록"] --> W', 'W --> V["검증"]', 'V --> X["JSON 내보내기"]']),
    notes: [designNotes.rhythmTool]
  },

  rhythm_runtime: {
    title: "런타임 노트 스케줄링",
    summary: "편집 기준을 실제 인게임 노트 출력까지 일관되게 적용",
    intent: "에디터만 정확해도 런타임 출력이 다른 기준이면 박자 오차가 남습니다.",
    issue: "실시간 키 입력으로 기록한 절대 시간값이 그대로 스폰 기준이 됐습니다.",
    final: "BPM 단위의 음악 위치를 기준으로 노트가 출력되도록 런타임 방식을 변경했습니다.",
    next: "공개 데모는 테스트 패턴을 사용해 제작 기준과 재생 위치의 관계를 보여줍니다.",
    graph: graph(['J["채보 데이터"] --> C["박자 기준 시계"]', 'C --> S["시점 예약"]', 'S --> L["레인별 노트 생성"]']),
    notes: [designNotes.rhythmModel]
  },

  ble: {
    title: "BLE 장치 진단",
    summary: "연결 상태와 위치별 입력을 게임 진입 전에 확인하는 장치 설정 화면",
    intent: "현장에서 연결 실패와 센서 입력 문제를 빠르게 구분할 수 있어야 했습니다.",
    issue: "기존 연결 코드만으로는 장치 선택, 상태 확인, 재연결과 입력 진단 흐름이 부족했습니다.",
    final: "기존 모듈을 빌드 환경에 맞게 확장하고 검색·연결·상태 표시·입력 점등 UI를 구현했습니다.",
    next: "가상 장치 데모에서 연결 상태와 여섯 채널의 입력 표시를 각각 확인할 수 있습니다.",
    graph: graph([
      'P["서드파티 BLE 플러그인"] --> A["수정한 연결 계층"]',
      'A --> L["장치 목록"]',
      'A --> C["연결 상태"]',
      'A --> I["입력 스트림"]',
      'L --> U["진단 UI"]',
      'C --> U',
      'I --> U'
    ]),
    links: { "수정한 연결 계층": "ble_adapter", "진단 UI": "ble_ui", "입력 스트림": "ble_input" },
    notes: [designNotes.bleFlow, designNotes.bleBoundary],
    doc: "docs/case-studies/ble-device-diagnostics.md",
    demo: "demos/index.html#ble-demo"
  },

  ble_adapter: {
    title: "연결 모듈 수정 및 확장",
    summary: "인계받은 연결 코드를 실제 빌드 앱과 UI 상태 흐름에 맞게 수정·확장",
    intent: "저수준 연결 성공만이 아니라 앱이 일관된 상태를 관찰하고 제어해야 했습니다.",
    issue: "기존 코드는 완성된 설정 화면과 재시도 흐름을 제공하지 않았습니다.",
    final: "장치 목록, 현재 장치, 연결 및 데이터 구독 상태를 UI가 소비할 수 있도록 확장했습니다.",
    next: "기존 연결 모듈과 BLE 플러그인을 활용하고, 빌드 환경에 맞춘 수정과 진단 UI 연결을 담당했습니다.",
    graph: graph(['S["검색"] --> D["장치 선택"]', 'D --> C["연결"]', 'C --> R["Ready"]', 'R --> F["연결 정리 후 새로고침"]', 'F --> S']),
    notes: [designNotes.bleFlow, designNotes.bleBoundary]
  },

  ble_ui: {
    title: "장치 연결 화면 UI",
    summary: "검색부터 연결과 입력 확인까지 한 화면에서 수행하는 사용자 흐름",
    intent: "운영자가 기술 로그를 읽지 않고도 장치 상태를 이해해야 했습니다.",
    issue: "연결과 실제 센서 입력은 서로 다른 문제지만 기존 화면에서는 구분하기 어려웠습니다.",
    final: "장치 목록과 상태 색상, 연결 제어, 채널별 입력 점등을 시각적으로 구성했습니다.",
    next: "공개 데모에서는 독립적인 화면 구성으로 연결 상태와 채널별 입력을 구분해 보여줍니다.",
    graph: graph(['D["장치 목록"] --> S["상태 표시"]', 'S --> T["입력 테스트"]', 'T --> F["채널 입력 표시"]']),
    notes: [designNotes.bleFlow]
  },

  ble_input: {
    title: "입력 상태 시각화",
    summary: "수신 입력을 게임별 채널 위치에 매핑하고 즉시 시각화",
    intent: "연결 성공 이후에도 각 입력 위치가 정상인지 검증해야 했습니다.",
    issue: "통신 연결 상태만으로는 센서나 게임 입력 매핑 오류를 확인할 수 없습니다.",
    final: "연결 정상 상태와 입력 이벤트를 서로 다른 시각 피드백으로 표현했습니다.",
    next: "실제 입력 번호와 패킷 규칙은 의도적으로 공개하지 않습니다.",
    graph: graph(['E["입력 이벤트"] --> M["채널 매핑"]', 'M --> H["채널 일시 점등"]', 'H --> R["Ready"]']),
    notes: [designNotes.bleBoundary]
  },

  pose: {
    title: "MediaPipe–Unity 연동",
    summary: "환경별 관절 추출을 검증하고 Web에서 Unity로 연결한 실시간 데이터 도구",
    intent: "카메라 움직임을 캐릭터 리깅과 자세 판정에서 사용할 수 있어야 했습니다.",
    issue: "환경마다 프레임 지원과 관절 추출 품질이 달랐고 Unity 전달 경로도 필요했습니다.",
    final: "여러 환경을 비교하고 Web 방식을 선택해 설정 UI, 좌표 가공, 로컬 중계와 Unity 연동을 구성했습니다.",
    next: "카메라 호환성과 관절 출력의 연속성을 직접 비교해 Web 환경을 선택했습니다. 환경별 지연과 정확도는 별도로 수치화하지 않았습니다.",
    graph: graph([
      'E["실행 환경 비교"] --> W["Web 방식 선정"]',
      'W --> C["카메라 + 프레임 설정"]',
      'C --> N["랜드마크 좌표 가공"]',
      'N --> R["로컬 중계"]',
      'R --> G["Unity 수신 기능"]'
    ]),
    links: { "실행 환경 비교": "pose_evaluation", "랜드마크 좌표 가공": "pose_transform", "로컬 중계": "pose_relay", "Unity 수신 기능": "pose_unity" },
    notes: [designNotes.poseFlow, designNotes.poseEvaluation],
    doc: "docs/case-studies/mediapipe-unity-bridge.md"
  },

  pose_evaluation: {
    title: "실행 환경 비교 검증",
    summary: "Python, Linux와 Web 후보를 실제 카메라 입력과 관절 추출 품질로 비교",
    intent: "지원 프레임만으로는 실제 움직임 품질을 판단할 수 없었습니다.",
    issue: "한 환경은 높은 프레임으로 동작해도 관절 추출 안정성이 요구 수준에 미치지 못했습니다.",
    final: "호환성, 움직임 연속성, 시각적 떨림과 좌표 안정성을 확인해 Web 방식을 선택했습니다.",
    next: "움직임을 따라오는 관절 오버레이의 흔들림과 연속성을 보며 실행 환경을 비교했습니다.",
    graph: graph(['P["Python"] --> Q{"카메라·출력 품질 확인"}', 'L["Linux"] --> Q', 'W["Web"] --> Q', 'Q --> D["Web 환경 선정"]']),
    notes: [designNotes.poseEvaluation]
  },

  pose_transform: {
    title: "랜드마크 데이터 가공",
    summary: "공개 예제의 관절 결과를 Unity 소비 형식에 맞게 가공",
    intent: "추론 결과를 그대로 보내는 것이 아니라 수신 측 좌표와 데이터 요구에 맞춰야 했습니다.",
    issue: "예제 출력과 게임이 기대하는 JSON·좌표 스케일 사이에 차이가 있었습니다.",
    final: "랜드마크를 필요한 JSON 구조로 변환하고 좌표 스케일을 조정했습니다.",
    next: "실제 내부 스키마와 변환 상수는 공개하지 않습니다.",
    graph: graph(['L["랜드마크"] --> J["JSON 변환"]', 'J --> S["좌표 스케일 조정"]', 'S --> O["수신 측 입력 데이터"]']),
    notes: [designNotes.poseFlow]
  },

  pose_relay: {
    title: "로컬 데이터 중계",
    summary: "웹 추적 결과를 독립적인 Unity 소비 경로로 전달",
    intent: "브라우저의 관절 데이터를 리깅과 자세 판정에서 동시에 사용할 필요가 있었습니다.",
    issue: "웹 추론과 Unity 런타임 사이에 설정 가능하고 패키징 가능한 중계 계층이 없었습니다.",
    final: "Node.js 기반 로컬 서버, 목적지 설정과 복수 소비 경로를 구성하고 Windows 실행 파일로 패키징했습니다.",
    next: "원본 실행 파일, 주소·포트와 난독화 도구 세부정보는 공개하지 않습니다.",
    graph: graph(['W["Web 추적기"] --> R["로컬 중계"]', 'R --> A["리깅 수신부"]', 'R --> B["자세 판정 수신부"]']),
    notes: [designNotes.poseFlow]
  },

  pose_unity: {
    title: "Unity 리깅 프로토타입",
    summary: "본 매핑, 좌표계, 회전과 보간 방식을 비교한 기술 검증",
    intent: "관절 좌표를 캐릭터에 적용할 때 비정상 변형과 떨림을 줄여야 했습니다.",
    issue: "공개 구현마다 본 매핑과 회전 계산 방식이 달랐고 그대로 적용하면 캐릭터가 불안정했습니다.",
    final: "여러 공개 프로젝트를 분석해 JSON 파싱, 본 매핑, 좌표 변환, Quaternion과 보간 방식을 비교했습니다.",
    next: "상급자 수정 후 본인 버전의 최종 채택 여부가 불명확해 프로토타이핑으로만 기술합니다.",
    graph: graph(['J["JSON"] --> M["뼈대 매핑"]', 'M --> C["좌표 변환"]', 'C --> Q["쿼터니언 회전"]', 'Q --> S["평활화"]']),
    notes: [designNotes.poseFlow]
  },

  server: {
    title: "C++ 게임 서버 통합",
    summary: "공개 네트워크 API 위에 Unity 요청과 DB 기능을 연결한 서버 응용 계층",
    intent: "게임의 사용자, 랭킹과 플레이 기록 기능을 원격 서버에서 처리해야 했습니다.",
    issue: "네트워크 라이브러리 API만으로는 게임 요청 분기와 DB 작업 흐름이 완성되지 않았습니다.",
    final: "패킷 요청 처리, 작업 큐, 워커와 ODBC 연결 풀을 게임 기능에 연결했습니다.",
    next: "상급자가 이후 코드를 다듬었고, 원본은 자격 증명·스키마·프로토콜 때문에 공개하지 않습니다.",
    graph: graph([
      'U["Unity 클라이언트"] --> N["오픈 소스 네트워크 API"]',
      'N --> D["요청 분기"]',
      'D --> Q["작업 큐"]',
      'Q --> P["DB 연결 풀"]',
      'P --> A["응용 결과 반환"]'
    ]),
    links: { "요청 분기": "server_dispatch", "작업 큐": "server_workers", "DB 연결 풀": "server_db" },
    notes: [designNotes.serverFlow],
    doc: "docs/case-studies/cpp-db-server-integration.md"
  },

  server_dispatch: {
    title: "요청 분기 처리",
    summary: "Unity 요청을 서버의 사용자·랭킹·기록 응용 기능으로 연결",
    intent: "클라이언트 요청을 명확한 서버 책임으로 분기해야 했습니다.",
    issue: "라이브러리는 전송 API를 제공하지만 게임별 응용 기능은 직접 구성해야 했습니다.",
    final: "요청 종류에 따라 응용 처리 흐름을 선택하고 결과를 Unity로 돌려주는 구조를 만들었습니다.",
    next: "실제 패킷 번호와 메시지 형식은 공개하지 않습니다.",
    graph: graph(['R["요청"] --> D{"요청 분기"}', 'D --> U["사용자"]', 'D --> K["순위"]', 'D --> H["기록"]']),
    notes: [designNotes.serverFlow]
  },

  server_workers: {
    title: "작업 큐와 워커",
    summary: "네트워크 수신과 DB 작업을 분리하는 작업 큐",
    intent: "요청 수신 흐름이 DB 처리에 직접 묶이지 않도록 해야 했습니다.",
    issue: "DB 작업을 수신 콜백에서 바로 처리하면 요청 처리 흐름이 결합됩니다.",
    final: "수신 요청을 큐에 넣고 워커가 처리하도록 역할을 분리했습니다.",
    next: "원본 동시성 구현은 공개하지 않고 구조적 책임만 설명합니다.",
    graph: graph(['N["네트워크 콜백"] --> Q["스레드 안전 큐"]', 'Q --> W1["작업 스레드"]', 'Q --> W2["작업 스레드"]']),
    notes: [designNotes.serverFlow]
  },

  server_db: {
    title: "데이터베이스 연결 풀",
    summary: "ODBC 연결을 재사용하는 DB 접근 계층",
    intent: "각 요청마다 연결을 새로 만드는 비용과 연결 관리를 줄여야 했습니다.",
    issue: "게임 요청 처리와 DB 연결 생명주기가 직접 결합될 수 있었습니다.",
    final: "연결 풀에서 연결을 대여하고 반환하는 흐름으로 응용 처리와 연결 관리를 분리했습니다.",
    next: "원본 쿼리와 스키마는 비공개이며 공개 예제는 매개변수화된 쿼리로 새로 작성해야 합니다.",
    graph: graph(['W["작업 스레드"] --> B["연결 대여"]', 'B --> X["요청 실행"]', 'X --> R["연결 반환"]']),
    notes: [designNotes.serverFlow]
  }
};

const photonNote = note("Photon 1대1 경쟁 플레이", "구현 범위 설명", `Photon 예제 코드 기반 응용 구현

경쟁 요소를 더하기 위해 실시간 1대1 매칭과 리듬 플레이를 연결했습니다.
플레이 중 내 점수와 상대 점수를 표시하고 종료 후 결과를 연결했습니다.
두 클라이언트에서 점수 표시가 서로 대응하는 실행 결과를 확인했습니다.

그래프는 매칭부터 결과 확인까지의 사용자 흐름을 정리한 것입니다.
실행 화면에서는 양쪽 점수 표시를 확인할 수 있습니다.
회사 원본 코드 대신 담당 구현 흐름과 실행 결과를 소개합니다.`);
nodes.photon = {
  title: "Photon 1대1 리듬 게임", summary: "예제 기반 매칭·경쟁 플레이와 상대 점수 표시 연결",
  intent: "기존 리듬 플레이에 1대1 대전을 붙이는 요구를 받아, 매칭·점수·결과 부분을 구현했습니다.",
  issue: "두 사용자가 함께 참여하고 상대의 결과를 확인할 수 있는 경쟁 플레이 흐름이 필요했습니다.",
  final: "Photon 예제 코드를 바탕으로 실시간 1대1 매칭을 구현해 기존 리듬 플레이에 연결하고, 플레이 중 상대 점수와 종료 후 결과를 표시했습니다.",
  next: "두 클라이언트에서 내 점수와 상대 점수가 서로 대응하는 것을 확인했습니다. 실행 화면은 사례 페이지에서 확대해 볼 수 있습니다.",
  graph: graph(['P["Photon 1대1 매칭"] --> G["리듬 게임 플레이"]', 'G --> S["내 점수와 상대 점수"]', 'S --> R["종료 후 결과"]']),
  links: { "Photon 1대1 매칭": "photon_match", "내 점수와 상대 점수": "photon_score", "종료 후 결과": "photon_result" }, notes: [photonNote]
};
nodes.photon_match = { title:"매칭과 플레이 연결",summary:"Photon 예제 기반 1대1 경쟁 플레이 구성",intent:"다른 사용자와 경쟁하는 환경이 필요했습니다.",issue:"네트워크 예제를 리듬 게임 흐름에 적용해야 했습니다.",final:"예제 코드를 활용해 1대1 매칭과 리듬 플레이 환경을 직접 구성했습니다.",next:"SDK 자체가 아닌 응용 구현을 담당했습니다.",graph:graph(['E["Photon 예제"] --> M["1대1 매칭"]','M --> G["리듬 플레이"]']),notes:[photonNote] };
nodes.photon_score = { title:"플레이 중 상대 점수 표시",summary:"두 화면의 내 점수와 상대 점수 대응",intent:"플레이 중 경쟁 상황을 확인할 수 있어야 했습니다.",issue:"내 점수만으로는 상대와의 경쟁 상황을 알기 어려웠습니다.",final:"각 플레이 화면에 내 점수와 상대 점수를 표시했습니다.",next:"플레이 화면에서 한쪽의 내 점수 1,292점이 다른 쪽의 상대 점수에, 반대쪽의 216점도 같은 방식으로 표시됩니다.",graph:graph(['A["A의 점수"] --> B["B의 상대 점수 표시"]','C["B의 점수"] --> D["A의 상대 점수 표시"]']),notes:[photonNote] };
nodes.photon_result = { title:"종료 후 결과 표시",summary:"개별 판정 기록과 두 플레이어의 최종 점수",intent:"종료 후 각자의 기록과 경쟁 결과를 확인해야 했습니다.",issue:"플레이 중 표시와 결과 화면을 연결해야 했습니다.",final:"개별 판정 기록과 내 점수·상대 점수를 결과 화면에 표시했습니다.",next:"결과 화면에서 2,133점과 5,169점이 양쪽의 내 점수·상대 점수에 각각 대응하는 것을 확인했습니다.",graph:graph(['E["플레이 종료"] --> S["내 점수와 상대 점수"]','E --> L["개별 판정 기록"]','S --> R["결과 화면"]','L --> R']),notes:[photonNote] };
nodes.overview.graph += '\nR --> PVP["Photon 1대1 경쟁 플레이"]';
nodes.overview.links["Photon 1대1 경쟁 플레이"]="photon";

nodes.photon.evidence = [evidence.photonPlay, evidence.photonResult];

// 파트는 게임 흐름 순서다. 장치 연결은 두 게임이 함께 쓰고, 그 뒤로 리듬과 격투 두 갈래로 나뉜다.
// origin: "planned"는 직접 기획한 파트, "requested"는 받은 요구를 구현한 파트다.
const cases = [
  {
    id: "ble-diagnostics",
    step: "장치 연결",
    origin: "planned",
    scope: "장치 연결·진단 화면 기획과 구현, 인계받은 사내 연결 코드의 빌드 대응·확장, 장치 목록·연결·구독 상태 관리, 위치별 입력 표시, 게임별 입력 범위 연결",
    demo: "demos/index.html#ble-demo",
    demoLabel: "가상 장치 진단 데모 열기",
    title: "어디를 쳤을 때 들어오는지 보이는 장치 연결·진단 화면",
    nodeId: "ble",
    card: "타격 장치를 찾아 연결하고, 여섯 위치의 센서가 어느 정도 힘으로·어디를 쳤을 때 들어오는지 플레이 전에 확인하는 연결·진단 화면",
    play: "게임에 들어가기 전에 장치를 검색해 연결하고, 여섯 위치를 직접 쳐 보며 확인합니다. 연결되면 초록으로, 타격이 들어온 위치는 빨간 점멸로 표시돼, 통신 문제인지 특정 센서 문제인지를 플레이 진입 전에 구분할 수 있게 됐습니다.",
    intent: "이 게임은 2열 × 3단 실물 타격 장치 하나를 격투와 리듬 두 게임이 함께 씁니다. 인계받은 사내 연결 코드는 장치를 연결해 줄 뿐, 센서가 제대로 신호를 보내는지 확인하기 어려웠습니다.",
    design: "그래서 연결 도구를 진단 도구로 기획했습니다. 센서마다 신호가 들어오는지, 어느 정도 힘으로·어느 범위를 쳤을 때 들어오는지 직접 쳐 보며 확인하고, 연결이 유지되는지와 어디서 끊기는지를 화면 표시와 로그로 봅니다. 장치 검색·연결 해제·재연결도 이 화면에서 바로 할 수 있게 했습니다.",
    build: "BLE 저수준 통신은 Asset Store 플러그인을, 기본 연결은 인계받은 사내 코드를 쓰고, 이를 실제 빌드 앱에서 동작하도록 고치고 넓혔습니다. 검색된 장치를 중복 없이 목록에 띄우고, 장치 선택·연결·해제와 데이터 구독·해제를 이었습니다. 연결·구독 상태를 화면이 받아 볼 수 있게 상태 전달을 넓혔고, 격투와 리듬이 쓰는 입력 범위가 달라 게임마다 진단 화면을 맞췄습니다.",
    problems: [
      { problem: "입력을 확인하려면 플레이 화면에 들어가 장치를 쳐 봐야 했습니다. 반응이 없을 때 연결이 끊긴 것인지, 구독이 안 된 것인지, 연결은 됐는데 특정 위치의 센서만 문제인지 구분하기 어려웠습니다.", judgment: "센서 신호와 타격 세기·범위를 직접 쳐 보며 확인할 수 있어야 장치 문제를 게임과 떼어 볼 수 있고, 연결 상태와 끊기는 지점도 눈으로 보여야 한다고 판단했습니다.", solution: "연결·구독 상태와 입력 이벤트를 서로 다른 표시 경로로 나누고, 여섯 위치를 실제 배치대로 그려 신호가 들어온 위치를 점멸시켰습니다." },
      { problem: "인계받은 코드에는 완성된 설정 화면과 재시도 흐름이 없었습니다.", judgment: "연결 해제·재연결·장치 검색을 편하게 하는 것도 이 도구가 해야 할 일이라고 판단했습니다.", solution: "다시 검색할 때 기존 연결을 먼저 정리한 뒤 탐색하도록 흐름을 만들고, 검색·연결·해제를 같은 화면에 두었습니다." },
    ],
    structure: ["장치 검색", "장치 선택", "연결·구독 상태", "Ready", "6개 입력 채널 시각화"],
    implementation: "BLE 연결 상태와 입력 이벤트를 별도 표시 경로로 두고, 재검색·재연결과 2열 × 3단 채널 점등을 진단 화면에서 처리했습니다. 실제 제품명·장치 식별자·UUID·패킷 규칙은 공개하지 않으므로, 공개 페이지에는 같은 흐름을 재현한 가상 장치 데모를 두었습니다.",
    evidence: "공개 자료는 가상 장치 데모입니다. 장애 감소율이나 점검 시간은 측정하지 않았습니다.",
    feedback: "장애 감소율이나 점검 시간 같은 수치는 남기지 못했습니다. 원본 화면과 장치 정보는 공개할 수 없어 가상 장치 데모로만 보여 줍니다.",
  },
  {
    id: "bpm-chart",
    step: "리듬 · 채보 제작",
    origin: "planned",
    scope: "BPM 방식 전환 건의, 채보 데이터 구조·제작 흐름 설계, Unity EditorWindow 채보 편집기, JSON 입출력·레인별 기록, BPM 기반 인게임 노트 타이밍, 다른 두 작업자용 도구화",
    demo: "demos/index.html#rhythm-demo",
    demoLabel: "BPM 채보 데모 열기",
    title: "박자를 기준으로 노트를 놓는 BPM 채보 도구",
    nodeId: "rhythm",
    card: "작업자의 손 반응 대신 곡의 BPM·Offset을 기준으로 노트를 놓아, 노트가 박자에서 어긋나는 불쾌함을 줄이려고 만든 채보 제작 도구",
    play: "본인을 포함한 작업자 3명이 같은 박자 기준으로 채보를 만들었고, 플레이에서 노트가 판정 지점의 박자에 맞게 들어오는 것을 확인했습니다. 동료는 노트를 박자 단위로 옮길 수 있어 작업이 수월하고 결과가 일정하다고 평가했습니다.",
    intent: "기존 채보는 음악을 틀어 놓고 작업자가 네 레인의 키를 눌러, 누른 시점을 절대 시간으로 저장하는 녹화 방식이었습니다. 초안은 빨리 나왔지만 작업자의 반응 시간만큼 노트가 박자에서 조금씩 어긋났습니다.",
    design: "박자가 어긋난 노트는 플레이하는 사람에게 불쾌함을 주므로, 박자 자체의 정확도를 높여야 한다고 보고 BPM 단위로 채보를 만드는 도구를 건의했습니다. 곡마다 BPM·Offset·활성 레인을 두고, 노트는 녹화한 시각이 아니라 박자 위치로 저장하고 고칩니다. 개발자가 아닌 작업자도 같은 기준으로 만들고 고칠 수 있어야 했습니다.",
    build: "Unity EditorWindow에서 곡과 JSON 채보를 고르고, 음악을 재생하며 네 레인 입력을 기록한 뒤 박자 간격 위에서 레인별 노트를 편집해 JSON으로 내보냅니다. 인게임 노트 출력도 녹화된 절대 시간 대신 같은 BPM·Offset 기준으로 재생 시각을 계산하게 바꿔, 제작 도구와 인게임이 서로 다른 시간 기준을 갖지 않게 했습니다.",
    problems: [
      { problem: "녹화 방식에서는 키를 누른 시점이 곧 채보의 기준이라, 박자에서 벗어난 노트를 고치려면 구간을 다시 들으며 시간값을 하나씩 손봐야 했습니다. 작업자마다 반응 시간이 달라 기록 기준도 달랐습니다.", judgment: "시간값을 하나씩 보정해서는 어긋남이 계속 남으므로, 플레이어가 느끼는 불쾌함을 줄이려면 노트를 음악의 박자 체계 자체에 묶어야 한다고 판단했습니다.", solution: "BPM·Offset·Beat를 제작과 실행의 공통 기준으로 정하고, 편집기와 인게임 노트 생성이 같은 박자 시계로 시간을 계산하게 했습니다." },
      { problem: "작업자들이 도구를 쓰면서 스크롤 이동, BPM 단위 이동, 노트 동기화에서 문제가 나왔습니다.", solution: "사용 중 찾은 문제를 고치며 작업 흐름을 다듬었습니다." },
    ],
    structure: ["곡 메타데이터", "BPM·오프셋으로 박자 → 재생 시간 변환", "EditorWindow 기록·편집", "Chart JSON", "인게임 노트 스폰"],
    implementation: "EditorWindow가 BPM, 곡 시작 오프셋, 노트가 놓인 박자, 레인을 JSON으로 저장하고, 게임 중 노트 생성은 같은 계산으로 박자를 재생 시간에 맞춥니다. 회사 음원·채보·UI는 공개하지 않으므로, 공개 페이지에는 같은 박자 기준을 재현한 웹 데모를 두었습니다.",
    evidence: "편집 결과를 실제 플레이로 확인했습니다. 제작 시간과 박자 오차율은 측정하지 않았습니다.",
    feedback: "제작 시간과 박자 오차율은 따로 측정하지 않아 개선을 수치로 말할 수 없습니다. 원본 도구는 공개할 수 없어 웹 데모로 흐름만 보여 줍니다.",
  },
  {
    id: "photon-rhythm",
    step: "리듬 · 1대1 대전",
    origin: "requested",
    scope: "Photon 예제 기반 1대1 매칭과 리듬 플레이 연결, 플레이 중 내 점수·상대 점수 표시, 종료 후 판정 기록·최종 점수 비교",
    heroMedia: "photonPlay",
    title: "점수를 겨루는 1대1 리듬 대전",
    nodeId: "photon",
    card: "리듬 게임에 1대1 대전을 붙여, 플레이 중 서로의 점수와 끝난 뒤 결과를 두 화면에서 함께 보게 한 연결",
    play: "두 클라이언트에서 한쪽의 점수가 다른 쪽 화면의 상대 점수로 그대로 표시되고, 결과 화면에서도 두 플레이어의 최종 점수가 서로 대응합니다.",
    intent: "혼자 기록을 쌓는 리듬 게임에, 다른 사용자와 점수를 겨루는 1대1 대전을 더하는 것이 요구였습니다.",
    design: "플레이 중 내 점수와 상대 점수를 함께 보여 주고, 끝난 뒤 각자의 판정 기록과 최종 점수를 비교하는 것은 리듬 게임 멀티플레이의 기본이라 그 구성으로 만들었습니다.",
    build: "Photon 예제 코드를 바탕으로 실시간 1대1 매칭과 리듬 플레이 환경을 직접 연결했습니다. 플레이 화면에 상대 점수를 표시하고, 종료 후 결과 화면에 판정 기록·최대 콤보와 두 플레이어의 최종 점수를 보여 줍니다. 기존 C++ 로그인·기록 서버 연동과는 별개의 작업입니다.",
    problems: [],
    structure: ["Photon 1대1 매칭", "리듬 게임 플레이", "내 점수·상대 점수 표시", "종료 후 결과 확인"],
    implementation: "Photon 예제의 매칭 흐름을 리듬 게임 진행에 연결하고, 플레이 중 상대 점수 표시와 종료 후 판정 기록·최종 점수 화면을 이었습니다.",
    evidence: "두 클라이언트 실행 화면으로 점수 표시와 결과 연결을 확인했습니다. 화면은 공개를 확인받은 자료이며, 회사·제품명이 있는 창 제목줄만 잘랐습니다.",
    feedback: "점수 표시와 결과 연결을 보여 주는 자료이며, 정밀한 시간 동기화나 네트워크 지연은 측정하지 않았습니다.",
  },
  {
    id: "mediapipe-bridge",
    step: "격투 · 포즈 데이터",
    origin: "requested",
    scope: "MediaPipe 실행 환경 비교·선정, 웹 설정 화면(카메라·30/60FPS·목적지), 관절 좌표 JSON 가공·스케일 조정, Node.js 중계와 두 수신처 전달, Windows 실행 파일 패키징, Unity 리깅 수신부 프로토타입",
    title: "카메라 동작을 두 곳에 보내는 포즈 데이터 도구",
    nodeId: "pose",
    card: "카메라로 잡은 관절 좌표를 흔들림이 적은 실행 환경에서 뽑아, 캐릭터 리깅과 자세 판정(팀원) 두 곳에 각각 보내는 웹 도구",
    play: "웹 도구에서 카메라와 목적지를 설정하면 관절 좌표가 Unity 리깅 쪽과 자세 판정 쪽으로 각각 전달됩니다. 격투 게임은 이 자세 판정과 실제 타격 신호가 함께 들어올 때 공격이 성립합니다(자세 분류와 판정 연결은 팀원).",
    intent: "격투 게임은 카메라로 사용자의 움직임을 추적해 캐릭터에 반영하고, 발차기 자세와 실제 타격 신호를 함께 판정합니다(자세 분류 모델과 판정은 팀원 담당). 이를 위해 관절 데이터를 안정적으로 뽑아 Unity와 자세 판정 모듈에 전달하는 도구가 요구됐습니다.",
    design: "실행 환경마다 지원 프레임과 관절 추출 품질이 달라 하나를 바로 고를 수 없었습니다. 같은 관절 데이터를 캐릭터 리깅과 자세 판정이 각자 독립적으로 받아 쓸 수 있어야 했습니다.",
    build: "Google MediaPipe 웹 예제를 회사 사용 흐름에 맞게 고쳐 카메라 선택·30/60FPS·목적지 IP·포트를 고르는 설정 화면을 만들고, 관절 좌표를 수신 측 JSON 형식과 스케일로 가공했습니다. Node.js 중계 서버가 이 데이터를 UDP 포트 두 개로 나눠 Unity 리깅 쪽과 Python 자세 판정 쪽에 보냅니다. 웹 소스는 난독화한 뒤 Windows 실행 파일로 묶었습니다.",
    problems: [
      { problem: "카메라 환경에 따라 관절 오버레이가 흔들리거나 동작보다 늦게 따라왔고, 출력이 끊기기도 했습니다. Linux 환경은 60FPS로 돌았지만 관절 추출 품질이 요구에 못 미쳤습니다.", judgment: "지원 프레임만으로는 실제 움직임 품질을 알 수 없으므로, 카메라 호환성·움직임의 연속성·관절 흔들림을 직접 보며 골라야 한다고 판단했습니다.", solution: "Python·Linux·Web을 실제 카메라로 비교해, 움직임을 가장 부드럽게 인식하고 좌표가 안정적인 Web 방식을 택했습니다." },
      { problem: "관절 데이터는 Unity 캐릭터 동기화뿐 아니라 별도의 Python 자세 판정 모듈에도 가야 했습니다.", solution: "중계 단계에서 전달 경로를 둘로 나눠, 두 수신처가 같은 데이터를 각자 받게 했습니다." },
    ],
    structure: ["카메라", "MediaPipe Web", "관절 좌표(Landmark) 가공·스케일", "Node.js 중계", "UDP → Unity 리깅", "UDP → Python 자세 판정(팀원)"],
    implementation: "Web에서 얻은 관절 좌표(Landmark)를 수신 측 좌표로 가공한 뒤 UDP 포트 두 개로 전달했습니다. 하나는 Unity 리깅용, 다른 하나는 팀원이 만든 Python 자세 판정 모듈의 입력용입니다.",
    evidence: "실행 환경 비교는 관절 오버레이를 보며 한 정성 비교입니다. 환경별 지연과 정확도는 수치로 측정하지 않았습니다.",
    feedback: "환경별 지연과 정확도를 수치로 남기지 못했습니다. Unity 리깅 수신부는 프로토타입을 만들었지만 이후 상급자가 수정해 최종 채택 여부를 확인하지 못했습니다. 회사 로고·목적지·내부 데이터 형식은 공개하지 않습니다.",
  },
];

// 전체 시스템 지도: 갈래별 축 → 하위 노드 → 상세 → 구조·설계 노트.
// 담당 칸은 구현 기준이다. 채보 도구와 장치 연결 화면만 직접 기획했다.
const ownerLabel = { mine: "직접 구현", both: "직접 구현 후 다른 사람이 수정", team: "팀원·기존 코드", ext: "외부 기술" };
const systemMap = {
  lead: "축을 누르면 하위 구조가, 노드를 누르면 담당과 설계 노트가 열립니다. 채보 도구와 장치 연결 화면은 직접 기획했고, 색은 구현 담당입니다.",
  teamOnlyNote: "구현은 팀원·기존 코드입니다.",
  mineNote: "같은 축 배치에서 직접 구현한 노드만 남겼습니다. 리듬·격투 게임 본체와 자세 판정은 팀원·기존 코드입니다.",
  chainTitle: "장치 입력이 두 게임으로 이어지는 흐름",
  flowNote: "장치 연결은 두 게임이 함께 쓰고, 그 뒤로 리듬과 격투 두 갈래로 나뉩니다.",
  des: {
    1: "센서가 어떻게 들어오는지 플레이 전에 확인한다",
    2: "박자가 어긋나는 불쾌함을 줄인다",
    3: "점수를 겨루는 1대1 대전",
    4: "자세와 실제 타격이 함께 맞아야 공격이 된다",
  },
  axes: [
    { id: "device", title: "장치 연결 · 공통", des: [1], nodes: ["bleUi", "blePlugin"] },
    { id: "chart", title: "리듬 · 채보 제작", des: [2], nodes: ["chartTool", "noteTiming"] },
    { id: "rhythm", title: "리듬 · 플레이", des: [3], nodes: ["rhythmCore", "duel"] },
    { id: "fight", title: "격투 · 포즈와 판정", des: [4], nodes: ["poseTool", "rigging", "poseInference", "classifier", "fightJudge", "fightCore"] },
  ],
  base: { id: "base", title: "기반", des: [], nodes: ["server", "network"] },
  nodes: {
    bleUi: { title: "장치 연결·진단 화면", owner: "mine", by: "본인 (인계받은 사내 연결 코드를 수정·확장)", does: "장치 검색·연결·해제와 여섯 위치의 입력을 플레이 전에 확인한다", code: "원본 비공개 · 공개 설계 노트와 가상 장치 데모", codeNode: "ble", caseId: "ble-diagnostics" },
    blePlugin: { title: "BLE 저수준 통신", owner: "ext", by: "Asset Store 플러그인", does: "장치와의 저수준 BLE 통신", code: "비공개" },
    chartTool: { title: "BPM 채보 제작 도구", owner: "mine", by: "본인", does: "BPM·Offset 기준으로 노트를 기록·편집해 JSON으로 내보낸다", code: "원본 비공개 · 공개 설계 노트와 웹 데모", codeNode: "rhythm", caseId: "bpm-chart" },
    noteTiming: { title: "인게임 노트 타이밍", owner: "mine", by: "본인", does: "같은 BPM·Offset 기준으로 노트가 나올 시각을 계산한다", code: "원본 비공개 · 공개 설계 노트", codeNode: "rhythm_runtime", caseId: "bpm-chart" },
    rhythmCore: { title: "리듬 게임 본체", owner: "team", by: "팀원·기존 코드", does: "노트 판정·점수·플레이 화면", code: "비공개" },
    duel: { title: "1대1 매칭·점수·결과", owner: "mine", by: "본인 (Photon 예제 기반)", does: "1대1 매칭과 플레이 중 상대 점수, 종료 후 결과 비교", code: "원본 비공개 · 실행 화면", codeNode: "photon", caseId: "photon-rhythm" },
    poseTool: { title: "포즈 데이터 웹 도구·중계", owner: "mine", by: "본인 (MediaPipe 웹 예제를 개조)", does: "관절 좌표를 가공해 Unity 리깅과 자세 판정 두 곳에 보낸다", code: "원본 비공개 · 공개 설계 노트", codeNode: "pose", caseId: "mediapipe-bridge" },
    rigging: { title: "Unity 리깅 수신부", owner: "both", by: "프로토타입 본인 / 최종 수정 상급자 (채택 여부 미확인)", does: "관절 좌표를 캐릭터 뼈대 회전으로 바꾼다", code: "원본 비공개 · 공개 설계 노트", codeNode: "pose_unity", caseId: "mediapipe-bridge" },
    poseInference: { title: "관절 추론", owner: "ext", by: "Google MediaPipe", does: "카메라 영상에서 관절 좌표를 뽑는다", code: "외부 라이브러리" },
    classifier: { title: "자세 분류 모델", owner: "team", by: "팀원", does: "관절 데이터로 발차기 종류와 높이를 분류한다", code: "비공개" },
    fightJudge: { title: "자세 + 타격 결합 판정", owner: "team", by: "팀원", does: "발차기 자세와 실제 타격 신호가 함께 들어오면 공격을 성립시킨다", code: "비공개" },
    fightCore: { title: "격투 게임 본체", owner: "team", by: "팀원·기존 코드 (UFE 기반)", does: "격투 진행·캐릭터·연출", code: "비공개" },
    server: { title: "C++ 서버–Unity 연동", owner: "both", by: "초기 구현 본인 / 이후 상급자가 다듬음", does: "로그인·계정·랭킹·플레이 기록 요청을 서버와 DB로 잇는다", code: "원본 비공개 · 공개 설계 노트", codeNode: "server" },
    network: { title: "네트워크 계층", owner: "ext", by: "오픈소스 HNetwork", does: "서버 네트워크 통신", code: "외부 라이브러리" },
  },
  // 내가 맡은 부분 보기에서 그리는 연결(사례 문서로 확인한 것만).
  chain: [
    ["bleUi", "rhythmCore", "리듬은 상·중단 4개 입력"],
    ["bleUi", "fightJudge", "타격 위치 신호"],
    ["chartTool", "noteTiming", "같은 BPM·Offset 기준"],
    ["noteTiming", "rhythmCore", ""],
    ["rhythmCore", "duel", "점수"],
    ["poseTool", "rigging", "UDP"],
    ["poseTool", "classifier", "UDP"],
    ["classifier", "fightJudge", "자세 결과"],
  ],
};

// 탐색기 노드의 담당 표시. owner가 없으면 직접 구현이다.
const codeOwnerTag = {};

const treeGroups = [
  { title: "전체 구조", ids: ["overview"] },
  { title: "파트 1 · 장치 연결", ids: ["ble", "ble_adapter", "ble_ui", "ble_input"] },
  { title: "파트 2 · 리듬 · 채보 제작", ids: ["rhythm", "rhythm_model", "rhythm_editor", "rhythm_runtime"] },
  { title: "파트 3 · 리듬 · 1대1 대전", ids: ["photon", "photon_match", "photon_score", "photon_result"] },
  { title: "파트 4 · 격투 · 포즈 데이터", ids: ["pose", "pose_evaluation", "pose_transform", "pose_relay", "pose_unity"] },
  { title: "그 밖의 코드 · 게임 서버 연동", ids: ["server", "server_dispatch", "server_workers", "server_db"] },
];
// 묶음의 첫 노드가 시스템, 나머지는 그 하위 구조다(탐색기 들여쓰기).
treeGroups.forEach((group) => group.ids.forEach((id, index) => { nodes[id].kind = index === 0 ? "system" : "class"; }));

const mapState = { mode: "all", axis: null, node: null };

function mapAxisById(id) {
  if (id === systemMap.base.id) return systemMap.base;
  return systemMap.axes.find((axis) => axis.id === id) || null;
}

function mapDesText(list) {
  return list.map((n) => systemMap.des[n]).join(" · ");
}

function mapHash() {
  const parts = [mapState.axis, mapState.node].filter(Boolean);
  return mapState.mode === "mine" ? "#map=mine" : parts.length ? `#map=${parts.join("/")}` : "#systems";
}

function setMapHash() {
  writeHash(mapHash());
}

function renderSystemMap() {
  const root = els.systemMap;
  const { mode } = mapState;
  const axis = mapAxisById(mapState.axis);
  const node = mapState.node ? systemMap.nodes[mapState.node] : null;
  const crumbs = [`<button type="button" data-map-go="">${escapeHtml(projectName)}</button>`];
  if (mode === "all" && axis) crumbs.push(node ? `<button type="button" data-map-go="${axis.id}">${escapeHtml(axis.title)}</button>` : `<span>${escapeHtml(axis.title)}</span>`);
  if (mode === "all" && node) crumbs.push(`<span>${escapeHtml(node.title)}</span>`);

  let body = "";
  if (mode === "mine") body = renderMapMine();
  else if (node) body = renderMapNode(node);
  else if (axis) body = renderMapAxis(axis);
  else body = renderMapTop();

  root.innerHTML = `
    <div class="map-head">
      <div>
        <h2>한 판의 순서로 본 전체 구조</h2>
        <p class="map-lead">${escapeHtml(systemMap.lead)}</p>
      </div>
      <div class="map-modes" role="group" aria-label="보기 선택">
        <button type="button" data-map-mode="all" class="${mode === "all" ? "is-active" : ""}">전체 구조</button>
        <button type="button" data-map-mode="mine" class="${mode === "mine" ? "is-active" : ""}">내가 맡은 부분</button>
      </div>
    </div>
    ${mode === "all" ? `<nav class="map-crumb" aria-label="위치">${crumbs.join('<span aria-hidden="true">›</span>')}</nav>` : ""}
    ${body}
    <div class="map-legend">${Object.keys(ownerLabel).filter((owner) => Object.values(systemMap.nodes).some((n) => n.owner === owner)).map((owner) => `<span><i class="is-${owner}"></i>${ownerLabel[owner]}</span>`).join("")}</div>`;

  root.querySelectorAll("[data-map-mode]").forEach((button) => button.addEventListener("click", () => {
    mapState.mode = button.dataset.mapMode;
    mapState.axis = null;
    mapState.node = null;
    setMapHash();
    renderSystemMap();
  }));
  root.querySelectorAll("[data-map-go]").forEach((button) => button.addEventListener("click", () => {
    mapState.mode = "all";
    mapState.axis = button.dataset.mapGo || null;
    mapState.node = null;
    setMapHash();
    renderSystemMap();
  }));
  root.querySelectorAll("[data-map-node]").forEach((button) => button.addEventListener("click", () => {
    const [axisId, nodeId] = button.dataset.mapNode.split("/");
    mapState.mode = "all";
    mapState.axis = axisId;
    mapState.node = nodeId;
    setMapHash();
    renderSystemMap();
  }));
  root.querySelectorAll("[data-map-code]").forEach((button) => button.addEventListener("click", () => {
    setAppView("code", { resetNode: false });
    selectNode(button.dataset.mapCode, { preserveScroll: false });
  }));
  root.querySelectorAll("[data-map-case]").forEach((button) => button.addEventListener("click", () => selectCase(button.dataset.mapCase)));
}

function mapAxisCard(axis, index, onlyMine) {
  const ids = axis.nodes.filter((id) => !onlyMine || systemMap.nodes[id].owner !== "team");
  const mineCount = axis.nodes.filter((id) => systemMap.nodes[id].owner !== "team").length;
  const inner = onlyMine && !ids.length
    ? `<p>${escapeHtml(systemMap.teamOnlyNote)}</p>`
    : onlyMine
    ? `<ul>${ids.map((id) => `<li><button type="button" class="map-chip is-${systemMap.nodes[id].owner}" data-map-node="${axis.id}/${id}">${escapeHtml(systemMap.nodes[id].title)}</button></li>`).join("")}</ul>`
    : `<p>${escapeHtml(systemMap.des[axis.des[0]])}</p><small>하위 ${axis.nodes.length}개 · 직접 ${mineCount}개</small>`;
  const tag = onlyMine ? "div" : "button";
  const attrs = onlyMine ? "" : ` type="button" data-map-go="${axis.id}"`;
  return `<${tag} class="map-axis"${attrs}>
      <h3>${escapeHtml(axis.title)}</h3>
      ${inner}
    </${tag}>`;
}

function renderMapTop() {
  const base = systemMap.base;
  return `
    <div class="map-axes">${systemMap.axes.map((axis, i) => mapAxisCard(axis, i, false)).join("")}</div>
    <p class="map-feedback">${escapeHtml(systemMap.flowNote)}</p>
    <div class="map-base">
      <span>${escapeHtml(base.title)}</span>
      ${base.nodes.map((id) => `<button type="button" class="map-chip is-${systemMap.nodes[id].owner}" data-map-node="${base.id}/${id}">${escapeHtml(systemMap.nodes[id].title)}</button>`).join("")}
    </div>`;
}

function renderMapAxis(axis) {
  const desLine = axis.des.length ? `<p class="map-des">이 축의 목표 · ${escapeHtml(mapDesText(axis.des))}</p>` : `<p class="map-des">모든 축을 받치는 뼈대</p>`;
  return `${desLine}
    <div class="map-nodes">${axis.nodes.map((id) => {
      const n = systemMap.nodes[id];
      return `<button type="button" class="map-node is-${n.owner}" data-map-node="${axis.id}/${id}">
          <h3>${escapeHtml(n.title)}</h3>
          <p>${escapeHtml(n.does)}</p>
          <small>${ownerLabel[n.owner]}</small>
        </button>`;
    }).join("")}</div>`;
}

function renderMapNode(n) {
  const axis = mapAxisById(mapState.axis);
  const actions = [
    n.caseId ? `<button type="button" class="case-cta" data-map-case="${n.caseId}">이 파트 읽기</button>` : "",
    n.codeNode && nodes[n.codeNode] ? `<button type="button" class="case-open" data-map-code="${n.codeNode}">구조와 설계 노트 보기</button>` : "",
  ].join("");
  return `
    <article class="map-detail is-${n.owner}">
      <h3>${escapeHtml(n.title)} <small>${ownerLabel[n.owner]}</small></h3>
      <dl>
        <dt>하는 일</dt><dd>${escapeHtml(n.does)}</dd>
        <dt>구현</dt><dd>${escapeHtml(n.by)}</dd>
        <dt>이 축의 목표</dt><dd>${axis && axis.des.length ? escapeHtml(mapDesText(axis.des)) : "—"}</dd>
        <dt>코드</dt><dd><code>${escapeHtml(n.code)}</code></dd>
      </dl>
      ${actions ? `<div class="map-actions">${actions}</div>` : ""}
    </article>`;
}

function renderMapMine() {
  const axisOf = (id) => [...systemMap.axes, systemMap.base].find((axis) => axis.nodes.includes(id));
  const link = (id) => `<button type="button" class="map-chip is-${systemMap.nodes[id].owner}" data-map-node="${axisOf(id).id}/${id}">${escapeHtml(systemMap.nodes[id].title)}</button>`;
  return `
    <p class="map-des">${escapeHtml(systemMap.mineNote)}</p>
    <div class="map-axes is-mine">${systemMap.axes.map((axis, i) => mapAxisCard(axis, i, true)).join("")}</div>
    <section class="map-chain">
      <h3>${escapeHtml(systemMap.chainTitle)} · 사례 문서로 확인한 연결</h3>
      <ol>${systemMap.chain.map(([from, to, note]) => `<li>${link(from)}<span aria-hidden="true">→</span>${link(to)}${note ? `<small>${escapeHtml(note)}</small>` : ""}</li>`).join("")}</ol>
    </section>
    <div class="map-base"><span>기반</span>${systemMap.base.nodes.map(link).join("")}</div>`;
}


const expandedTreeGroups = new Set();
let treeSearchQuery = "";

let currentNodeId = "overview";
let currentCaseId = null;
// 보고 있는 화면: "cases"(파트 목록) | "case"(파트 글) | "systems"(부록 지도) | "code"(부록 코드).
let currentView = "cases";
// 부록에서 "돌아가기"로 되돌아갈 마지막 파트.
let lastCaseId = null;
let currentNotes = [];
let graphScale = 1;
let graphBaseSize = { width: 760, height: 420 };
const navStack = [];

const els = {
  layout: document.getElementById("layout"),
  caseHub: document.getElementById("case-hub"),
  systemMap: document.getElementById("system-map"),
  appendixBar: document.getElementById("appendix-bar"),
  caseCards: document.getElementById("case-card-list"),
  caseDetail: document.getElementById("case-detail"),
  tree: document.getElementById("tree"),
  treeSearch: document.getElementById("explorer-search"),
  title: document.getElementById("node-title"),
  summary: document.getElementById("node-summary"),
  graphWrap: document.getElementById("graph-wrap"),
  graph: document.getElementById("graph"),
  detailGrid: document.getElementById("detail-grid"),
  scriptSection: document.getElementById("script-section"),
  evidenceSection: document.getElementById("evidence-section"),
  codePanel: document.getElementById("code-panel"),
  codeResizer: document.getElementById("code-resizer"),
  intent: document.getElementById("intent"),
  issue: document.getElementById("issue"),
  final: document.getElementById("final"),
  next: document.getElementById("next"),
  scripts: document.getElementById("script-list"),
  evidence: document.getElementById("evidence"),
  codePath: document.getElementById("code-path"),
  codeActions: document.getElementById("code-actions"),
  codePreview: document.getElementById("code-preview"),
};

mermaid.initialize({
  startOnLoad: false,
  securityLevel: "loose",
  theme: "base",
  flowchart: { htmlLabels: true, curve: "basis", nodeSpacing: 55, rankSpacing: 70 },
  themeVariables: {
    primaryColor: "#fff8e8",
    primaryTextColor: "#1d232d",
    primaryBorderColor: "#a56a22",
    lineColor: "#6f7785",
    secondaryColor: "#e8f7f5",
    tertiaryColor: "#f4f6fa",
    fontFamily: "Segoe UI, Noto Sans KR, Arial",
    fontSize: "16px",
  },
});


function getCase(id) {
  return cases.find((item) => item.id === id) || null;
}

// 파트 번호는 게임 흐름 순서다(README의 파트 표와 같은 순서).
function casePartLabel(item) {
  return `파트 ${cases.indexOf(item) + 1} · ${item.step}`;
}

function renderCaseCards() {
  els.caseCards.innerHTML = cases.map((item) => `
    <article class="case-card">
      <p class="case-number">${escapeHtml(casePartLabel(item))}</p>
      <h3>${escapeHtml(item.title)}</h3>
      <p>${escapeHtml(item.card)}</p>
      <button type="button" class="case-open" data-case-id="${escapeHtml(item.id)}">파트 읽기 →</button>
    </article>
  `).join("");

  els.caseCards.querySelectorAll("[data-case-id]").forEach((button) => {
    button.addEventListener("click", () => selectCase(button.dataset.caseId));
  });
}

// 파트 화면: 기획(또는 받은 요구) → 구현 → 문제와 판단(있을 때) → 결과, 그 아래 이 파트의 구조.
function renderCaseDetail(item) {
  if (!item) {
    els.caseDetail.hidden = true;
    els.caseDetail.innerHTML = "";
    return;
  }

  const problems = item.problems.map((entry) => `
    <li>
      <p class="case-problem"><strong>${entry.expected ? "예상한 문제" : "문제"}</strong>${escapeHtml(entry.problem)}</p>
      ${entry.judgment ? `<p class="case-judgment"><strong>판단</strong>${escapeHtml(entry.judgment)}</p>` : ""}
      <p class="case-solution"><strong>해결</strong>${escapeHtml(entry.solution)}</p>
    </li>
  `).join("");
  const flow = item.structure.map((step, index) => `
    <li><span>${String(index + 1).padStart(2, "0")}</span>${escapeHtml(step)}</li>
  `).join("");

  const heroItem = item.heroMedia ? evidence[item.heroMedia] : null;
  // 정지 이미지는 재생 표시 없이 자르지 않고 보여 준다.
  const heroIsStill = heroItem && !mediaOf(heroItem).video;
  const resultMedia = heroItem
    ? `<button type="button" class="case-hero-media${heroIsStill ? " is-still" : ""}" data-hero-media aria-label="${heroIsStill ? "결과 화면 크게 보기" : "결과 영상 재생"}: ${escapeHtml(heroItem.caption)}">
        <img src="${escapeHtml(mediaOf(heroItem).poster)}" alt="">
        <span class="play-badge" aria-hidden="true">${heroIsStill ? "크게 보기" : "▶ 재생"}</span>
        <span class="case-hero-caption">${escapeHtml(heroItem.caption)}</span>
      </button>`
    : "";
  const stat = item.heroStat
    ? `<div class="case-hero-stat">
        <strong>${escapeHtml(item.heroStat.value)}</strong>
        <span>${escapeHtml(item.heroStat.label)}</span>
        <small>${escapeHtml(item.heroStat.note)}</small>
      </div>`
    : "";
  const nextCase = cases[cases.indexOf(item) + 1] || null;
  const nextLink = nextCase
    ? `<button type="button" class="case-open" data-case-next="${escapeHtml(nextCase.id)}">다음 파트 · ${escapeHtml(nextCase.step)} →</button>`
    : `<button type="button" class="case-open" data-case-list>파트 목록으로 →</button>`;

  els.caseDetail.hidden = false;
  els.caseDetail.innerHTML = `
    <header class="case-detail-head">
      <div>
        <p class="case-number">${escapeHtml(projectName.toUpperCase())} · ${escapeHtml(casePartLabel(item))}</p>
        <h2>${escapeHtml(item.title)}</h2>
        <p class="case-scope"><strong>이 파트에서 직접 만든 것</strong>${escapeHtml(item.scope)}</p>
      </div>
      <button type="button" class="case-back" data-case-list>파트 목록</button>
    </header>
    <div class="case-story-grid">
      <article class="is-wide"><h3>${item.origin === "planned" ? "1 기획 — 이렇게 만들자고 제안했다" : "1 받은 요구 — 이 파트가 해야 했던 일"}</h3><p>${escapeHtml(item.intent)}</p><p>${escapeHtml(item.design)}</p></article>
      <article class="is-wide"><h3>2 구현 — 이렇게 만들었다</h3><p>${escapeHtml(item.build)}</p></article>
      ${problems ? `<article class="is-wide"><h3>3 문제와 판단 — 이렇게 판단해 풀었다</h3><ol class="case-problems">${problems}</ol></article>` : ""}
    </div>
    <section class="case-result${resultMedia ? "" : " is-text-only"}">
      <div class="case-result-text">
        <h3>${problems ? "4" : "3"} 결과 — 플레이에서 보이는 것</h3>
        <p>${escapeHtml(item.play)}</p>
        <p class="case-result-limit"><strong>남은 한계</strong>${escapeHtml(item.feedback)}</p>
        ${item.demo ? `<a class="case-open case-demo" href="${escapeHtml(item.demo)}">${escapeHtml(item.demoLabel)} →</a>` : ""}
      </div>
      ${resultMedia}
    </section>
    <nav class="case-next" aria-label="이어서 읽기">${nextLink}</nav>
    <section class="case-code-intro">
      <p class="eyebrow">이 파트의 구조</p>
      <section class="case-flow"><h3>구현 흐름</h3><ol>${flow}</ol></section>
      <section class="case-implementation"><h3>구현과 근거</h3><p>${escapeHtml(item.implementation)}</p><h3>확인 방법</h3><p>${escapeHtml(item.evidence)}</p>${stat}</section>
      <div class="case-actions"><button class="case-cta" type="button" data-case-node="${escapeHtml(item.nodeId)}">구조 다이어그램과 설계 노트 보기 <span aria-hidden="true">↓</span></button></div>
    </section>
  `;

  els.caseDetail.querySelectorAll("[data-case-list]").forEach((button) => {
    button.addEventListener("click", () => setAppView("cases"));
  });
  const heroButton = els.caseDetail.querySelector("[data-hero-media]");
  if (heroButton) heroButton.addEventListener("click", () => openMedia(heroItem));
  const nextButton = els.caseDetail.querySelector("[data-case-next]");
  if (nextButton) nextButton.addEventListener("click", () => {
    selectCase(nextButton.dataset.caseNext);
    window.scrollTo({ top: 0 });
  });
  els.caseDetail.querySelector("[data-case-node]").addEventListener("click", () => {
    document.getElementById("graph-wrap").scrollIntoView({ behavior: "smooth", block: "start" });
  });
}

function updateAppNavigation(view) {
  document.querySelectorAll("[data-app-view]").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.appView === view);
  });
}

// 화면 전환은 주소를 쌓아 브라우저 뒤로 가기가 직전 화면(파트)으로 돌아오게 한다.
function writeHash(hash) {
  if (window.location.hash === hash) return;
  history.pushState(null, "", hash);
}

function resetScroll() {
  window.scrollTo({ top: 0 });
  const main = document.querySelector(".main-panel");
  if (main) main.scrollTop = 0;
}

function setAppView(view, options = {}) {
  if (currentCaseId) lastCaseId = currentCaseId;
  currentCaseId = null;
  currentView = view;
  els.layout.classList.remove("case-mode");
  els.layout.classList.toggle("map-mode", view === "systems");
  renderCaseDetail(null);
  els.caseHub.hidden = view !== "cases";
  els.systemMap.hidden = view !== "systems";
  els.layout.hidden = view === "cases";
  updateAppNavigation(view);
  renderAppendixBar();
  renderTree();
  if (view === "systems") renderSystemMap();
  // 부록의 전체 설계 노트는 항상 전체 구조에서 시작한다. 지도에서 특정 노드로 갈 때만 resetNode:false.
  if (view === "code" && options.resetNode !== false) {
    navStack.length = 0;
    selectNode("overview", { pushHistory: false, preserveScroll: false, preserveCase: true });
  }
  if (options.updateHash !== false) writeHash(view === "systems" ? mapHash() : `#${view}`);
  resetScroll();
}

function selectCase(id, options = {}) {
  const item = getCase(id);
  if (!item) return;
  currentCaseId = item.id;
  lastCaseId = item.id;
  currentView = "case";
  els.layout.classList.add("case-mode");
  els.layout.classList.remove("map-mode");
  els.caseHub.hidden = true;
  els.layout.hidden = false;
  els.systemMap.hidden = true;
  updateAppNavigation("cases");
  renderCaseDetail(item);
  renderAppendixBar();
  renderTree();
  if (options.updateHash !== false) writeHash(`#case=${encodeURIComponent(item.id)}`);
  resetScroll();
  selectNode(item.nodeId, { pushHistory: false, preserveScroll: false, preserveCase: true });
}

// 부록 화면 맨 위 막대: 지금 위치와, 읽던 파트로 돌아가는 길.
function renderAppendixBar() {
  const labels = { systems: "전체 시스템 지도", code: "전체 설계 노트" };
  const label = labels[currentView];
  els.appendixBar.hidden = !label;
  if (!label) {
    els.appendixBar.innerHTML = "";
    return;
  }
  const other = currentView === "systems" ? "code" : "systems";
  const back = getCase(lastCaseId);
  els.appendixBar.innerHTML = `
    <div class="appendix-where"><span>부록</span><strong>${label}</strong></div>
    <div class="appendix-actions">
      <button type="button" class="text-link-button" data-appendix-other>${labels[other]} →</button>
      <button type="button" class="appendix-back" data-appendix-back>${back ? `← ${escapeHtml(casePartLabel(back))}` : "← 내가 맡은 파트"}</button>
    </div>`;
  els.appendixBar.querySelector("[data-appendix-other]").addEventListener("click", () => setAppView(other));
  els.appendixBar.querySelector("[data-appendix-back]").addEventListener("click", () => {
    if (back) selectCase(back.id);
    else setAppView("cases");
  });
}

function renderTree() {
  els.tree.innerHTML = "";
  const query = treeSearchQuery.trim().toLocaleLowerCase("ko-KR");
  let visibleItemCount = 0;

  const addHeading = (text) => {
    const heading = document.createElement("h3");
    heading.className = "tree-section-title";
    heading.textContent = text;
    els.tree.appendChild(heading);
  };
  const addItem = (text, onClick, active, counts = true) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "tree-item";
    button.textContent = text;
    if (active) {
      button.classList.add("active");
      button.setAttribute("aria-current", "true");
    }
    button.addEventListener("click", onClick);
    els.tree.appendChild(button);
    if (counts) visibleItemCount += 1;
  };

  // 위: 내가 맡은 파트(게임 흐름 순서). 아래: 부록. 전체 코드 트리는 부록 화면에서만 펼친다.
  addHeading("내가 맡은 파트");
  cases
    .filter((item) => !query || `${item.step} ${item.title}`.toLocaleLowerCase("ko-KR").includes(query))
    .forEach((item) => addItem(casePartLabel(item), () => selectCase(item.id), item.id === currentCaseId));

  addHeading("부록");
  addItem("전체 시스템 지도", () => setAppView("systems"), currentView === "systems", false);
  if (currentView !== "code") {
    addItem("전체 설계 노트", () => setAppView("code"), false, false);
    finishTree();
    return;
  }
  addHeading("부록 · 전체 설계 노트");

  treeGroups.forEach((group) => {
    const groupMatches = group.title.toLocaleLowerCase("ko-KR").includes(query);
    const visibleIds = group.ids.filter((id) => {
      const node = nodes[id];
      if (!node) return false;
      return !query || groupMatches || node.title.toLocaleLowerCase("ko-KR").includes(query);
    });

    if (visibleIds.length === 0) return;

    const wrapper = document.createElement("div");
    wrapper.className = "tree-group";
    const title = document.createElement("button");
    title.type = "button";
    title.className = "tree-title";
    title.textContent = group.title;
    title.setAttribute("aria-label", group.title);
    const isExpanded = Boolean(query) || expandedTreeGroups.has(group.title);
    title.setAttribute("aria-expanded", String(isExpanded));
    wrapper.appendChild(title);

    const items = document.createElement("div");
    items.className = "tree-group-items";
    items.hidden = !isExpanded;

    title.addEventListener("click", () => {
      if (expandedTreeGroups.has(group.title)) {
        expandedTreeGroups.delete(group.title);
      } else {
        expandedTreeGroups.add(group.title);
      }
      renderTree();
    });

    visibleIds.forEach((id) => {
      const node = nodes[id];
      const button = document.createElement("button");
      button.type = "button";
      button.className = `tree-item ${node.kind === "class" ? "child" : ""}`;
      button.dataset.id = id;
      button.textContent = codeOwnerTag[node.owner] ? `${node.title} · ${codeOwnerTag[node.owner].tree}` : node.title;
      button.addEventListener("click", () => selectNode(id));
      if (id === currentNodeId) button.classList.add("active");
      items.appendChild(button);
      visibleItemCount += 1;
    });

    wrapper.appendChild(items);
    els.tree.appendChild(wrapper);
  });

  finishTree();

  function finishTree() {
    if (visibleItemCount > 0) return;
    const empty = document.createElement("p");
    empty.className = "tree-empty";
    empty.textContent = "일치하는 파트나 노드가 없습니다.";
    els.tree.appendChild(empty);
  }
}

async function selectNode(id, options = {}) {
  const node = nodes[id];
  if (!node) return;
  if (!options.preserveCase) {
    const leavingCase = Boolean(currentCaseId);
    if (leavingCase) lastCaseId = currentCaseId;
    currentCaseId = null;
    els.layout.classList.remove("case-mode");
    renderCaseDetail(null);
    if (leavingCase) {
      currentView = "code";
      updateAppNavigation("code");
      renderAppendixBar();
      renderTree();
      writeHash("#code");
    }
  }
  const scrollState = captureScrollState();
  const shouldPushHistory = options.pushHistory !== false && currentNodeId && currentNodeId !== id;
  if (shouldPushHistory) navStack.push(currentNodeId);
  currentNodeId = id;
  updateBackButton();
  document.querySelectorAll(".tree-item[data-id]").forEach((item) => item.classList.toggle("active", item.dataset.id === id));
  els.title.textContent = node.title;
  els.summary.textContent = codeOwnerTag[node.owner] ? `${codeOwnerTag[node.owner].summary} · ${node.summary || ""}` : node.summary || "";
  els.intent.textContent = node.intent || "";
  els.issue.textContent = node.issue || "";
  els.final.textContent = node.final || "";
  els.next.textContent = node.next || "";
  renderNotes(node);
  renderEvidence(node);
  await renderGraph(node);
  if (options.preserveScroll !== false) restoreScrollState(scrollState);
}




function renderEvidence(node) {
  els.evidence.innerHTML = "";
  // 사례 화면에서는 맨 위 대표 영상을 아래 목록에서 빼서 같은 화면이 두 번 나오지 않게 한다.
  const activeCase = currentCaseId ? getCase(currentCaseId) : null;
  const heroItem = activeCase && activeCase.heroMedia ? evidence[activeCase.heroMedia] : null;
  const items = (node.evidence || []).filter((item) => item !== heroItem);
  els.evidenceSection.querySelector("h2").textContent = activeCase ? "추가 실행 화면" : "실행 화면";
  els.evidenceSection.hidden = items.length === 0;
  items.forEach((item) => {
    const media = mediaOf(item);
    const button = document.createElement("button");
    button.type = "button";
    button.className = "evidence-item";
    button.innerHTML = `<img src="${escapeHtml(media.poster)}" alt="" loading="lazy">${media.video ? '<span class="play-badge" aria-hidden="true">▶</span>' : ""}<span>${escapeHtml(item.caption)}</span>`;
    button.addEventListener("click", () => openMedia(item));
    els.evidence.appendChild(button);
  });
}

async function renderGraph(node) {
  els.graph.className = "mermaid";
  els.graph.removeAttribute("data-processed");
  els.graph.textContent = node.graph || "flowchart TD\nempty[No graph]";
  try {
    await mermaid.run({ nodes: [els.graph] });
    captureGraphBaseSize();
    applyGraphScale();
    attachGraphClicks(node);
  } catch (err) {
    renderGraphFallback(node);
  }
}

function renderGraphFallback(node) {
  const classButtons = [...new Set(Object.values(node.links || {}))].map((id) => {
    const target = nodes[id];
    if (!target) return "";
    return `<button type="button" data-node-id="${escapeHtml(id)}">${escapeHtml(target.title)}</button>`;
  }).join("");
  els.graph.className = "graph-fallback";
  els.graph.innerHTML = `
    <p class="graph-fallback-kicker">STRUCTURE SUMMARY</p>
    <strong>${escapeHtml(node.title)}</strong>
    <p>${escapeHtml(node.summary || "")}</p>
    <div class="graph-fallback-nodes">${classButtons || "<span>이 노드에는 연결된 하위 구조가 없습니다.</span>"}</div>
    <p class="graph-fallback-note">그래프 라이브러리를 불러올 수 없는 환경에서도, 관련 구조와 설계 노트 탐색은 계속 사용할 수 있습니다.</p>
  `;
  els.graph.querySelectorAll("[data-node-id]").forEach((button) => {
    button.addEventListener("click", () => selectNode(button.dataset.nodeId));
  });
}

// 그래프 노드 이름이 다른 노드의 제목이거나 node.links에 있으면 그 노드로 이동한다.
function attachGraphClicks(node) {
  const labels = new Map();
  Object.entries(nodes).forEach(([id, item]) => labels.set(normalizeLabel(item.title), id));
  Object.entries(node.links || {}).forEach(([label, id]) => labels.set(normalizeLabel(label), id));
  els.graph.querySelectorAll("g.node").forEach((group) => {
    const target = labels.get(normalizeLabel(group.textContent || ""));
    if (!target || !nodes[target]) return;
    group.classList.add("graph-clickable");
    group.addEventListener("click", () => selectNode(target));
  });
}

// 공개 데모·사례 문서와 설계 노트를 카드로 보여 주고, 노트를 누르면 오른쪽 칸에 띄운다.
function renderNotes(node) {
  els.scripts.innerHTML = "";
  currentNotes = node.notes || [];
  if (node.demo) els.scripts.insertAdjacentHTML("beforeend", `<a class="script-card" href="${escapeHtml(node.demo)}"><strong>공개 데모 열기 →</strong><p>원본 대신 같은 흐름을 재현한 데모</p></a>`);
  if (node.doc) els.scripts.insertAdjacentHTML("beforeend", `<a class="script-card" href="${repoBase}${escapeHtml(node.doc)}" target="_blank" rel="noreferrer"><strong>사례 문서 ↗</strong><p>GitHub에서 문서 열기</p></a>`);
  currentNotes.forEach((item, index) => {
    const card = document.createElement("article");
    card.className = "script-card";
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = item.name;
    button.addEventListener("click", () => showNote(index));
    const desc = document.createElement("p");
    desc.textContent = `${item.language} · 공개용 요약`;
    card.append(button, desc);
    els.scripts.appendChild(card);
  });
  els.scriptSection.hidden = els.scripts.children.length === 0;
  if (currentNotes.length) {
    showNote(0);
    return;
  }
  els.codePath.textContent = "";
  els.codeActions.innerHTML = "";
  els.codePreview.innerHTML = "<code>이 노드에는 공개 설계 노트가 없습니다. 하위 구조에서 노트를 확인할 수 있습니다.</code>";
}

function showNote(index) {
  const item = currentNotes[index];
  if (!item) return;
  els.codePath.textContent = item.name;
  els.codeActions.innerHTML = "";
  currentNotes.forEach((other, otherIndex) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = other.name;
    button.classList.toggle("is-active", otherIndex === index);
    button.addEventListener("click", () => showNote(otherIndex));
    els.codeActions.appendChild(button);
  });
  els.codePreview.innerHTML = `<code>${escapeHtml(item.source)}</code>`;
}

function normalizeLabel(value) {
  return value
    .replace(/[+#+\-()[\]{}:,]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase()
    .replace(/\s*&\s*/g, " ")
    .replace(/\s*\/\s*/g, " ");
}





// 현재 노드의 파일 중 그 이름을 "선언"한 파일을 먼저 찾고, 없으면 이름이 나오는 파일을 연다.


// 이름의 선언 행(메서드·생성자·속성·필드·이벤트·타입). 호출부·주석·return 문은 제외한다.

// 이동할 행: 선언 행을 우선하고, 없으면 이름이 처음 나오는 행, 그것도 없으면 0(이동 안 함).



function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
}


function captureScrollState() {
  const main = document.querySelector(".main-panel");
  return {
    windowX: window.scrollX,
    windowY: window.scrollY,
    mainTop: main ? main.scrollTop : 0,
    mainLeft: main ? main.scrollLeft : 0,
    graphTop: els.graphWrap ? els.graphWrap.scrollTop : 0,
    graphLeft: els.graphWrap ? els.graphWrap.scrollLeft : 0,
  };
}

function restoreScrollState(state) {
  requestAnimationFrame(() => {
    const main = document.querySelector(".main-panel");
    if (main) {
      main.scrollTop = state.mainTop;
      main.scrollLeft = state.mainLeft;
    }
    if (els.graphWrap) {
      els.graphWrap.scrollTop = state.graphTop;
      els.graphWrap.scrollLeft = state.graphLeft;
    }
    window.scrollTo(state.windowX, state.windowY);
  });
}

function openMedia(item) {
  const modal = document.getElementById("media-modal");
  const media = mediaOf(item);
  const image = document.getElementById("modal-image");
  const video = document.getElementById("modal-video");
  image.hidden = Boolean(media.video);
  video.hidden = !media.video;
  if (media.video) {
    video.poster = media.poster;
    video.src = media.video;
    video.play().catch(() => {});
  } else {
    image.src = item.src;
  }
  document.getElementById("modal-caption").textContent = item.caption;
  modal.showModal();
}

function captureGraphBaseSize() {
  const svg = els.graph.querySelector("svg");
  if (!svg) return;
  const viewBox = svg.viewBox && svg.viewBox.baseVal;
  const width = viewBox && viewBox.width ? viewBox.width : parseFloat(svg.getAttribute("width")) || svg.getBoundingClientRect().width || 760;
  const height = viewBox && viewBox.height ? viewBox.height : parseFloat(svg.getAttribute("height")) || svg.getBoundingClientRect().height || 420;
  graphBaseSize = { width: Math.max(width, 320), height: Math.max(height, 220) };
}

function applyGraphScale() {
  const svg = els.graph.querySelector("svg");
  if (svg) {
    svg.style.width = `${graphBaseSize.width * graphScale}px`;
    svg.style.height = `${graphBaseSize.height * graphScale}px`;
  }
  els.graph.style.width = `${graphBaseSize.width * graphScale}px`;
  els.graph.style.height = `${graphBaseSize.height * graphScale}px`;
  document.getElementById("zoom-reset").textContent = `${Math.round(graphScale * 100)}%`;
}

function setGraphScale(next) {
  graphScale = Math.max(0.55, Math.min(2.4, next));
  applyGraphScale();
}

document.getElementById("zoom-out").addEventListener("click", () => setGraphScale(graphScale - 0.15));
document.getElementById("zoom-in").addEventListener("click", () => setGraphScale(graphScale + 0.15));
document.getElementById("zoom-reset").addEventListener("click", () => setGraphScale(1));
els.graphWrap.addEventListener("wheel", (event) => {
  if (!event.ctrlKey && !event.shiftKey) return;
  event.preventDefault();
  setGraphScale(graphScale + (event.deltaY < 0 ? 0.12 : -0.12));
}, { passive: false });

function updateBackButton() {
  const button = document.getElementById("nav-back");
  if (!button) return;
  button.disabled = navStack.length === 0;
}

document.getElementById("nav-back").addEventListener("click", () => {
  const previous = navStack.pop();
  if (previous) selectNode(previous, { pushHistory: false });
  updateBackButton();
});

document.getElementById("theme-toggle").addEventListener("click", () => {
  const enabled = document.body.classList.toggle("dark-theme");
  document.getElementById("theme-toggle").textContent = enabled ? "White" : "Black";
});

document.getElementById("modal-close").addEventListener("click", () => document.getElementById("media-modal").close());
document.getElementById("media-modal").addEventListener("close", () => {
  const video = document.getElementById("modal-video");
  video.pause();
  video.removeAttribute("src");
  video.load();
});

els.treeSearch.addEventListener("input", (event) => {
  treeSearchQuery = event.target.value;
  renderTree();
});

const defaultCodePanelWidth = 460;

function setCodePanelWidth(width) {
  const maximum = Math.min(820, window.innerWidth * 0.62);
  const nextWidth = Math.max(320, Math.min(maximum, width));
  els.layout.style.setProperty("--code-panel-width", `${Math.round(nextWidth)}px`);
  els.codeResizer.setAttribute("aria-valuenow", String(Math.round(nextWidth)));
}

els.codeResizer.addEventListener("pointerdown", (event) => {
  if (!window.matchMedia("(min-width: 1281px)").matches) return;
  els.layout.classList.add("is-resizing");
  els.codeResizer.setPointerCapture(event.pointerId);
});

els.codeResizer.addEventListener("pointermove", (event) => {
  if (!els.layout.classList.contains("is-resizing")) return;
  setCodePanelWidth(window.innerWidth - event.clientX);
});

function finishCodePanelResize(event) {
  if (!els.layout.classList.contains("is-resizing")) return;
  els.layout.classList.remove("is-resizing");
  if (els.codeResizer.hasPointerCapture(event.pointerId)) {
    els.codeResizer.releasePointerCapture(event.pointerId);
  }
}

els.codeResizer.addEventListener("pointerup", finishCodePanelResize);
els.codeResizer.addEventListener("pointercancel", finishCodePanelResize);
els.codeResizer.addEventListener("dblclick", () => setCodePanelWidth(defaultCodePanelWidth));
els.codeResizer.addEventListener("keydown", (event) => {
  if (event.key !== "ArrowLeft" && event.key !== "ArrowRight" && event.key !== "Home") return;
  event.preventDefault();
  if (event.key === "Home") {
    setCodePanelWidth(defaultCodePanelWidth);
    return;
  }
  const current = parseFloat(getComputedStyle(els.layout).getPropertyValue("--code-panel-width")) || defaultCodePanelWidth;
  setCodePanelWidth(current + (event.key === "ArrowLeft" ? 24 : -24));
});

setCodePanelWidth(defaultCodePanelWidth);

window.selectNode = selectNode;
document.querySelectorAll("[data-app-view]").forEach((button) => {
  button.addEventListener("click", () => setAppView(button.dataset.appView));
});

function openInitialView() {
  const hash = decodeURIComponent(window.location.hash || "");
  const caseMatch = hash.match(/^#case=(.+)$/);
  if (caseMatch && getCase(caseMatch[1])) {
    selectCase(caseMatch[1], { updateHash: false });
    return;
  }
  const mapMatch = hash.match(/^#map=(.+)$/);
  if (hash === "#systems" || mapMatch) {
    const [first, second] = mapMatch ? mapMatch[1].split("/") : [];
    mapState.mode = first === "mine" ? "mine" : "all";
    mapState.axis = first && first !== "mine" && mapAxisById(first) ? first : null;
    mapState.node = mapState.axis && second && systemMap.nodes[second] ? second : null;
    setAppView("systems", { updateHash: false });
    return;
  }
  if (hash === "#code") {
    setAppView(hash.slice(1), { updateHash: false });
    return;
  }
  setAppView("cases", { updateHash: false });
}

renderCaseCards();
renderTree();
if (window.location.hash.startsWith("#case=")) openInitialView();
else selectNode("overview", { pushHistory: false, preserveScroll: false, preserveCase: true }).then(openInitialView);
window.addEventListener("popstate", openInitialView);
