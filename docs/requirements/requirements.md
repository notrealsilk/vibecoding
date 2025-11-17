# VibeCoding 프로젝트 구현 목표

## 프로젝트 개요
바이브 코딩으로 회원가입, 로그인, 게시판 CRUD 기능을 구현하는 풀스택 웹 애플리케이션

## 기술 스택

### 백엔드
- **Language**: Java 17
- **Framework**: Spring Boot 3.x
- **Database**: H2 (In-memory)
- **Dependencies**:
  - Spring Web
  - Spring Data JPA
  - Spring Security
  - JWT (jjwt)
  - Spring OAuth2 Client (향후 구글 로그인용)
  - Lombok
  - Validation

### 프론트엔드
- **Language**: TypeScript
- **Framework**: React 18+
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Libraries**:
  - React Router v6
  - Axios
  - React Hook Form
  - (선택) Headless UI / DaisyUI

---

## 주요 기능

### 1. 회원 관리
#### 1.1 회원가입
- 이메일, 사용자명, 비밀번호로 회원가입
- 이메일 중복 체크
- 비밀번호 암호화 (BCrypt)
- 입력 유효성 검사

#### 1.2 로그인
- 이메일/비밀번호 기반 로그인
- JWT 토큰 발급 (Access Token + Refresh Token)
- 로그인 상태 유지

#### 1.3 OAuth2 로그인 (향후 확장)
- 구글 로그인 지원
- OAuth2 사용자 정보 매핑

#### 1.4 사용자 정보 조회
- 현재 로그인한 사용자 정보 조회
- 프로필 표시

### 2. 게시판 CRUD
#### 2.1 게시글 목록 조회 (Read)
- 전체 게시글 목록 조회
- 페이지네이션 (10개씩)
- 정렬 (최신순)
- 조회수 표시

#### 2.2 게시글 상세 조회 (Read)
- 게시글 제목, 내용, 작성자, 작성일 표시
- 조회수 증가
- 수정/삭제 버튼 (작성자만)

#### 2.3 게시글 작성 (Create)
- 로그인한 사용자만 작성 가능
- 제목, 내용 입력
- 유효성 검사

#### 2.4 게시글 수정 (Update)
- 작성자만 수정 가능
- 제목, 내용 수정
- 수정일 자동 업데이트

#### 2.5 게시글 삭제 (Delete)
- 작성자만 삭제 가능
- 삭제 확인 모달

---

## 데이터베이스 설계

### User 테이블
```sql
- id (BIGINT, PK, AUTO_INCREMENT)
- username (VARCHAR(50), UNIQUE, NOT NULL)
- email (VARCHAR(100), UNIQUE, NOT NULL)
- password (VARCHAR(255), NULLABLE) -- OAuth 로그인 시 NULL
- provider (VARCHAR(20)) -- 'local', 'google'
- provider_id (VARCHAR(100)) -- OAuth provider의 user ID
- role (VARCHAR(20)) -- 'USER', 'ADMIN'
- created_at (TIMESTAMP)
- updated_at (TIMESTAMP)
```

### Board 테이블
```sql
- id (BIGINT, PK, AUTO_INCREMENT)
- title (VARCHAR(200), NOT NULL)
- content (TEXT, NOT NULL)
- author_id (BIGINT, FK -> User.id)
- view_count (INTEGER, DEFAULT 0)
- created_at (TIMESTAMP)
- updated_at (TIMESTAMP)
```

---

## API 설계

### 인증 API
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/api/auth/signup` | 회원가입 | No |
| POST | `/api/auth/login` | 로그인 | No |
| GET | `/api/auth/me` | 현재 사용자 정보 조회 | Yes |
| POST | `/api/auth/refresh` | 토큰 갱신 | Yes |
| POST | `/api/auth/logout` | 로그아웃 | Yes |

### 게시판 API
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/api/boards` | 게시글 목록 조회 | No |
| GET | `/api/boards/{id}` | 게시글 상세 조회 | No |
| POST | `/api/boards` | 게시글 작성 | Yes |
| PUT | `/api/boards/{id}` | 게시글 수정 | Yes (작성자만) |
| DELETE | `/api/boards/{id}` | 게시글 삭제 | Yes (작성자만) |

---

## 프론트엔드 페이지 구조

### 페이지 라우팅
- `/` - 홈 (게시글 목록)
- `/signup` - 회원가입
- `/login` - 로그인
- `/boards/:id` - 게시글 상세
- `/boards/new` - 게시글 작성 (인증 필요)
- `/boards/:id/edit` - 게시글 수정 (작성자만)

### 주요 컴포넌트
- `Navbar` - 네비게이션 바 (로그인 상태, 프로필 메뉴)
- `PrivateRoute` - 인증 필요한 라우트 보호
- `Button` - 재사용 가능한 버튼
- `Input` - 폼 입력 컴포넌트
- `Card` - 게시글 카드
- `Modal` - 모달 (삭제 확인 등)
- `Loading` - 로딩 스피너
- `Pagination` - 페이지네이션

---

## 보안 요구사항
1. **인증/인가**
   - JWT 기반 인증
   - Access Token (1시간) + Refresh Token (7일)
   - Spring Security 설정

2. **비밀번호 보안**
   - BCrypt 암호화
   - 최소 8자 이상, 영문/숫자 조합

3. **CORS 설정**
   - 프론트엔드 도메인만 허용
   - 개발 환경: `http://localhost:5173`

4. **입력 유효성 검사**
   - 백엔드: Spring Validation
   - 프론트엔드: React Hook Form

5. **권한 체크**
   - 게시글 수정/삭제: 작성자만 가능
   - API 레벨에서 권한 검증

---

## 개발 단계

### Phase 1: 백엔드 기반 구축
1. ✅ Spring Boot 프로젝트 생성 및 설정
2. ✅ H2 데이터베이스 설정
3. ✅ User Entity 및 Repository 구현
4. ✅ JWT 인증 시스템 구현
5. ✅ 회원가입/로그인 API 구현

### Phase 2: 백엔드 게시판 기능
6. ✅ Board Entity 및 Repository 구현
7. ✅ 게시판 CRUD API 구현
8. ✅ 권한 체크 (작성자만 수정/삭제)
9. ✅ 페이지네이션 구현

### Phase 3: 프론트엔드 기반 구축
10. ✅ React + Vite + Tailwind CSS 프로젝트 생성
11. ✅ 라우팅 및 레이아웃 구조
12. ✅ 인증 Context 및 Axios 설정
13. ✅ 공통 컴포넌트 구현

### Phase 4: 프론트엔드 인증 UI
14. ✅ 회원가입 페이지 (Tailwind)
15. ✅ 로그인 페이지 (Tailwind)
16. ✅ 네비게이션 바 및 로그인 상태 표시

### Phase 5: 프론트엔드 게시판 UI
17. ✅ 게시글 목록 페이지
18. ✅ 게시글 상세 페이지
19. ✅ 게시글 작성/수정 페이지
20. ✅ 페이지네이션 UI

### Phase 6: 통합 테스트 및 개선
21. ✅ 전체 기능 테스트
22. ✅ 에러 핸들링 개선
23. ✅ UI/UX 개선
24. ✅ 반응형 디자인

### Phase 7: (향후) 구글 로그인 추가
25. ⏳ Spring Security OAuth2 설정
26. ⏳ 구글 OAuth2 클라이언트 설정
27. ⏳ 프론트엔드 OAuth2 플로우 구현

---

## 추가 고려사항

### 백엔드
- H2 Console 활성화 (`/h2-console`)
- GlobalExceptionHandler로 통일된 에러 응답
- API 응답 형식 통일 (ApiResponse wrapper)
- 로깅 (SLF4J + Logback)

### 프론트엔드
- 에러 바운더리
- 로딩 상태 관리
- Toast 알림 (성공/실패 메시지)
- Form validation 에러 메시지
- 반응형 디자인 (모바일 지원)

### 배포 준비 (선택)
- Docker 컨테이너화
- 환경 변수 관리
- 프로덕션 빌드 최적화

---

## 프로젝트 구조
```
vibecoding/
├── docs/
│   └── requirements.md (본 문서)
├── backend/          # Spring Boot
│   ├── src/main/java/com/vibecoding/
│   │   ├── config/
│   │   ├── controller/
│   │   ├── service/
│   │   ├── repository/
│   │   ├── entity/
│   │   ├── dto/
│   │   ├── security/
│   │   └── VibeCodingApplication.java
│   ├── src/main/resources/
│   │   └── application.yml
│   └── build.gradle (또는 pom.xml)
├── frontend/         # React + TypeScript
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── types/
│   │   ├── hooks/
│   │   ├── utils/
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── package.json
│   └── tailwind.config.js
└── README.md
```

---

## 개발 환경 설정

### 백엔드 실행
```bash
cd backend
./gradlew bootRun  # Gradle
# 또는
mvn spring-boot:run  # Maven
```
- 서버: `http://localhost:8080`
- H2 Console: `http://localhost:8080/h2-console`

### 프론트엔드 실행
```bash
cd frontend
npm install
npm run dev
```
- 개발 서버: `http://localhost:5173`

---

**작성일**: 2025-11-17
**작성자**: VibeCoding Team
