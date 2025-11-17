# VibeCoding 프로젝트

바이브 코딩으로 구현하는 회원가입, 로그인, 게시판 CRUD 풀스택 웹 애플리케이션

## 기술 스택

### 백엔드
- **Java 17**
- **Spring Boot 3.2.0**
- **Spring Security** (JWT 인증)
- **Spring Data JPA**
- **H2 Database** (In-memory)
- **Gradle**

### 프론트엔드
- **React 18**
- **TypeScript**
- **Vite**
- **Tailwind CSS**
- **React Router v6**
- **Axios**
- **React Hook Form**

## 프로젝트 구조

```
vibecoding/
├── docs/
│   └── requirements.md          # 구현 요구사항 문서
├── backend/                     # Spring Boot 백엔드
│   ├── src/main/java/com/vibecoding/
│   │   ├── config/              # 설정 클래스
│   │   ├── controller/          # REST API 컨트롤러
│   │   ├── service/             # 비즈니스 로직
│   │   ├── repository/          # JPA 레포지토리
│   │   ├── entity/              # JPA 엔티티
│   │   ├── dto/                 # DTO 클래스
│   │   ├── security/            # 보안 관련
│   │   └── exception/           # 예외 처리
│   └── src/main/resources/
│       └── application.yml      # 애플리케이션 설정
└── frontend/                    # React 프론트엔드
    ├── src/
    │   ├── components/          # 재사용 가능한 UI 컴포넌트
    │   ├── pages/               # 페이지 컴포넌트
    │   ├── services/            # API 호출 서비스
    │   ├── types/               # TypeScript 타입 정의
    │   ├── hooks/               # Custom React Hooks
    │   ├── utils/               # 유틸리티 함수
    │   └── context/             # React Context
    └── package.json
```

## 주요 기능

### 1. 인증 시스템
- ✅ 회원가입 (이메일, 사용자명, 비밀번호)
- ✅ 로그인 (JWT 토큰 발급)
- ✅ 로그아웃
- ✅ 인증 상태 관리
- ⏳ 구글 OAuth2 로그인 (향후 추가)

### 2. 게시판 시스템
- ✅ 게시글 목록 조회 (페이지네이션)
- ✅ 게시글 상세 조회
- ✅ 게시글 작성 (인증 필요)
- ✅ 게시글 수정 (작성자만)
- ✅ 게시글 삭제 (작성자만)

## 시작하기

### 사전 요구사항
- Java 17 이상
- Node.js 18 이상
- npm 또는 yarn

### 백엔드 실행

```bash
cd backend
./gradlew bootRun
```

서버가 실행되면:
- API 서버: http://localhost:8080/api
- H2 Console: http://localhost:8080/api/h2-console
  - JDBC URL: `jdbc:h2:mem:vibecoding`
  - Username: `sa`
  - Password: (비어있음)

### 프론트엔드 실행

```bash
cd frontend
npm install
npm run dev
```

개발 서버가 실행되면:
- 프론트엔드: http://localhost:5173

## API 엔드포인트

### 인증 API
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/api/auth/signup` | 회원가입 | No |
| POST | `/api/auth/login` | 로그인 | No |
| GET | `/api/auth/me` | 현재 사용자 정보 | Yes |
| POST | `/api/auth/refresh` | 토큰 갱신 | Yes |

### 게시판 API
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/api/boards` | 게시글 목록 조회 | No |
| GET | `/api/boards/{id}` | 게시글 상세 조회 | No |
| POST | `/api/boards` | 게시글 작성 | Yes |
| PUT | `/api/boards/{id}` | 게시글 수정 | Yes (작성자만) |
| DELETE | `/api/boards/{id}` | 게시글 삭제 | Yes (작성자만) |

## 개발 진행 상황

- [x] 프로젝트 환경 설정
- [x] 백엔드 User Entity 및 인증 시스템
- [x] 백엔드 Board Entity 및 CRUD API
- [x] 프론트엔드 인증 페이지 (회원가입/로그인)
- [x] 프론트엔드 게시판 페이지
- [ ] 통합 테스트
- [ ] OAuth2 구글 로그인 추가 (향후)

## 보안 고려사항

- JWT 기반 인증 (Access Token + Refresh Token)
- 비밀번호 BCrypt 암호화
- CORS 설정
- Spring Security를 통한 엔드포인트 보호
- 게시글 수정/삭제 권한 검증

## 향후 계획

1. **OAuth2 로그인**
   - 구글 로그인 추가
   - 소셜 로그인 연동

2. **게시판 기능 확장**
   - 댓글 기능
   - 파일 첨부
   - 검색 기능
   - 카테고리 분류

3. **UI/UX 개선**
   - 다크 모드
   - 반응형 디자인 강화
   - 애니메이션 추가

4. **배포**
   - Docker 컨테이너화
   - CI/CD 파이프라인 구축

## 라이선스

MIT License

## 참고 문서

- [구현 요구사항](docs/requirements.md)
- [Spring Boot Documentation](https://spring.io/projects/spring-boot)
- [React Documentation](https://react.dev/)
- [Tailwind CSS Documentation](https://tailwindcss.com/)
