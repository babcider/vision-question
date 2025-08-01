# 비전질문카드 (Vision Question Card)

나에게 맞는 비전과 소명을 발견하는 질문 여행 웹 애플리케이션

## 📌 프로젝트 소개

비전질문카드는 연령대별로 맞춤화된 질문을 통해 개인의 비전과 소명을 탐색할 수 있도록 돕는 웹 애플리케이션입니다. 각 연령대별로 6개 카테고리, 카테고리당 20개의 질문으로 구성되어 있으며, 사용자는 카드를 스와이프하며 자신의 내면을 탐구할 수 있습니다.

## 🎯 주요 기능

- **연령대별 맞춤 질문**: 청소년, 대학생, 청년, 중년층, 시니어 5개 연령대
- **6개 카테고리**: 자기 발견, 소명 탐구, 관계 형성, 은사 탐색, 미래 계획, 영적 완성
- **무작위 질문 선택**: 각 카테고리에서 20개 중 5개 질문을 무작위로 선택
- **카드 스와이프 기능**: 터치/마우스로 카드를 넘기며 질문 탐색
- **반응형 디자인**: 모바일과 데스크톱 모두 지원

## 🛠 기술 스택

- **Frontend**: HTML5, CSS3, JavaScript (Vanilla)
- **Data**: JSON
- **Font**: GongGothicMedium, Danjo-bold-Regular (웹폰트)
- **Hosting**: GitHub Pages

## 📁 프로젝트 구조

```
vision-question/
├── index.html          # 메인 페이지
├── css/               
│   ├── style.css       # 메인 스타일시트
│   └── shadcn-theme.css # UI 테마
├── js/                
│   ├── main.js         # 메인 페이지 스크립트
│   └── card-interaction.js # 카드 인터랙션
├── data/              # 질문 데이터 (JSON)
│   ├── teen.json      # 청소년
│   ├── college.json   # 대학생
│   ├── youngadult.json # 청년
│   ├── middleage.json # 중년층
│   └── senior.json    # 시니어
└── pages/             # 각 연령대별 페이지
    ├── teen.html
    ├── college.html
    ├── youngadult.html
    ├── middleage.html
    └── senior.html
```

## 🚀 설치 및 실행

### 로컬 실행
```bash
# 저장소 클론
git clone https://github.com/babcider/vision-question.git

# 디렉토리 이동
cd vision-question

# 로컬 서버 실행 (Python 3)
python -m http.server 8000

# 또는 (Python 2)
python -m SimpleHTTPServer 8000

# 브라우저에서 접속
http://localhost:8000
```

### GitHub Pages 배포
1. GitHub 저장소 Settings 접속
2. Pages 메뉴 선택
3. Source를 `Deploy from a branch`로 설정
4. Branch를 `main`, 폴더를 `/ (root)`로 설정
5. Save 클릭

## 📱 사용 방법

1. 메인 페이지에서 자신의 연령대 선택
2. 카테고리 선택 (6가지 색상별 카테고리)
3. 카드를 좌우로 스와이프하거나 화살표 버튼으로 다음 질문으로 이동
4. 각 질문을 깊이 묵상하고 다른 사람과 나누기
5. 모든 카테고리를 탐색하여 균형잡힌 비전 발견

## 🎨 디자인 특징

- **메인 페이지**: 밝은 배경에 보라색 그라데이션 헤더
- **질문 카드 페이지**: 어두운 배경으로 몰입감 향상
- **카드 디자인**: 카테고리별 고유 색상과 연령대별 테두리 스타일
- **타이포그래피**: GongGothicMedium (UI), Danjo-bold-Regular (질문 텍스트)

## 📄 라이선스

이 프로젝트는 개인 및 교육 목적으로 자유롭게 사용할 수 있습니다.

## 🤝 기여하기

버그 리포트, 기능 제안, 풀 리퀘스트를 환영합니다!

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📞 문의

프로젝트에 대한 문의사항이 있으시면 이슈를 등록해주세요.

---

Made with ❤️ for discovering your vision and calling