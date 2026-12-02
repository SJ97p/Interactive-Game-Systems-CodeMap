# Interactive Game Systems Code Map

하나의 실물 타격 장치를 카메라 포즈 인식 기반 격투와 리듬 플레이에 연결한 체감형 게임 시스템 프로젝트입니다.

## 프로젝트 개요

| 항목 | 포트폴리오 표기 |
|---|---|
| 프로젝트 | Interactive Game Systems |
| 장르 | 실물 타격 장치·카메라 포즈 인식 기반 체감형 격투·리듬게임 |
| 기간 | 2024.07 ~ 2025.02 |
| 인원 | 4인 팀 프로젝트 · 디자인 1인 포함 |
| 역할 | Unity 클라이언트 개발 / BPM 채보 도구, BLE 연결·진단 UI, MediaPipe 데이터 브리지 및 게임 서버 연동 |
| 엔진·언어 | Unity / C# / JavaScript / Node.js / C++ |
| 핵심 기술 | Unity EditorWindow, Photon, BLE, MediaPipe, JSON, UDP·TCP, Node.js·Express, ODBC·Database |
| 직접 구현·재구성 | BPM 채보 제작·인게임 스폰, BLE 검색·연결·구독·재연결 및 6개 입력 시각화, 관절 좌표 가공·스케일 조정·UDP 전달, Unity–서버 API 연동 |

<table>
  <tr>
    <td><a href="https://sj97p.github.io/Interactive-Game-Systems-CodeMap/"><img src="assets/navigation/code-map-link.svg" width="420" alt="인터랙티브 코드맵"></a></td>
    <td><a href="https://sj97p.github.io/Interactive-Game-Systems-CodeMap/demos/"><img src="assets/navigation/demo-lab-link.svg" width="420" alt="데모 랩"></a></td>
  </tr>
</table>

## 플레이 흐름과 사례

타격 장치 연결은 두 게임이 함께 쓰고, 그 뒤로 리듬 게임과 격투 게임 두 갈래로 나뉩니다.

```mermaid
flowchart LR
  A["① 장치 연결 (공통)<br/>BLE 연결과 타격 입력 확인"] --> B["② 리듬 채보<br/>곡의 박자에 맞춰 노트를 배치"]
  B --> C["③ 1대1 리듬 대전<br/>두 플레이어의 점수 비교"]
  A --> D["④ 포즈 인식 (격투)<br/>카메라 관절 좌표를 자세 판정에 전달"]
```

| 흐름 | 갈래 | 플레이에서 일어나는 일 | 사례 (코드맵) |
|---|---|---|---|
| ① 장치 연결 | 공통 | 타격 장치를 검색해 연결하고 플레이에 들어가기 전에 여섯 입력 채널을 확인합니다. | [BLE 연결·입력 진단 흐름](https://sj97p.github.io/Interactive-Game-Systems-CodeMap/#case=ble-diagnostics) |
| ② 리듬 채보 | 리듬 | 제작 도구에서 기록하고 편집한 채보를 읽어 곡의 박자에 맞춰 노트를 등장시킵니다. | [BPM·Offset 기반 채보 제작 도구](https://sj97p.github.io/Interactive-Game-Systems-CodeMap/#case=bpm-chart) |
| ③ 1대1 리듬 대전 | 리듬 | 매칭한 두 플레이어가 리듬 게임을 진행하며 플레이 중 점수와 종료 후 결과를 비교합니다. | [Photon 기반 1대1 리듬 게임](https://sj97p.github.io/Interactive-Game-Systems-CodeMap/#case=photon-rhythm) |
| ④ 포즈 인식 | 격투 | 카메라에서 얻은 관절 좌표를 자세 판정 모듈에 전달합니다. 발차기 자세와 타격 신호가 함께 들어오면 공격이 성립합니다. | [MediaPipe 실행 환경 선택과 이중 데이터 전달](https://sj97p.github.io/Interactive-Game-Systems-CodeMap/#case=mediapipe-bridge) |

<details>
<summary>공개 범위</summary>

실제 회사명·프로젝트명·장치 식별자·전용 프로토콜·원본 소스는 공개하지 않습니다. CodeMap에는 설계 흐름, 공개용 예제와 재구성한 데모를 담았습니다. Photon 사례에는 공개를 확인받은 실행 화면을 추가했으며, 회사·제품명이 표시된 상단 창 제목줄만 잘랐습니다.

</details>
