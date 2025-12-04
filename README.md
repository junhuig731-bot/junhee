# Talk Buddy — Everyday English Speaking Coach

Talk Buddy는 일상생활에서 자연스럽게 영어 스피킹 실력을 향상시키기 위한 웹 앱 콘셉트를 소개하는 랜딩 페이지입니다. HTML, CSS, JavaScript만으로 제작되었으며 Wake-up Talk과 Smartwatch Talk 루틴을 강조합니다.

## 주요 섹션

- **Hero**: Wake-up Talk 및 Smartwatch Talk 소개, 핵심 메시지, CTA
- **Features**: 핵심 기능 4가지 (Wake-up Talk, Smartwatch Talk, AI 피드백, 데일리 미션)
- **Routine Highlight**: 두 루틴을 자세히 설명하는 카드 뷰
- **Practice**: 음성 입력 지원 대화 패널 및 상황별 연습 리스트
- **Progress**: 학습 리포트, 표현 보관함, 루틴 리마인더
- **CTA**: 이메일 등록 폼과 무료 체험 안내

## 실행 방법

1. 프로젝트 폴더로 이동
2. `index.html` 파일을 브라우저에서 열기 (무료 체험 CTA 제출 후 `trial.html`로 이동)

## 폴더 구조

```
talk-buddy/
├── index.html   # 메인 페이지
├── trial.html   # 무료 체험 활성화 후 랜딩 페이지
├── style.css    # 스타일 시트
├── script.js    # 인터랙션 및 데모 대화 로직
└── README.md    # 프로젝트 안내
```

## JavaScript 데모 & 음성 기능

`script.js`는 샘플 대화와 음성 인터랙션, 무료 체험 흐름을 제공합니다.

- 사용자가 메시지를 입력하거나 음성으로 대화하면 채팅 창에 추가됩니다.
- 0.6초 후 AI 코치의 예시 응답이 표시되고 TTS로 재생됩니다.
- webkitSpeechRecognition을 사용하며 지원되지 않는 환경에서는 안내 메시지를 보여줍니다.
- Enter 키 또는 마이크 버튼으로 메시지를 전송할 수 있습니다.
- CTA에서 이메일을 제출하면 즉시 무료 체험을 활성화하고 `trial.html` 페이지로 이동합니다.

## 커스터마이징 아이디어

- Wake-up Talk에 실제 알람 연동, Smartwatch Talk에 워치OS/웨어OS 동기화 추가
- 실제 AI API를 연결하여 실시간 피드백 기능 구현
- 사용자 맞춤 미션 데이터 연동 및 루틴 분석 대시보드
- 로컬 스토리지에 학습 기록 저장 또는 백엔드 연동
- PWA(Progressive Web App)로 확장하여 모바일 경험 향상

## 라이선스

이 프로젝트는 데모 목적으로 제작되었습니다. 자유롭게 수정 및 확장하여 활용하세요.
