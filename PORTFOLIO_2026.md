# 2026 포트폴리오 아카이브 | 2026 Portfolio Archive

**황인하 (Inha Hwang / HyperBlaze)**  
부산일과학고등학교 1학년 | Busan Il Science High School (Grade 10)  
GitHub: [`@HyperBlaze456`](https://github.com/HyperBlaze456) · Community & Open-Source: [`Instruct.kr`](https://github.com/instructkr)  
기준일 | As of: `2026-12-26`

> **문서 목적 | Purpose**  
> 2026년 한 해 동안 수행한 **대회 수상작, 전국 R&E 연구, Instruct.kr 오픈소스·세미나, 독립 AI/ML·시스템 연구, 개인 엔지니어링 프로젝트, 발표·교과 심화 탐구**를 정량 지표와 함께 한영 병기로 정리한 마스터 포트폴리오입니다.  
> *A bilingual master portfolio consolidating 2026 competition awards, national R&E research, Instruct.kr open-source & seminar contributions, independent AI/ML & systems research, personal engineering builds, and academic presentations—ready for review and publishing to `hyperblaze456.github.io`.*

---

## 한눈에 보기 | Executive Summary

| 구분 (Category) | 핵심 성과 (Key Highlights) |
| :--- | :--- |
| **🏆 주요 수상 & 전국 본선**<br>*Flagship Awards & Finals* | • **2026 AI 동행 데모데이 전국 본선 장관상** (과기정통부/한국과학창의재단, 책임·안전 AI 분과 — **TOPA**)<br>• **사제동행 2026 프롬프트 엔지니어링 학생경진대회 부산 최우수상** (부산시교육청, 팀 DORO 대표 — **모두바다/동행**)<br>• **제17회 전국 창의적 문제해결능력 경진대회 은상** (고등부 — AI 학습코치 **하루쌤 2.0**)<br>• **2026 부산 청소년과학탐구대회 과학토론 금상** (데이터센터 SMR 반대 / AI 의료진단 편향·신뢰성)<br>• **2026 전국 과학영재 창의연구(R&E) 전국 본선 진출** *(결과 대기중)* (정보1B — **UWB·IMU GaitFusion**) |
| **🏁 해커톤 · 예정 발표**<br>*Hackathons & Upcoming Talks* | • **CNU 연계 프로젝트 2027년 발표자 선정 (발표 예정)** (`cnu_cosmetics` · `CNU_mmqa` / SemEval 2027)<br>• 랄프톤 3기 해커톤 출품 (`MOA` — Flutter + 잠금화면 위젯) · 삼성휴먼테크논문대상 준비 (`conserving-rl`) |
| **🌐 Instruct.kr 오픈소스 · 세미나**<br>*Instruct.kr Open-Source & Talks* | • **PyTorch 스터디 리드** & 옵티마이저 스터디 참여<br>• [`nanokimi.c`](https://github.com/instructkr/nanokimi.c) (1,500 LOC 순수 C Kimi K3, 18 commits, PyTorch 수치 동등성·26× O(1) 디코더)<br>• [`ml-presentation-anim`](https://github.com/instructkr/ml-presentation-anim) (3Blue1Brown 스타일 Remotion+React Flow 발표 엔진 구축, 34 commits) & **LLM/인프라 논문 세미나 10회 발제** |
| **🔬 독립 AI/ML & 시스템 연구**<br>*Independent AI/ML Research* | • ACL 2027 Special Theme Track 대응 LLM 동질화 연구 (`homogenization-llm`) · 옴니모달 잠재공간 73-run 인과 분석 (`omni-gap-plato`) · DeepSeek-V4 Pallas-TPU 커널 자동 최적화 (`auto-jax-kernel`) · Flax NNX Kimi GDA (`kimi-gated-delta-attn`) |
| **⚙️ 에이전트 하네스 & 개인 프로젝트**<br>*Agent Harnesses & Personal Builds* | • **ssenrah-trivium** (86K+ LOC, 1,840+ tests, Tauri v2 + 3 CLI 통합) · AI 내신 플랫폼 (`Death Academy`) · 저전력 iPad 벡터 노트 (`MathNote`) · AI 빌더 커뮤니티 (`Nitro Regional`) · Live2D 자동 분해·리깅 (`My-VTuber`) · `RIFT VAULT` · `SystemEQ` · `kocr` |
| **🎤 학술 발표 · 교과 탐구 · 교류**<br>*Academic Talks & Inquiries* | • 대회·연구 공식 발표 **6건** · 교과 심화 탐구 발표·포스터 **9건+** (*분모 없는 어휘 병렬 샘플링 JAX*, *Redis 2 Py 3,000배*, *MNA 회로 시뮬레이터*, *열역학과 LLM* 등) · 노벨상 수상자 **Craig Mello 비공개 원탁토론** |

---

## 1. 핵심 수상 및 전국 본선 | Flagship Awards & National Finals

### 1.1 TOPA (톺아) — 근거를 보여주고 개인정보를 가려주는 AI 콘텐츠 위험 판독기
> **🏆 장관상 (Minister's Award)** · 2026 AI 동행 데모데이 전국 본선 (과학기술정보통신부 주최 / 한국과학창의재단 주관, 책임·안전 AI 분과, 청주 오스코, 2026.11.22)  
> **Team**: 매헬스월드 (부산일과학고) · **Repo**: `Desktop/contest/26_hack_prodigy` *(446 commits)*  
> **English**: *TOPA — Evidence-Backed AI Content Risk Inspector & Privacy-Preserving Pipeline*

- **문제 정의 | Problem**: 생성형 AI로 그럴듯한 기사·게시글이 대량 생산되면서 허위정보(환각)·기만·편향·개인정보 유출·학교폭력이 혼재되지만, 기존 도구는 단일 위험만 다루거나 단순 경고 라벨만 표시해 사용자의 비판적 검증 행동으로 이어지지 못함(Aslett et al., 2022). 웹에 누적된 위험 데이터는 차세대 AI 재학습을 오염시킴.
  - *Existing detectors target isolated risks with opaque badges that rarely shift user belief, while uncleaned web text pollutes next-generation AI training corpora.*
- **핵심 구현 | Architecture & Implementation**:
  - **Chrome 확장 프로그램 + FastAPI 판독 서버 + 실시간 관제 뷰(Admin Telemetry)**: 웹페이지 본문 선택 즉시 **6대 위험 축**(AI 글 가능성, 환각, 기만·오도, 개인정보, 편향, 학교폭력)을 0–3 등급(없음·주의·위험·중대)과 **문장·단어 단위 근거 하이라이팅**으로 시각화.
  - **하이브리드 Rule-First + Local ONNX NER + Selective LLM**: Kiwi 한국어 형태소 분석기와 정밀 규칙을 1차 적용하고, 개인정보 개체명 인식(`ko-pii-ner-roberta-base`)은 **PyTorch 제거 후 ONNX Runtime으로 로컬 추론**(원문 디스크 저장 0, 외부 전송 전 마스킹). 규칙 불확실 구간 및 배제 선동 판정에만 외부 분류기(OpenRouter) 호출.
  - **중앙 정책 테이블 & OpenTelemetry 단계별 리플레이**: 모든 등급 경계를 단일 정책 테이블(`grading.py`)로 통제하고, 부스 시연용 실시간 네트워크 다이어그램·단계별 스팬 리플레이(`admin/`) 구축.
  - *Chrome Extension + FastAPI scoring engine + OpenTelemetry step-replay admin console. Combines Kiwi morphological analysis, local ONNX NER PII masking (zero disk persistence), rule-first detectors, and selective LLM confirmation under a single centralized policy table.*
- **정량 검증 결과 | Verified Benchmarks** *(규칙 작성과 엄격히 분리된 Blind/Hold-out 평가)*:
  - **AI 글 문체 (KatFish)**: AUROC **0.89** (오탐 단정 방지를 위해 최대 등급 '주의'로 상한)
  - **기만·오도 (Deception, 60편)**: AUROC **0.98** (정상 글 오탐 0/30)
  - **환각 (Hallucination, 60편)**: AUROC **0.85**
  - **편향 (Bias, KoSBi)**: 규칙 단독 0.65 → 하이브리드 **AUROC 0.85–0.90**
  - **학교폭력 (School Violence, 60편)**: 괴롭힘 **25/30 탐지**, 정상 글 **오탐 0/30**
  - **개인정보 (PII, 1,441편+)**: 형식 번호 23/23 전수 탐지, 정상 글 **오탐 0/1,441**; PyTorch↔ONNX 1,483건 동등성 검증
  - **엔지니어링 완성도**: 자동 테스트 **1,105개** + 브라우저 E2E 테스트 **110개** 통과 *(예선 심사평: "고등학생 수준을 뛰어넘을 만큼 체계적이고 완성도가 높음")*.
- **기술 스택 | Tech Stack**: Python, FastAPI, TypeScript, Chrome Extension (MV3), ONNX Runtime, Kiwi, OpenTelemetry, OpenRouter, SQLite (masked telemetry).

---

### 1.2 모두바다 (동행 / Donghaeng) — 부산 해양 안전·배리어프리 AI 여행 플랫폼
> **🏆 최우수상 (Grand Prize, Busan Regional)** · 사제동행 2026 프롬프트 엔지니어링 학생경진대회 (부산광역시교육청 주관, 2026.05–08)  
> **Team**: DORO (*Developer Of Remarkable Output*, **대표학생 황인하**, 최원서·정석현·조민성, 지도교사 성신제)  
> **Repos**: `AndroidStudioProjects/donghaeng` *(41 commits)* · `donghaeng-backend` *(48 commits)* · 초기 프로토타입 `business/daehwae1`  
> **English**: *ModuBada (Donghaeng) — Barrier-Free & Coastal-Safety AI Travel Platform for Busan*

- **문제 정의 | Problem**: 부산 해안 관광은 기상·파고·이안류·해파리 등 해양 환경에 따라 일일 방문 가능 여부가 급변하고, 휠체어·이동약자는 경사로·계단 정보를 얻기 어려움. 공공데이터는 존재하지만 여행자의 행동 결정 언어로 번역되어 있지 않음.
  - *Public coastal weather, hazard alerts, and barrier-free datasets exist in silos without translating raw metrics into actionable safety and accessibility decisions.*
- **핵심 구현 | Architecture & Implementation**:
  - **해안 접근 지수 (Spot Access Index, 0–100)**: WMO 영향기반예보 및 관광기후지수 계보(참고 문헌 **19편** 기반 `ACCESS_INDEX.md`)를 적용한 **비보상적(non-compensatory) 감점 산식**. 스팟별 5 km KMA 예보 격자 + KHOA 조위관측소 + 행안부 재난문자를 결합하되, 동일 현상 이중감점 방지(`group max`)·상관 사건 감쇠 결합·활동 게이팅(`coastal`/`waterEntry`) 적용. 앱(`AccessIndexEngine.kt`)과 서버(`access_index.py`)에 1:1 동일 구현해 오프라인 일관성 보장.
  - **사실 기반 AI 여행 플래너 (SSE 스트리밍)**: LLM은 일정 뼈대만 설계하고, 장소·좌표·이동시간·날씨·안전등급·예약 링크는 전부 서버가 **6개 외부 API**(기상청, 국립해양조사원, 행안부 재난문자, 한국관광공사 무장애, 네이버 오픈API/NCP Maps, TMap 보행자 '계단 제외' 경로) 실데이터로 채워 환각 차단.
  - **배리어프리 정직성 & 네이티브 UX**: `barrierFree`(접근 가능)와 `barrierFreeSurveyed`(조사 등재)를 분리하고, 휠체어/고대비 모드·계단 제외 도보 길찾기·챌린지 체크인(사진 온디바이스 전용)·장소 공유 피드를 Jetpack Compose 네이티브 앱 5개 탭으로 구현. API Secret은 백엔드 프록시에만 격리.
  - *Native Android (Jetpack Compose, Hilt, Room, Naver Map SDK) + FastAPI/Postgres backend integrating 6 real-time public/map APIs. Features a 19-paper grounded non-compensatory Coastal Access Index, hallucination-proof server-grounded SSE AI itinerary planner, stair-free TMap pedestrian routing, and high-contrast/barrier-free modes.*
- **정량 검증 결과 | Verification**:
  - 백엔드·앱 계약 문서(`CONTRACT.md`) 우선 개발, 자동화 테스트 **240+개** 통과 (접근성/계약 회귀 검증 153+ 테스트 포함).
  - 부산 해안 스팟 11곳을 8개 5 km 격자로 실측 분해해 도심 단일 격자 편향 제거, AWS Lightsail 배포 구성 완료.
- **기술 스택 | Tech Stack**: Kotlin, Jetpack Compose, Material3, Hilt, Room, Naver Map SDK, Python, FastAPI, PostgreSQL/SQLite, Docker, OpenRouter, KMA/KHOA/KTO/TMap/NCP APIs.

---

### 1.3 하루쌤 2.0 — 신뢰도·인과 검증 기반 학교 AI 학습코치 재설계 (`CPS17`)
> **🥈 은상 (Silver Prize, National)** · 제17회 전국 창의적 문제해결능력 경진대회 고등부 (2026.08)  
> **Repo**: `Desktop/contest/cps17`  
> **English**: *HaruSsaem 2.0 — Calibrated, Anti-Feedback-Loop AI Learning Coach Architecture*

- **핵심 분석 | Root-Cause Diagnosis**: 기존 AI 학습코치 '하루쌤 1.0'의 10개 학생·교사·학부모 민원을 교차 분석해, 문제의 본질이 데이터 부족이 아니라 **검증 없는 확정적 개인화**에서 파생된 4대 구조 오류(프록시 타당성 오류, 판단 고착·자기확증 피드백 루프, 성과 편향 목적함수, 정보 흐름 설계 실패)임을 규명.
  - *Diagnosed 10 real-world stakeholder grievances into four structural failure modes: proxy validity errors, self-confirming feedback-loop lock-in, narrow outcome objectives ignoring psychological cost, and leaked information flows.*
- **시스템 설계 | System Redesign (신규 감지 채널 0개 원칙)**:
  - **정보 축소 및 3등급 권한 분리**: 기존 9개 지표 중 환경 교란 지표 3종(접속 시간·학습 시간대·카메라 집중도)을 명시적 배제(카메라는 수집 중단)하고, 선택 6종을 `수준 근거` / `해석 보조` / `보호 입력(비대칭)`으로 권한 분리.
  - **연습(85–90%) / 공통 기준 문제(10–15%) 표집 분리**: AI 추천 연습 결과로는 수준을 변경하지 못하게 차단하고, 공통 기준 문제 표집·근거 만료(2–4주)·학생 이의 제기로 자기확증 루프를 구조적으로 해체.
  - **9대 판단 원칙 & 3분기 파이프라인**: 자동 처리 3모드(근거 수렴 조정 / 무판단 안전 기본값 / 원인 비단정 보호) · 2주 한시적 판단 보류(20% 배포 게이트) · 교사 확인 큐 · 삼자 공개 필터(학생 최대 / 교사 필요 최소 / 학부모 사실 요약)를 설계하고 민원 10사례 및 신규 학생 A/B/C로 일관성 검증.
  - *Redesigned with zero new surveillance channels: dropped 3 environment-confounded signals, separated practice vs. standardized benchmark sampling (85–90% / 10–15%) to break self-confirming loops, codified 9 decision principles with a 20% deferral gate, and validated across all 10 grievances plus 3 unseen student stress cases.*

---

### 1.4 2026 부산 청소년과학탐구대회 — 과학토론 부문
> **🥇 금상 (Gold Prize)** · 2026 부산 청소년과학탐구대회 과학토론 (2026.04–05)  
> **Team**: 2인 팀 (황인하·장민재, 부산일과학고)  
> **English**: *Busan Youth Science Inquiry Competition — Science Debate (Gold Prize)*

- **교내 논제 — 데이터센터 전력 공급을 위한 SMR 증설 반대**:
  - IAEA 2024 카탈로그 공정률(상용 운전 2건)·NuScale 취소 사례를 근거로 2030년 데이터센터 전력 급증(415→945–1,000 TWh) 대비 SMR의 시간적·경제적 부적합성을 반박하고, Google 아이오와 109 MW 기준 Xe-100(열효율 40%) 결합 시 **272.5 MW 폐열(재생에너지 대비 2.5배)** → 연안 수온 +6.5 °C 및 용존산소 **−11.9% 감소**(USGS Weiss 산소표 기반)를 정량 산출.
  - 대안으로 **재생에너지 + BESS** 즉시 배치와 **액침 냉각(냉각 전력 58% 절감) + 폐열 온수 활용 미세조류 바이오순환(CO₂ 포집·바이오매스 생산)** 모델을 제시.
- **부산시 본선 논제 — AI 기반 의료 진단 시스템의 영향 분석 및 공정성·신뢰성 확보**:
  - Google Health 당뇨망막병증(90%+)·FDA IDx-DR 등 의료 접근성 개선 효과와 ISIC 피부암 데이터셋의 인종 편향(밝은 피부 70%+ vs 어두운 피부 <8%, 흑색종 사망률 3.75배 격차)을 비교 분석하고, 데이터 편향 완화·임상 신뢰성 확보를 위한 기술·정책적 프레임워크 제안.
  - *Delivered quantitative thermal/dissolved-oxygen counter-analysis against SMR expansion for AI data centers (proposing Renewables + BESS + immersion cooling + microalgae bio-loop) and fairness/reliability policy-technical frameworks for clinical AI diagnostics.*

---

### 1.5 UWB·IMU 융합 기반 일상 보행 측정 및 분석 시스템 (GaitFusion)
> **🏅 전국 본선 진출 (결과 대기중 | National Finalist, Results Pending)** · 2026 과학영재 창의연구(R&E) AI·정보 부문 (한국과학창의재단, 부산일과학고 정보1B팀, 2026.03–12)  
> **Team**: **황인하(1저자/팀원)**·임지환·최태원·정석현 (지도교사 설희준, 지도교수 허석렬)  
> **Repos (GitHub Public)**: [`uwb-firmware`](https://github.com/HyperBlaze456/uwb-firmware) *(34 commits)* · [`gaitfusion`](https://github.com/HyperBlaze456/gaitfusion) *(9 commits)* · [`uwb-health-server`](https://github.com/HyperBlaze456/uwb-health-server) *(34 commits)*  
> **English**: *Daily Gait Measurement & Clinical Analysis System Based on UWB–IMU Sensor Fusion*

- **문제 정의 | Problem**: 파킨슨병 등 신경퇴행성 질환은 진단 수년 전부터 보행 지표가 서서히 변하지만, 광학 모션캡처는 가정 설치가 불가능하고 IMU 단독은 적분 드리프트가 누적됨. UWB를 발목에 착용하면 걷는 내내 신체 반대편 앵커가 가려지는 **지속적(persistent) NLOS 오차**가 발생해 기존 비대칭 게이팅만으로는 발목 궤적이 공중으로 발산함.
  - *Ankle-worn UWB suffers persistent body-occluded NLOS bias that causes standard asymmetric-gating filters to diverge, preventing reliable home-based longitudinal gait tracking.*
- **핵심 구현 | End-to-End Hardware, Algorithm & Grounded RAG**:
  1. **자체 하드웨어 & 펌웨어 (`uwb-firmware`)**: MaUWB ESP32-S3 + DW3000 + MPU6050 기반 발목 태그(T0/T1) 및 Head(A0)·앵커(A1–A3) 5–6대 세트, Fritzing 회로 및 Blender 3D 케이스 설계, ESP-NOW 세트 페어링·웹 설정 앱·100 Hz 바이너리 프로토콜(C1, 37개 시험 벡터) 구현.
  2. **GaitFusion 센서 융합 (`gaitfusion`)**: Error-State EKF + ZUPT + RTS Smoother 위에 **IMU 정강이 자세 기반 바깥쪽 ±60° 가시각 판별** 도입. 가시각 밖 앵커의 거리는 실제 거리의 **상한(upper-bound inequality constraint)**으로만 반영하고, 가시 앵커에만 비대칭 게이팅(+1.5σ / −3.0σ) 적용. 정강이 각속도로 stride/stance phase 추출.
  3. **무손실 수집 서버 & 검증형 임상 RAG 리포트 (`uwb-health-server`)**: 1초 단위 C1 원본 무손실 적재(PostgreSQL + Archive 분리 + 재분석 파이프라인) 및 **보행 연구 논문 52편** 기반 RAG 리포트 생성. 측정 수치는 서버가 직접 주입하고, 인용 출처·수치·증감 방향 모순을 서버가 자동 검증.
  - *Full-stack system spanning custom ESP32-S3/DW3000/MPU6050 ankle hardware (100 Hz), shin-orientation ±60° upper-bound NLOS sensor fusion (ES-EKF + ZUPT + RTS), lossless Docker/Postgres ingestion server, and a 52-paper grounded RAG report generator with server-side hallucination verification.*
- **정량 검증 결과 | Verified Benchmarks**:
  - **하드웨어 실측**: 샘플링 **99.5 Hz**, 정지 거리 표준편차 **1.93 cm**, 147초 보행 **14,636회 중 누락 0회**; 실측 몸 반대편 NLOS 오차 0.27–1.00 m.
  - **실제 4.04 m 통로 왕복 보행 (실제 56.1 m)**: GaitFusion 보폭 합 **56.0 m (오차 0.1 m)** vs 비대칭 게이팅 단독 68.8 m; 발목 높이 **−0.47~0.51 m** 안정 유지 vs 비대칭 게이팅 −7.36~1.05 m (3D 최대 2.0 m 공중 발산).
  - **공개 모션캡처 벤치마크** *(Van Criekinge et al., Sci. Data 2023; 183명: 튜닝 72명 / 평가 111명, 성인·뇌졸중, 실측 NLOS/IMU 오차 주입, 전체 76–77% NLOS)*:
    - 위치 오차 (성인 / 뇌졸중): **5.2 / 8.8 cm** (GaitFusion) vs 24.6 / 28.4 cm (비대칭 게이팅) vs 15.6 / 21.1 cm (IMU 단독) vs 52.2 / 54.5 cm (UWB 단독)
    - 보폭 오차: **1.3 / 1.3 cm** · 입각기(Stance Phase) 오차: **0.03 / 0.06 s** (vs 0.36 / 0.32 s)
    - **2× 노이즈 스트레스 조건**: 위치 오차 **11.0–12.9 cm** vs 비대칭 게이팅 25.6–35.3 cm.
  - **RAG 임상 리포트 검증**: 질환 범주 문헌 일치 **20/24명**, 주입 수치·인용 오류 검출 **107/108건 (99%)**, 방향 모순 검출 15/27건 (56%), 27편 전체 **오검출 0편**, 인용 근거 일치율 **86% (258/300)**, Top-5 검색 정확도 **85%**.
- **기술 스택 | Tech Stack**: C++ (ESP32-S3 / Arduino / ESP-NOW), Python 3.14, NumPy/SciPy, Starlette/Uvicorn, PostgreSQL, Docker Compose, Caddy, Fritzing, Blender, Anthropic/OpenRouter Embeddings.

---

## 2. 해커톤 · 대학 연계 발표 예정 · 대회 연구 | Hackathons, Upcoming Talks & Competition Research

| 프로젝트 / 행사 (Project / Event) | 시기 (Date) | 역할 & 상태 (Role & Status) | 핵심 내용 및 기술 (Summary & Tech) |
| :--- | :---: | :--- | :--- |
| **CNU 연계 프로젝트 1 — 피부 유형 분석 (`cnu_cosmetics`)**<br>*Photo + Adaptive IRT Baumann Skin-Type Analyzer* | 2026.10–2027 | AI 아키텍처 리드<br>**🎤 2027년 발표자 선정 (발표 예정)** *(13 commits)* | 컬러 카드 색보정(ITA·멜라닌 지수·Tsumura ICA) + 얼굴 파싱(BiSeNet) + 주름/여드름/외견나이 판독(FFHQ-Wrinkle, ACNE04/AcneSCU, MiVOLO)과 **IRT 등급반응모형 기반 적응형 질문 엔진** 결합. 시뮬레이션 기준 사진 단독 35.8% → 사진+적응형 **22.9문항으로 64문항 설문과 90% 일치**(0.98 확신도 시 28문항 96.6%). *(Python, FastAPI, Web)* |
| **CNU 연계 프로젝트 2 — MMCultureQA (`CNU_mmqa`)**<br>*SemEval 2027 Multimodal Cultural QA Benchmark & Harness* | 2026.12–2027 | 연구·평가 하네스 구축<br>**🎤 2027년 발표자 선정 (발표 예정)** *(Phase 0 완료)* | SemEval 2027 MMCultureQA(Task 1 음성+이미지 `sqa`, Task 2 텍스트+이미지 `qa`) 공식 리더보드 동일 조건 로컬 평가 하네스 구축 완료. Gemma 4 백본 기반 3-Way 청각/추론 격차 분해(1A/1B), `Noisy-Dev` 강건성 테스트, 내부 활성화 렌즈 및 비전 우선 Grounding 연구 추진 중. |
| **랄프톤 3기 — MOA (`ralphton-3`)**<br>*MOA: Attention Hub for Scattered School Deadlines* | 2026.09–10 | 팀장/개발 (팀 가재도둑)<br>해커톤 출품 *(67 commits)* | 카톡·Google Classroom·컴시간 등에 흩어진 과학고 학사·대회 공지를 자동 수집·정리하고 아침 브리핑과 D-day 반복 알림을 제공하는 멀티플랫폼 앱. Android/iOS 네이티브 **잠금화면 위젯**, Google OAuth, FastAPI 서버 및 AWS EC2/SSM 배포까지 구현. *(Flutter/Dart, Kotlin/Swift Widgets, Python, EC2)* |
| **삼성휴먼테크논문대상 준비 (`samsung-humantech/conserving-rl`)**<br>*CASA EXP01 — Lightweight Counterfactual Token-Consequence Oracle* | 2026.09 | 단독 연구<br>Pilot GPU 실험 완료 *(20 commits)* | `MiniCPM5-2B` 대상 외부 추론 trace의 선택적 증류 + 고정 원본 앵커(`dr_grpo` + selective CE + forward KL). **H100 80GB**에서 2-seed 반사실 개입 오라클 파일럿(uniform 표본 1,021건) 수행해 단순 엔트로피 선별의 한계(AUROC 0.509–0.515)를 실증하고 경량 결과 예측 오라클 문제 정식화. |

---

## 3. Instruct.kr 오픈소스 · 스터디 리딩 · 논문 세미나 | Instruct.kr Open-Source & Seminars

> **커뮤니티 역할 | Community Role**  
> **Instruct.kr PyTorch 스터디 리드**, 옵티마이저 스터디 참여, 프런티어 LLM 아키텍처·추론 인프라의 바닥 구현(Pure C)과 주간 인터랙티브 논문 세미나 발표를 주도함.  
> *PyTorch Study Lead & active core builder at Instruct.kr—authoring pure-C frontier model implementations and a custom interactive animation engine for 10 deep-dive LLM paper seminars.*

### 3.1 [`instructkr/nanokimi.c`](https://github.com/instructkr/nanokimi.c) — 순수 C Kimi K3 구현
- **기간 & 기여**: 2026.08 · **18 HyperBlaze commits** (공동 개발, `instructkr`)
- **핵심 구현 | Implementation**: `llm.c` 철학으로 **autograd·BLAS 없이 오직 `libc`/`libm`만 사용해 약 1,500줄 순수 C**로 Kimi K3 아키텍처 전체(404,780 params / 162 tensors)의 순전파·역전파·O(1) 증분 디코더를 직접 구현.
  - 포함 모듈: 채널별 감쇠 게이트 델타 룰 **KDA** (BPTT), Low-rank 잠재공간 **Gated MLA**, SwiGLU+SiTU-GLU **MoE**(sigmoid top-k 라우터 역전파), 학습형 소프트맥스 잔차 **AttnRes**, 인과 깊이별 단기 합성곱, RMSNorm, Gradient Clipping, AdamW.
- **수치 동등성 & 성능 검증 | Numerical Parity & Speedup**:
  - PyTorch autograd 대비 162개 전 텐서 수치 검증: `logits maxdiff 9.537e-07`, `loss diff 2.384e-07`, 중앙 유한차분(central finite-difference) 및 10-step AdamW 궤적·체크포인트 `memcmp` 완전 일치·데이터 병렬(world 2/4) 그래디언트 동등성 통과.
  - O(1) 증분 디코더 **26.0× 속도 향상** (T=56 기준 `0.098 ms/tok` vs `2.56 ms/tok`), MLA 잠재 캐시 메모리 **4.0× 절감** (T=128 기준 16.0 KB vs 64.0 KB).
  - *~1,500 LOC pure-C Kimi K3 (KDA BPTT, Gated MLA, MoE, AttnRes) with zero autograd/BLAS—verified tensor-by-tensor against PyTorch (`logits maxdiff 9.5e-7`) with a 26.0× faster O(1) decoder and 4.0× smaller MLA latent cache.*

### 3.2 [`instructkr/ml-presentation-anim`](https://github.com/instructkr/ml-presentation-anim) — 인터랙티브 논문 애니메이션 발표 엔진 & 주간 세미나 (10회)
- **기간 & 기여**: 2026.08–11 · **34 commits (100% HyperBlaze)** (`instructkr`)
- **발표 엔진 구축 | Custom Interactive Engine**: 3Blue1Brown 칠판 스타일의 **Remotion + React Flow + Vite 기반 인터랙티브 논문 탐험·발표 시스템** 직접 설계·구현. 전체 아키텍처 다이어그램을 홈 화면으로 두고, 각 모듈 클릭 시 수식·데이터 흐름·GPU 랭크별 스케줄링이 단계별 애니메이션으로 재생되며 발표자 노트·단축키 내비게이션·MP4 렌더링을 단일 매니페스트로 통합.
  - *Engineered a 3Blue1Brown-inspired blackboard explorable presentation engine (Remotion + React Flow + TypeScript) where clicking any module on an architecture map plays step-animated mathematical/systems walkthroughs.*
- **발제 완료 세미나 목록 | Delivered ML/LLM Paper Seminars (10 Talks)**:
  1. **2026.04** · *Native-Sparse Attention (NSA): Natively Trainable & Hardware-Aligned Sparse Attention* (`nsa.pptx`) — 토큰 압축·선택·SWA 3경로, Triton 커널, 64k 9×/6× 속도향상 분석
  2. **2026.06** · *DeepSeek-V4 학습 인프라 — Fine-grained EP & MegaMoE2* (`DeepSeek-V4 Infra.pdf`) — Wave-based EP 스케줄링, Full-overlap 통신비($C/B \le 2d$), 전력·Pull 통신 프리미티브 분석
  3. **2026.08.05** · *Mixture of Experts 해부* (`2026-08-05-moe-demo`) — Attention · Router · Tensor Parallel · Live 3D Tensor Playground
  4. **2026.08.12** · *Kimi K3 아키텍처* (`2026-08-12-kimi-k3`) — KDA(Delta Rule & Chunkwise), Gated MLA, Attention Residuals, LatentMoE, Per-Head Muon
  5. **2026.08.12** · *Kimi K3 심화 — Quantile Balancing · MoonEP · Prefix Cache* (`2026-08-12-kimi-k3-infra`) — 쌍대 최적화 유도, EP 디스패치, KDA Prefix Cache vs SGLang Radix
  6. **2026.09.13** · *DeepSeek-V4.1-Flash KV 캐시 압축* (`2026-09-13-deepseek-v41-flash`) — CED, CSA2 압축·인덱서·층간 재사용, FP4 KV, SWA Bounded Replay
  7. **2026.09.20** · *Engram: 조회로 만드는 조건부 메모리* (`2026-09-20-engram`) — arXiv 2601.07372 해시 조회·게이팅·호스트 메모리 설계 및 Sinkhorn 균형 학습
  8. **2026.09.27** · *MiMo-V2.6 학습: 옵티마이저와 RL 목적함수* (`2026-09-27-mimo-v26`) — AdamW→Muown 전환, GRS/GAR 그룹 채점, 행동 페널티, MOPD2
  9. **2026.10.04** · *MiMo-V2.6: RL을 키우는 법* (`2026-10-04-mimo-v26-rl`) — Partial Rollout, Dynamic Sampling, TransferQueue 등 25K-sequence RL 인프라 심화
  10. **2026.11.01** · *DeepSeek V4.1 Flash · DeepInfer 추론 구조* (`2026-11-01-deepinfer`) — Prefill/Decode 분리, KV 이동 경로, DP/EP 스케줄링 및 전문가 부하 분산

---

## 4. 독립 AI/ML · 커널 · 시스템 연구 | Independent AI/ML & Systems Research

### 4.1 LLM 동질화 및 지식 붕괴 연구 (`homogenization-llm` — ACL 2027 Special Theme Track)
- **기간 & 규모**: 2026.12 · **13 commits** (단독) · `Desktop/coding/research/homogenization-llm`
- **요약 | Summary**: ACL 2027 Special Theme Track(*Homogenization and Knowledge Collapse in LLMs*) 4개 주제를 관통하는 연구 프로그램과 5계층 진단 벤치마크 **`homobench`** 구축.
  - **이론 & 가설**: 40항목 구조 감사(`Post-Sink-Fix Persistence Paradox`), 적대적 비평을 거친 18개 인과 가설(`C01`–`C18`), 3개 핵심 축(`C08` 증류, `C11` 정렬, `C15` 추론 어트랙터 메타다이내믹스)에 걸친 **21개 형식 정리·16개 알고리즘** 도출.
  - **구현 & 실증**: 어휘·임베딩(ABTT Vendi Score)·인식/문화(양방향 NLI `mDeBERTa-v3`, CDP)·탐색(BODHI/Pareto)·내부 표현(RankMe, Bernardi–Courellis PS/CCGP/SD) 5계층 메트릭과 완화 라이브러리 구현(**38/38 pytest 통과**). 7-아키텍처 마이크로 어블레이션, 로컬 `gemma-3-1b-pt`·`Qwen2.5-3B-Instruct`·`Qwen2.5-VL-3B-Instruct` 3-seed 실측 벤치마크 및 7개 논문 그림 생성.
  - *Built `homobench` (5-tier diversity & internal-probe testbed), 18 critic-hardened causal hypotheses, 21 formal theorems, 16 algorithms, and a 3-pillar mitigation library (38/38 tests passing) evaluated on local Gemma-3 / Qwen2.5-3B models.*

### 4.2 옴니모달 추론의 작동 잠재공간 규명 및 정렬 (`omni-gap-plato`)
- **기간 & 규모**: 2026.12 · **6 commits** (단독) · `Desktop/coding/research/omni-gap-plato`
- **요약 | Summary**: 옴니모달 모델이 텍스트 수준의 다단계(multi-hop) 추론을 시각·음성 입력으로 전이하지 못하는 인과 메커니즘을 규명한 대규모 통제 실험(**총 73회 학습 런**: 초기 19런 + 3-seed 원자적 어블레이션 Suite 1/2 54런 + 실제 `Qwen2.5-VL-3B`·`Qwen2.5-Omni-3B` 8-렌즈 MRI).
  - **핵심 발견**: Full-Space Linear CKA는 Zero-Shot 다단계 추론 전이 예측력이 0($r = +0.055, p = 0.829$)인 반면, **상위층 쌍대 그래디언트 코사인(`GradCos`)**이 진정한 질서 매개변수($r = +0.809, p = 4.85 \times 10^{-5}$; Vision 2-hop $r = +0.888$)임을 입증.
  - **원인 분리 및 해법**: Text-First 사전학습 고착, Pre-Norm 잔차 관성(연속 모달리티 7–17× 노름), SplitFFN 좌표 이탈을 인과 분리. Suite 1에서 **Unit-RMS 노름 고정 + Jacobian $V_{\text{op}}$ 풀백 정렬**이 Zero-Shot OOD 다단계 평균 **60.2% → 82.4%**(+22.2 pts)로 최고 성능 달성.
  - *73 controlled tri-modal runs + real Qwen2.5-VL/Omni-3B 8-lens MRI proving that Upper-Layer Gradient Cosine ($r=+0.809$), not Full-Space CKA ($r=+0.055$), governs zero-shot cross-modal multi-hop transfer; isolated norm-lock + $V_{\text{op}}$ pullback raises OOD multi-hop from 60.2% to 82.4%.*

### 4.3 DeepSeek-V4 하이브리드 어텐션 Pallas-TPU 커널 자동 최적화 (`auto-jax-kernel`)
- **기간 & 규모**: 2026.06 · **27 HyperBlaze commits** (forked from Karpathy's `autoresearch`) · [`HyperBlaze456/auto-jax-kernel`](https://github.com/HyperBlaze456/auto-jax-kernel)
- **요약 | Summary**: DeepSeek-V4의 하이브리드 어텐션(CSA / HCA / SWA)을 위한 JAX/Pallas-TPU 커널 자동 최적화 하네스. Eager-JAX 오라클 대비 정확성·지연시간·MFU를 자동 검증하며, Megacore 병렬 gather-attention, blocked MXU union-chunk 게이팅, phi-softmax, nope/rope 분할 contraction 등을 직접 구현.
  - *Autoresearch-style Pallas-TPU kernel optimization harness for DeepSeek-V4 hybrid attention (CSA/HCA/SWA), implementing megacore-parallel gather-attention, blocked kernels, and phi-softmax verified against an eager-JAX oracle.*

### 4.4 기타 독립 연구 코드베이스 | Other Independent Research Codebases
- **`kimi-gated-delta-attn`** *(2026.03 · **26 commits**, 단독)* · [`HyperBlaze456/kimi-gated-delta-attn`](https://github.com/HyperBlaze456/kimi-gated-delta-attn): Kimi Gated Delta Attention(KDA) 및 chunkwise 상태 전이를 Flax NNX / JAX로 바닥부터 구현·추적 검증.
- **`sparse_rsi` (`research/fair` — 교내 창의디자인활동 정보B)** *(2026.08–11 · **50 commits**, 팀장 황인하·권관우·최원서)*: 희소 Gold 시연(5–20개)에서 특권 정보 누출 없이 Proposer–Solver–Evaluator 3역할이 공진화하는 재귀적 자기개선(RSI) 프레임워크 설계. Track 1(가설 기반 대조 커리큘럼·RL) + Track 2($\pi_0$/스냅샷 앵커·Replay·비회귀 제약) + CPU 추론/누출 가드 코드 구현.
- **`creative-writing-rl-policy-report` (`cwrl`)** *(2026.07 · **19 commits**, 단독)* · [`HyperBlaze456/creative-writing-rl-policy-report`](https://github.com/HyperBlaze456/creative-writing-rl-policy-report): Gemma 4 31B 대상 **Self-Contrastive Direction Extraction** 창작 사후학습 프레임워크 및 CPU 측정 하네스.
- **`model_dim_research`** *(2026.08 · **10 commits**, 단독)* · [`HyperBlaze456/model_dim_research`](https://github.com/HyperBlaze456/model_dim_research): 잠재 차원 해리(Latent-dim dissociation) 실험 하네스.

---

## 5. 에이전트 하네스 · 개인 프로덕트 · 네이티브 엔지니어링 | Agent Harnesses & Personal Engineering

### 5.1 AI 조련기 — `ssenrah-trivium` (통합 에이전트 하네스 & 의도 정렬 플랫폼)
- **기간 & 규모**: 2026.03–12 · **349+ commits** (`trivium` 300 + `ssenrah` 32 + `ssenrah-trivium` 17 + `hb_harness_claude` 6 + `orca` 개인 커스텀 21 commits) · [`HyperBlaze456/ssenrah`](https://github.com/HyperBlaze456/ssenrah)
- **규모 지표**: **86K+ LOC** (Harness 37K · Tauri v2 macOS App 26K · Telemetry Tracker 11K · Trivium 11K), **1,840+ 자동 테스트** (Harness 928 · Trivium 476 · Tracker 302 · App 128), 코어 런타임(`@ssenrah/runtime`) **외부 의존성 0개** 순수 Node 22+ TypeScript.
- **핵심 설계 | Core Architecture**:
  - **실제 장기 실행 부검 기반 설계**: 에이전트 의도 이탈 4대 결함(역할 결합·추천 편향·암묵적 보류·출처 오염)을 물리적 저장소 분리(`user_adopted` / `agent_proposed` / `unaskedJudgments`)와 Fail-Closed 승인 경계(`Trivium`)로 차단.
  - **Clarity Gate → Adaptable Commit-Sized Task Graph**: 1-Shot 명확도 판별 후 격리된 Git Worktree에서 `code`(LLM 0회) / `shot`(1회) / `loop` 3-Mode 병렬 실행, 리뷰 가능한 커밋 스택 생성.
  - **Vertical DI Runtime & 0-토큰 검증**: Graph → Loop → RoleHarness 단조 권한 축소, `git cat-file` 바이트 직접 대조로 사보타주·병리(`PATHOLOGY_STOP`) 즉시 정지.
  - **Model-Aware L5 인과 자가개선**: 듀얼 런타임 스냅샷(프로젝트 + Claude/Agy/Codex 전역 CLI) 시맨틱 Diff, 모델별 0-토큰 Ochiai 실패 귀인, 4-Arm 반사실 리플레이, 파레토 아카이브 & Decay Check(사람 승인 필수).
  - *Full-scale 86K-LOC agent harness ecosystem unifying Agy, Claude Code, and Codex with a native Tauri v2 macOS dashboard—enforcing physical intent isolation, parallel worktree commit graphs, 0-token byte-level verification, and model-aware causal L5 self-improvement.*

### 5.2 풀스택 제품 · 네이티브 앱 · 인터랙티브 시뮬레이션 & 유틸리티

| 프로젝트 (Project) | 시기 (Date) | 규모 / 링크 | 핵심 기능 및 기술 스택 (Description & Tech Stack) |
| :--- | :---: | :--- | :--- |
| **Death Academy**<br>*AI 내신 약점 추적·서술형 채점 EdTech* | 2026.05–06 | **158 commits**<br>([backend](https://github.com/HyperBlaze456/death-academy-backend) · [frontend](https://github.com/HyperBlaze456/death-academy-frontend) · [plan](https://github.com/HyperBlaze456/death-academy-plan)) | 학생 업로드 PDF 기반 개념 그래프·FSRS 복습·4종 문제(객관식/단답/주관/서술 루브릭 채점)·오답노트 자동화·멀티턴 튜터 채팅. FastAPI, arq, Postgres+pgvector, Redis, Next.js, Caddy TLS, Sentry, CI/CD, 오프호스트 DB 백업까지 프로덕션 수준 구축. |
| **MathNote**<br>*저전력 iPadOS Apple Pencil 벡터 노트* | 2026.12 | **40 commits**<br>([HyperBlaze456/math-note](https://github.com/HyperBlaze456/math-note)) | 상시 120 Hz 렌더 루프 없이 필기 시에만 렌더링하는 자체 벡터 잉크 엔진(만년필·붓펜·크레용·수채화·필압/기울기/예측 터치, 탭·중첩 폴더). Swift / iPadOS 네이티브. |
| **Nitro Regional (중·고등 AI 빌더 커뮤니티)**<br>*`hs-community-hackathon`* | 2026.11–12 | **16 commits** + submodule | 중·고등학생 AI 빌더 포럼·브랜치 맵 워크벤치·Probe Lab. Next.js App Router, Neon Postgres + Drizzle ORM, Better Auth(GitHub/Discord OAuth), Upstash Redis 캐시, GitHub Repo/Issue 실시간 연동. |
| **My-VTuber**<br>*깊이 기반 아모달 레이어 분해 & Live2D 파이프라인* | 2026.12 | **27 commits**<br>Python · Rust · iOS | 단일 일러스트에서 단안 깊이·크로마키 단색 마스킹·가림 그래프(Occlusion Graph)·Visible-Pixel Lock 아모달 인페인팅으로 Live2D Cubism 호환 중첩 `.psd` 및 플러그인 물리 리깅 스펙 자동 생성 + iPhone/iPad USB-C 실시간 페이셜 트래킹 런타임. |
| **Hyper-Insight-OS**<br>*결정론적 BFS 탐색 & 그래프 메모리 OS* | 2026.04 | **19 commits**<br>([HyperBlaze456/hyper-insight-os](https://github.com/HyperBlaze456/hyper-insight-os)) | MindSearch식 분기 탐색과 MiroFish식 엔티티/관계 그래프 메모리를 결합한 로컬 오프라인 인사이트 엔진 + Tauri 데스크톱 프론트엔드. |
| **RIFT VAULT (`roblox-money`)**<br>*Roblox 3D 게임 + 인게임 자동 테스트 하네스* | 2026.12 | **311 commits**<br>Luau · Rojo · StudioMCP | Rojo·Selene·StyLua·StudioMCP 기반 Roblox 3D 던전·채광·크래프팅 게임 및 Live Play Solo 자동 테스트 브릿지(`GameTest`) 구축. |
| **MNA 회로 시뮬레이터 & Buck RL (`circuit-rl`)** | 2026.06 | **7 commits**<br>([HyperBlaze456/circuit-rl](https://github.com/HyperBlaze456/circuit-rl)) | 그래프 기반 Modified Nodal Analysis(MNA) 직류 회로 해석기(NumPy + 웹 프론트엔드) 및 Buck-Converter 전압 제어용 Gymnasium 강화학습 환경. *(1학기 정보 포스터 연동)* |
| **생물다양성 3D 상호작용 시뮬레이터**<br>*`bio-diversity-interaction`* | 2026.05 | **26 commits**<br>React Three Fiber · Rapier | React Three Fiber + Three.js + Rapier 3D 물리 엔진 + Zustand로 구현한 생태계 수용력·먹이사슬·강제이주 턴제 3D 인터랙티브 시뮬레이션 게임. |
| **SystemEQ & kocr (실용 시스템 유틸리티)**<br>*`Desktop/qol_util/`* | 2026.09–12 | Swift · Python | • **SystemEQ**: 드라이버 설치 없이 macOS 14.2+ 시스템 오디오 캡처로 동작하는 메뉴바 파라메트릭 EQ (AutoEQ 가져오기, 출력 장치별 자동 프로필 전환).<br>• **kocr**: Apple Vision / PaddleOCR + `PP-DocLayout` + `PP-FormulaNet` 결합 한국어·LaTeX 수식 OCR CLI 및 텔레그램 봇 (M4 기준 0.30–2.33초). |
| **게임 개발 실험 (`wh40_fangame`, `tabletop`)** | 2026.10 | Godot 4.7 · Three/Vite | Godot 4.7 3D 높이장(heightfield) 기반 공장 자동화 게임 및 브라우저 기반 3D 테이블톱 시뮬레이터. |

---

## 6. 발표 · 포스터 · 교과 심화 탐구 | Presentations, Posters & Academic Inquiries

### 6.1 대회 · 연구 공식 발표 및 예정 발표 | Official & Upcoming Presentations

| 날짜 (Date) | 발표 제목 (Title) | 행사 / 무대 (Venue) | 산출물 / 상태 (Artifacts / Status) |
| :---: | :--- | :--- | :--- |
| **2027 (예정)** | **CNU 연계 연구 프로젝트 발표** (`cnu_cosmetics` · `CNU_mmqa` / SemEval 2027) | **CNU 공식 발표 (발표자 선정)** | **2027년 발표 예정 (Scheduled Presenter)** |
| **2026.12** | **AI 조련기 — `ssenrah-trivium`** *(7분 20초 임팩트 피치)* | 에이전트 하네스 아키텍처 발표 | 11슬라이드 Swiss Editorial 인터랙티브 웹 덱(`presentation/index.html`) |
| **2026.11–12** | **UWB·IMU 융합 기반 일상 보행 측정 및 분석 시스템 개발** | 2026 전국 R&E 중간발표(7월) & 최종 A0 포스터 발표(12월) | 최종 A0 포스터 PDF/HWPX, 5분 발표 대본, 중간발표 PPTX, 최종 연구보고서 |
| **2026.11** | **TOPA(톺아) — 근거를 보여주고 개인정보를 가려주는 AI 콘텐츠 위험 판독기** | 2026 AI 동행 데모데이 전국 본선 (청주 오스코, **장관상**) | A0 메인 포스터, 기존 LLM 대비 비교 보조포스터, 실시간 OTel 관제 부스 시연 |
| **2026.11** | **희소 Gold 환경에서 학습을 확장하는 언어모델의 재귀적 자기개선(RSI)** | 2026 창의디자인활동(정보B) 연구계획 발표 | 발표 슬라이드 PDF(11p), RSI 문헌 비교 정리(`RSI-연구정리.md`), 연구계획서 |
| **2026.09–10** | **MOA — 앱 전환 대신 집중을: 과학고 공지·일정 통합 허브** | 랄프톤 3기 해커톤 발표 (팀 가재도둑) | 발표 PDF(7p), 실기기/잠금화면 위젯 라이브 데모 |
| **2026.08** | **모두바다 — 부산 바다 여행의 안전과 접근성을 한 화면에** | 사제동행 2026 프롬프트 엔지니어링 본선 피치 (**최우수상**) | 피치 대본(`PRESENTATION.md`), 에뮬레이터 라이브 시연, 핵심 프롬프트 로그 6선 |

*(외부 ML/LLM 논문 세미나 10회 발제 목록은 [§3.2 Instruct.kr 세미나](#32-instructkrml-presentation-anim--인터랙티브-논문-애니메이션-발표-엔진--주간-세미나-10회) 참조)*

### 6.2 교과 심화 탐구 발표 · 포스터 · 보고서 | School Subject Inquiries & Posters

| 교과 (Subject) | 시기 (Date) | 주제 및 핵심 성과 (Topic & Key Results) | 형식 (Format) |
| :--- | :---: | :--- | :--- |
| **수학 (단독)**<br>*Mathematics* | 2026.09–11 | **분모 없는 어휘 병렬 샘플링 (Denominator-Free Vocabulary-Parallel Sampling)**<br>128,256 어휘 분산 디코딩에서 Gumbel-Max 섭동과 int64 패킹으로 집단 통신 **4회(20 B/rank) → 1회(8 B/rank)**, Top-k=50 시 **102회 → 1회**로 축소함을 보조정리 2개·정리 3개로 증명하고 **JAX 8 가상장치**로 실증(오차비 0.90–1.04, fp32 정밀도 필수성 규명). | A0 포스터 PDF, 인터랙티브 해설 HTML, 연구노트 DOCX, JAX 코드 (`research/수주탐`) |
| **수학 (팀)**<br>*Calculus* | 2026.11 | **키보드 적분 — Logitech K380 부피 정적분 모델링** *(김제원·성연우·황인하)*<br>Blender STL 단면을 0.1 mm 간격으로 계측해 가운데 사다리꼴 판 + 둥근 양 끝 사분원 적분 + 키캡 79개 원기둥 적분으로 **382.6 cm³** 도출 — 3D CAD 모델(379.5 cm³) 대비 **오차 0.79%**. | 발표 PDF(15p), 보고서 PDF |
| **정보 1학기 (팀)**<br>*CS — Sem 1* | 2026.06 | **MNA를 활용한 회로 자동 해석 시뮬레이터** *(이동하·조민서·황인하)*<br>회로를 희소 인접리스트 그래프로 표현하고 Modified Nodal Analysis 스탬핑 및 `numpy.linalg.solve`로 노드 전압·가지 전류를 동시 해석(휘트스톤 브릿지 검증 + `circuit-rl` 확장). | A0 포스터 PDF, Python/웹 구현 |
| **정보 2학기 (팀)**<br>*CS — Sem 2* | 2026.12 | **Redis 2 Py — 자료구조별 시간복잡도 실증** *(황인하·권관우·김제원)*<br>해시 테이블·이중 연결 리스트·LRU 캐시·스킵 리스트를 직접 구현해 10만 건 벤치마크 수행 — LRU 축출 2,090 µs → **0.70 µs(약 3,000배 향상)**, 자동 검사 27/27 통과. | 포스터 PDF |
| **물리학 (단독)**<br>*Physics* | 2026.05 | **열역학과 LLM (Thermodynamics & LLMs)**<br>카르노·클라우지우스·볼츠만·깁스 엔트로피에서 섀넌 정보 엔트로피, KL 다이버전스 비음성 증명($\ln x \le x-1$), 언어모델 Cross-Entropy 손실 함수까지의 수학적 계보 발표. | 발표 슬라이드 PDF |
| **생명과학 1학기 (팀)**<br>*Biology — Sem 1* | 2026.06 | **AlphaFold3 기반 단백질 구조 예측 및 Temporal World Model 제안** *(성연우·장민재·황인하)*<br>AlphaFold3의 원자 단위 확산 백본이 최종 3D 구조는 정밀하나 물리적 도달 궤적이 부재한 한계를 짚고, 통합 입력부를 보존한 채 Temporal Generator를 결합하는 World Model 구조 제안. | 발표 PDF & PPTX |
| **생명과학 2학기 (팀)**<br>*Biology — Sem 2* | 2026.11 | **3세대 유전자 가위 CRISPR-Cas9을 이용한 겸상적혈구병 치료(카스게비)** *(염석운·황인하)*<br>BCL11A 적혈구 특이적 인핸서 편집 → γ-글로빈 억제 완화 → HbF 증가 메커니즘과 체외 조혈모세포 편집 절차, 오프타깃·염기교정·LNP 체내 전달 최신 동향 발표. | 발표 PDF(14p), 발표 대본 HWPX |
| **화학 (단독)**<br>*Chemistry* | 2026.05 & 07 | **반도체의 화학 — 웨이퍼 제조부터 산화·세정·식각 공정까지**<br>고순도 실리콘 웨이퍼, 유기물 라디칼 산화, 금속 이온 세정, 불산(HF)의 SiO₂ 선택적 식각(Si 대비 약 1,000배), 800 °C 열산화 공정의 화학 반응 메커니즘 발표. | Keynote (`.key`), 발표 대본 (`.pages`) |
| **국어 · 통계 · 인문**<br>*Humanities & Literacy* | 2026.05–11 | • **『벌거벗은 통계학』 독서보고서·포스터** (2반 1조): 지방선거 출구조사 3.16σ 이탈 현상을 중심극한정리·자기선택 편향으로 분석.<br>• **국어 도서 추천 발표 「연결하는 소설 — 고요한 시대」** (단독): 마인드넷과 언어 매체의 해석 가능성, AI 시대의 미디어 리터러시 고찰.<br>• **비평 칼럼 「입시교육의 유구한 역사」** (단독). | PDF, Pages |

### 6.3 학술 교류 · 연구 제안서 · 리더십 | Academic Exchange, Proposals & Leadership

- **노벨 생리의학상 수상자 Craig Mello 비공개 원탁토론 참가** *(2026.09.18)* — RNAi 발견자 크레이그 멜로 교수와의 비공개 질의응답 및 소감문 작성.
- **2026 국외현장체험학습 진로탐구** *(2026.05 & 10)* — LLM 설계·학습 연구자를 목표로 MIT Media Lab/CSAIL(Recursive LMs), Harvard Kempner Institute(양자화·해석가능성), Princeton PLI(Mamba 3·GPU 클러스터) 사전 연구 및 전문가 질문지 작성.
- **네이버 데이터 분석 및 기초 ML 부트캠프 수료** & **KEDI AI 심화연구반 지원 / ML 장기 연구 제안서** (*Adaptive Exploration GRPO*, *AI 모델 붕괴 조기 경보 지표 2개년*, *VAE+XGBoost 하이브리드 FDS*).
- **교내 자치 활동** — 2027학년도 부산일과학고 전교부회장 입후보(2026.12).

---

## 7. 기술 스택 요약 | Technical Stack Summary

- **AI / ML & Research**: PyTorch, JAX, Flax NNX, Pallas-TPU, ONNX Runtime, Hugging Face Transformers, vLLM, Gymnasium, OpenRouter/Anthropic APIs, Kiwi, PaddleOCR/PP-FormulaNet, `mDeBERTa-v3`, `ezc3d`, NumPy/SciPy
- **Systems & Low-Level**: C (Pure C ML forward/backward), C++ (ESP32-S3 / Arduino / DW3000 UWB / MPU6050 IMU / ESP-NOW), Rust (Tauri v2 / VTuber runtime), Swift (iPadOS Pencil Vector Ink / macOS CoreAudio SystemEQ), Luau (Roblox Studio + StudioMCP)
- **Backend & Infrastructure**: Python (FastAPI, Starlette, `uv`, `pytest`, `arq`), Node.js / TypeScript (0-dep runtime), PostgreSQL (`pgvector`, Drizzle ORM, Neon), SQLite, Redis (Upstash), Docker Compose, Caddy TLS, AWS Lightsail / EC2, OpenTelemetry, GitHub Actions CI, Sentry
- **Frontend & Mobile**: Kotlin (Jetpack Compose, Material3, Hilt, Room, Naver Map SDK), Flutter / Dart (Native Android/iOS Lock-Screen Widgets), Next.js (App Router), React, Three.js / React Three Fiber / Rapier, Remotion + React Flow, Chrome Extension (MV3), Godot 4.7

---

## 8. 웹 포트폴리오 반영 전 체크리스트 | Pre-Publish Checklist

> `hyperblaze456.github.io` 공개 사이트에 반영하기 전에 아래 항목만 결정하면 바로 웹사이트 구축으로 넘어갈 수 있습니다.  
> *Finalize these items before building the live `hyperblaze456.github.io` site.*

1. **결과 업데이트 예정**:
   - [ ] **2026 전국 R&E (UWB·IMU GaitFusion)**: 최종 결과 발표 시 수상 내역 업데이트 *(현재: 전국 본선 진출 · 결과 대기중)*
   - [ ] **2027 CNU 발표**: 공식 행사명/발표 일자 확정 시 기입
2. **투고 예정 연구 공개 수준**:
   - [ ] 진행 중인 학회/대회 투고 예정 연구(`homogenization-llm`, `omni-gap-plato`, `conserving-rl`, `CNU_mmqa`)는 공개 웹사이트에 **요약(Teaser)만 노출**할지, 전체 수치를 공개할지 결정
3. **시각 자료 연결**:
   - [ ] `TOPA` A0 포스터, `R&E GaitFusion` A0 포스터 & 3D 궤적 그래프, `수학주제탐구` A0 포스터, `모두바다` 앱 스크린샷, `ssenrah-trivium` 웹 프레젠테이션, `ml-presentation-anim` 데모를 `hyperblaze456.github.io/assets/`로 배치해 임베드 가능
