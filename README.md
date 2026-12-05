# Interactive Game Systems

하나의 실물 타격 장치를 카메라 포즈 인식 기반 격투와 리듬 플레이에 연결한 체감형 게임의 실무 프로젝트입니다. Unity 클라이언트 개발자로 참여해 채보 제작 도구와 장치 연결 화면은 직접 기획·구현했고, 1대1 리듬 대전과 포즈 데이터 도구는 받은 요구를 구현했습니다.

<table>
  <tr>
    <td><a href="https://sj97p.github.io/Interactive-Game-Systems-CodeMap/"><img src="assets/navigation/code-map-link.svg" width="420" alt="인터랙티브 코드맵"></a></td>
    <td><a href="https://sj97p.github.io/Interactive-Game-Systems-CodeMap/demos/"><img src="assets/navigation/demo-lab-link.svg" width="420" alt="데모 랩"></a></td>
  </tr>
</table>

## 프로젝트 개요

| 항목 | 내용 |
|---|---|
| 프로젝트 | Interactive Game Systems (실무, 공개용 명칭) |
| 장르 | 실물 타격 장치·카메라 포즈 인식 기반 체감형 격투·리듬게임 |
| 기간 | 2024.07 ~ 2025.02 |
| 인원 | 4인 팀 · 디자인 1인 포함 |
| 역할 | Unity 클라이언트 개발 / 채보 제작 도구·장치 연결 화면 기획과 구현 / 1대1 리듬 대전·포즈 데이터 도구 구현 |
| 엔진 / 언어 | Unity / C# / JavaScript / Node.js / C++ |
| 핵심 기술 | Unity EditorWindow, BLE, Photon, MediaPipe, JSON, UDP·TCP, Node.js·Express |

## 게임: 실제로 친 타격이 두 게임의 입력이 된다

플레이어는 여러 위치에 센서가 달린 타격 장치를 칩니다. 장치 연결은 두 게임이 함께 쓰고, 그 뒤로 두 갈래로 나뉩니다. 리듬 게임에서는 곡의 박자에 맞춰 내려오는 노트를 장치를 쳐서 맞히고, 격투 게임에서는 카메라로 읽은 발차기 자세와 실제 타격이 함께 맞아야 공격이 됩니다.

### 차별성과 고객층

- **차별성:** 미트를 치는 태권도 수련을 게임으로 바꿨습니다. 실제 타격과 발차기 자세가 함께 맞아야 공격이 되어 놀이이면서도 동작을 제대로 해야 하고, 장치 하나로 리듬·격투 두 게임을 합니다.
- **고객층:** 태권도장·학교 등 태권도를 가르치는 교육 시설입니다.

## 시스템 구조에서 내가 맡은 부분

칸 색은 구현 담당입니다(빨간 칸 직접 구현, 분홍 칸 직접 구현 후 다른 사람이 수정, 흰 칸 팀원·기존 코드, 점선 칸 외부 기술). 직접 맡은 파트는 아래 [맡은 파트](#맡은-파트)에서 코드맵의 파트 화면으로 이어지고, 축을 눌러 하위 구조와 설계 노트까지 보는 지도는 [코드맵 부록](https://sj97p.github.io/Interactive-Game-Systems-CodeMap/#systems)에 있습니다.

```mermaid
flowchart TB
  subgraph PLAY["장치 입력이 두 게임으로 이어지는 흐름"]
    direction LR
    subgraph A1["장치 연결 · 공통"]
      direction TB
      BLEUI["장치 연결·진단 화면"]:::mine
      BLEPLUG["BLE 저수준 통신"]:::ext
    end
    subgraph A2["리듬 · 채보 제작"]
      direction TB
      CHART["BPM 채보 제작 도구"]:::mine
      TIMING["인게임 노트 타이밍"]:::mine
    end
    subgraph A3["리듬 · 플레이"]
      direction TB
      RCORE["리듬 게임 본체"]:::team
      DUEL["1대1 매칭·점수·결과"]:::mine
    end
    subgraph A4["격투 · 포즈와 판정"]
      direction TB
      POSE["포즈 데이터 웹 도구·중계"]:::mine
      RIG["Unity 리깅 수신부"]:::both
      INFER["관절 추론 (MediaPipe)"]:::ext
      CLASS["자세 분류 모델"]:::team
      JUDGE["자세 + 타격 결합 판정"]:::team
      FCORE["격투 게임 본체"]:::team
    end
    BLEUI ~~~ BLEPLUG
    CHART ~~~ TIMING
    RCORE ~~~ DUEL
    POSE ~~~ RIG ~~~ INFER ~~~ CLASS ~~~ JUDGE ~~~ FCORE
    A1 --> A2 --> A3
    A1 --> A4
  end
  subgraph BASE["기반"]
    direction LR
    SERVER["C++ 서버–Unity 연동"]:::both
    NET["네트워크 계층 (HNetwork)"]:::ext
  end
  PLAY ~~~ BASE
  classDef mine fill:#DF5D4B,color:#fff,stroke:#DF5D4B
  classDef both fill:#F6C9C2,color:#333,stroke:#DF5D4B
  classDef team fill:#fff,color:#333,stroke:#999
  classDef ext fill:#fff,color:#666,stroke:#999,stroke-dasharray:4 3
```

| 구분 | 내용 |
|---|---|
| 직접 구현 (빨간 칸) | 장치 연결·진단 화면(인계받은 사내 연결 코드를 수정·확장), BPM 채보 제작 도구, 인게임 노트 타이밍, 1대1 매칭·점수·결과(Photon 예제 기반), 포즈 데이터 웹 도구·중계 |
| 직접 구현 후 다른 사람이 수정 (분홍 칸) | Unity 리깅 수신부(프로토타입 구현, 최종 채택 여부 미확인), C++ 서버–Unity 연동(초기 구현, 이후 상급자가 다듬음) |
| 팀원·기존 코드 (흰 칸) | 리듬 게임 본체, 격투 게임 본체(UFE 기반), 자세 분류 모델, 자세 + 타격 결합 판정, 디자인 |
| 외부 기술 (점선 칸) | BLE 플러그인, MediaPipe, HNetwork, Photon |

## 맡은 파트

파트 이름을 누르면 코드맵의 파트 화면이 열립니다. 게임 서버 연동은 코드맵 부록에 있습니다.

### 직접 기획한 파트

기획 → 구현 → 문제와 판단 → 결과 순서로 읽습니다.

#### [장치 연결·진단 화면](https://sj97p.github.io/Interactive-Game-Systems-CodeMap/#case=ble-diagnostics)

- **기획 이유** — 센서 신호가 들어오는지, 어느 힘과 범위로 쳐야 들어오는지, 어디서 연결이 끊기는지를 화면과 로그로 확인하고 해제·재연결·검색을 편하게 하려고 제안했습니다.
- **맡은 범위** — 장치 목록·연결·구독 상태 관리, 위치별 입력 표시, 게임별 입력 범위 연결

#### [BPM 채보 제작 도구](https://sj97p.github.io/Interactive-Game-Systems-CodeMap/#case=bpm-chart)

- **기획 이유** — 박자가 어긋나 생기는 플레이 불쾌함을 줄이려면 박자 자체의 정확도를 높여야 한다고 보고 BPM 단위 제작 도구를 건의했습니다.
- **맡은 범위** — 채보 데이터 구조·제작 흐름, EditorWindow 편집기, JSON 입출력, BPM 기반 인게임 노트 타이밍

### 받은 요구를 구현한 파트

받은 요구 → 구현 → 문제와 판단 → 결과 순서로 읽습니다.

#### [1대1 리듬 대전](https://sj97p.github.io/Interactive-Game-Systems-CodeMap/#case=photon-rhythm)

- **받은 요구** — 리듬 게임 멀티플레이의 기본인 1대1 점수 대결
- **맡은 범위** — Photon 1대1 매칭, 플레이 중 상대 점수 표시, 종료 후 결과 비교

#### [포즈 데이터 도구](https://sj97p.github.io/Interactive-Game-Systems-CodeMap/#case=mediapipe-bridge)

- **받은 요구** — 카메라 관절 좌표를 Unity 리깅과 자세 분류 쪽에 보내기
- **맡은 범위** — MediaPipe 실행 환경 선정, 웹 설정 화면, 좌표 가공·스케일 조정, Node.js 중계와 두 수신처 전달, 실행 파일 패키징

<details>
<summary>공개 범위</summary>

실제 회사명·프로젝트명·장치 식별자·전용 프로토콜·원본 소스는 공개하지 않습니다. 코드맵에는 공개용으로 다시 쓴 설계 노트와 재구성한 데모를 담았습니다. 1대1 리듬 대전 파트에는 공개를 확인받은 실행 화면을 넣었으며, 회사·제품명이 표시된 상단 창 제목줄만 잘랐습니다.

</details>
