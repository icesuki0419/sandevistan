
# SANDEVISTAN

A web project that recreates the Sandevistan visual effects from Cyberpunk : Edgerunners.

## 프로젝트 소개

- 엣지러너의 산데비스탄 시각 효과 구현
- 웹캠을 활용한 실시간 영상 처리
- 사람의 움직임에 따른 잔상 및 시간 왜곡 효과
- 웹 브라우저 기반의 산데비스탄 체험

## 개발 목적

- 애니메이션 속 시각 효과를 현실에서 구현
- 실시간 영상 처리 기술 학습
- 인공지능을 활용한 사람 인식 및 움직임 분석
- 웹 기반 그래픽 기술 학습 및 활용

## 주요 기능

- 실시간 웹캠 영상 출력
- 사람과 배경 분리
- 사람의 움직임 인식
- 여러 겹의 인체 잔상 생성
- 초록색, 청록색, 노란색 잔상 효과
- 시간 왜곡 및 화면 왜곡 효과
- 산데비스탄 발동 및 해제 애니메이션
- 발동 효과음
- 발동 지속 시간 및 쿨타임 설정
- 전체 화면 모드

## 기술 스택

| 기술 | 사용 목적 |
|---|---|
| HTML | 웹페이지 구조 |
| CSS | 화면 디자인 및 애니메이션 |
| JavaScript | 전체 기능 구현 |
| Canvas API | 실시간 영상 처리 및 잔상 생성 |
| MediaPipe | 사람 인식 및 배경 분리 |
| WebGL | 그래픽 효과 및 성능 개선 |
| Web Audio API | 효과음 구현 |
| GitHub Pages | 웹사이트 배포 |

## 조작 방법 (예정)

| Key | Function |
|---|---|
| Space | 산데비스탄 발동 |
| F | 전체 화면 전환 |
| M | 효과음 ON/OFF |
| ESC | 전체 화면 종료 |

## 프로젝트 구조 (예정)

```text
sandevistan/
├── index.html
├── README.md
├── sandevistan.png
├── css/
│   └── style.css
├── js/
│   ├── main.js
│   ├── camera.js
│   ├── segmentation.js
│   ├── effects.js
│   └── audio.js
└── assets/
    ├── images/
    └── sounds/
```

## 개발 환경

- Device : MacBook Air
- Architecture : Apple Silicon (ARM64)
- Memory : 16GB
- OS : macOS
- IDE : Visual Studio Code
- Version Control : Git & GitHub

## 개발 로드맵

### Phase 01. 기본 환경 구성

- [x] 프로젝트 구조 설계
- [x] 웹캠 연결
- [x] 실시간 영상 출력
- [x] 기본 UI 구성

### Phase 02. 핵심 기능 구현

- [x] 사람과 배경 분리
- [x] 움직임 감지
- [x] 다중 잔상 효과
- [x] 시간 왜곡 효과
- [x] 색상 및 화면 왜곡 효과

### Phase 03. 추가 기능 구현

- [x] 산데비스탄 발동 애니메이션
- [x] 산데비스탄 해제 애니메이션
- [ ] 효과음 추가
- [x] 발동 시간 및 쿨타임
- [ ] 사이버펑크 스타일 UI
- [ ] 전체 화면 모드

### Phase 04. 최적화 및 배포

- [ ] 영상 처리 속도 개선
- [ ] 잔상 효과 자연스럽게 개선
- [ ] 오류 수정
- [ ] 브라우저 호환성 테스트
- [ ] GitHub Pages 배포

## 최종 목표

- 애니메이션과 유사한 산데비스탄 잔상 구현
- 배경이 아닌 움직이는 사람에게만 잔상 적용
- 자연스러운 실시간 움직임 표현
- 부드러운 화면 처리 및 안정적인 실행
- 별도의 프로그램 설치 없이 웹에서 체험

## 개발 상태

🚧 Under Development

<img width="596" height="335" alt="image" src="https://github.com/user-attachments/assets/d3db7681-c77b-4f90-9761-922ca160387f" />




## 참고

- Cyberpunk : Edgerunners에서 영감을 받은 프로젝트
- 비상업적 개인 개발 프로젝트
- 실제 시간 조작이 아닌 영상 처리 기반 시각 효과
- 원작 및 제작사와 관련 없는 비공식 팬 프로젝트
