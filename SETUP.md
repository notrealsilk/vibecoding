# VibeCoding 프로젝트 실행 가이드

## 사전 요구사항

### 필수 설치 항목
1. **Java 17 이상**
   - [Oracle JDK 17](https://www.oracle.com/java/technologies/javase/jdk17-archive-downloads.html) 또는
   - [OpenJDK 17](https://adoptium.net/)

2. **Node.js 18 이상**
   - [Node.js 다운로드](https://nodejs.org/)

3. **IDE (선택사항이지만 권장)**
   - [IntelliJ IDEA](https://www.jetbrains.com/idea/) (백엔드 개발)
   - [VS Code](https://code.visualstudio.com/) (프론트엔드 개발)

---

## 백엔드 실행 방법

### 방법 1: IntelliJ IDEA 사용 (권장)

1. **프로젝트 열기**
   ```
   IntelliJ IDEA 실행 → Open → backend 폴더 선택
   ```

2. **Gradle Sync**
   - IntelliJ가 자동으로 Gradle 프로젝트를 인식하고 의존성을 다운로드합니다
   - 우측 상단의 "Load Gradle Changes" 버튼 클릭

3. **애플리케이션 실행**
   ```
   src/main/java/com/vibecoding/VibeCodingApplication.java 우클릭
   → Run 'VibeCodingApplication'
   ```

4. **실행 확인**
   - 콘솔에 "Started VibeCodingApplication" 메시지 확인
   - API 서버: http://localhost:8080/api
   - H2 Console: http://localhost:8080/api/h2-console

### 방법 2: Gradle Wrapper 사용

1. **Gradle Wrapper 생성** (최초 1회만)
   ```bash
   cd backend

   # Gradle이 설치되어 있는 경우
   gradle wrapper

   # 또는 IntelliJ에서 Gradle Wrapper 생성
   ```

2. **애플리케이션 실행**
   ```bash
   # macOS/Linux
   ./gradlew bootRun

   # Windows
   gradlew.bat bootRun
   ```

### 방법 3: JAR 파일 빌드 후 실행

```bash
cd backend

# 빌드
./gradlew build -x test

# 실행
java -jar build/libs/vibecoding-0.0.1-SNAPSHOT.jar
```

---

## 프론트엔드 실행 방법

### 1. 의존성 설치

```bash
cd frontend
npm install
```

### 2. 개발 서버 실행

```bash
npm run dev
```

### 3. 브라우저 접속

```
http://localhost:5173
```

---

## H2 데이터베이스 콘솔 접속

백엔드가 실행 중일 때 H2 Console에 접속하여 데이터베이스를 확인할 수 있습니다.

1. **브라우저에서 접속**
   ```
   http://localhost:8080/api/h2-console
   ```

2. **로그인 정보 입력**
   - JDBC URL: `jdbc:h2:mem:vibecoding`
   - User Name: `sa`
   - Password: (비어있음)

3. **Connect 클릭**

---

## 프로젝트 구조

```
vibecoding/
├── backend/                    # Spring Boot 백엔드
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/com/vibecoding/
│   │   │   │   ├── config/            # Security, CORS 설정
│   │   │   │   ├── controller/        # REST API 컨트롤러
│   │   │   │   ├── service/           # 비즈니스 로직
│   │   │   │   ├── repository/        # JPA Repository
│   │   │   │   ├── entity/            # JPA Entity
│   │   │   │   ├── dto/               # Request/Response DTO
│   │   │   │   ├── security/          # JWT, 인증/인가
│   │   │   │   └── exception/         # 예외 처리
│   │   │   └── resources/
│   │   │       └── application.yml    # 설정 파일
│   │   └── test/
│   ├── build.gradle                   # Gradle 설정
│   └── settings.gradle
│
└── frontend/                   # React 프론트엔드
    ├── src/
    │   ├── components/         # 재사용 가능한 UI 컴포넌트
    │   │   ├── Navbar.tsx
    │   │   ├── Button.tsx
    │   │   ├── Input.tsx
    │   │   ├── Loading.tsx
    │   │   └── PrivateRoute.tsx
    │   ├── pages/              # 페이지 컴포넌트
    │   │   ├── Login.tsx
    │   │   ├── Signup.tsx
    │   │   ├── BoardList.tsx
    │   │   ├── BoardDetail.tsx
    │   │   └── BoardForm.tsx
    │   ├── services/           # API 호출 서비스
    │   │   ├── api.ts
    │   │   ├── authService.ts
    │   │   └── boardService.ts
    │   ├── context/            # React Context
    │   │   └── AuthContext.tsx
    │   ├── types/              # TypeScript 타입 정의
    │   │   └── index.ts
    │   ├── App.tsx             # 메인 앱 컴포넌트
    │   └── main.tsx            # 엔트리 포인트
    ├── package.json
    ├── tailwind.config.js      # Tailwind CSS 설정
    └── vite.config.ts          # Vite 설정
```

---

## API 엔드포인트

### 인증 API
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/api/auth/signup` | 회원가입 | No |
| POST | `/api/auth/login` | 로그인 | No |
| GET | `/api/auth/me` | 현재 사용자 정보 | Yes |

### 게시판 API
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/api/boards?page=0&size=10` | 게시글 목록 조회 | No |
| GET | `/api/boards/{id}` | 게시글 상세 조회 | No |
| POST | `/api/boards` | 게시글 작성 | Yes |
| PUT | `/api/boards/{id}` | 게시글 수정 | Yes (작성자만) |
| DELETE | `/api/boards/{id}` | 게시글 삭제 | Yes (작성자만) |

---

## 테스트 시나리오

### 1. 회원가입 및 로그인
1. 프론트엔드 접속 (http://localhost:5173)
2. 우측 상단 "Sign Up" 클릭
3. 회원가입 정보 입력
   - Username: testuser
   - Email: test@example.com
   - Password: test1234
4. "Sign Up" 버튼 클릭
5. 자동 로그인되어 홈 화면으로 이동

### 2. 게시글 작성
1. 로그인 상태에서 "New Post" 버튼 클릭
2. 게시글 정보 입력
   - Title: 첫 번째 게시글
   - Content: 안녕하세요!
3. "Create" 버튼 클릭
4. 게시글 목록에서 작성한 글 확인

### 3. 게시글 조회 및 수정
1. 게시글 목록에서 작성한 글 클릭
2. 게시글 상세 페이지 확인 (조회수 증가)
3. "Edit" 버튼 클릭 (작성자만 표시)
4. 내용 수정 후 "Update" 버튼 클릭

### 4. 게시글 삭제
1. 게시글 상세 페이지에서 "Delete" 버튼 클릭 (작성자만 표시)
2. 확인 팝업에서 "확인" 클릭
3. 게시글 목록으로 이동, 삭제된 글이 사라진 것 확인

---

## 문제 해결

### 백엔드 실행 오류

**Q: "Port 8080 already in use" 에러가 발생합니다.**
```
A: 8080 포트를 이미 사용 중입니다. 다음 방법으로 해결하세요:
1. 실행 중인 다른 애플리케이션 종료
2. 또는 application.yml에서 포트 변경:
   server:
     port: 8081
```

**Q: "Cannot resolve symbol 'lombok'" 에러가 발생합니다.**
```
A: IntelliJ IDEA에서 Lombok 플러그인을 설치하세요:
1. Settings → Plugins → "Lombok" 검색 → Install
2. Settings → Build → Compiler → Annotation Processors → Enable annotation processing 체크
```

### 프론트엔드 실행 오류

**Q: npm install 중 오류가 발생합니다.**
```
A: Node 모듈을 정리하고 다시 설치하세요:
rm -rf node_modules package-lock.json
npm install
```

**Q: API 호출 시 CORS 에러가 발생합니다.**
```
A: 백엔드가 실행 중인지 확인하세요 (http://localhost:8080/api)
SecurityConfig에서 프론트엔드 URL이 허용되어 있는지 확인하세요.
```

**Q: 로그인 후 토큰이 저장되지 않습니다.**
```
A: 브라우저 개발자 도구 → Application → Local Storage 확인
필요 시 Local Storage를 비우고 다시 시도하세요.
```

---

## 추가 정보

- **상세 요구사항**: [docs/requirements.md](docs/requirements.md) 참조
- **프로젝트 README**: [README.md](README.md) 참조

---

**작성일**: 2025-11-17
**문의**: VibeCoding Team
