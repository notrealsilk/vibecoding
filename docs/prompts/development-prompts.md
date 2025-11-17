# Vibecoding 개발 프롬프트 기록

이 문서는 Vibecoding 프로젝트를 개발하면서 사용했던 프롬프트들을 기록합니다.

## 날짜: 2025년 11월 17일

### 초기 프롬프트

```
바이브 코딩으로 회원가입, 로그인, 게시판 crud를 만들려고 해.
나는 바이브코딩으로 다 개발을 해보려고 해. 기능을 구현해줘.

구현할 때 사용할 스펙
1. 자바17
2. db는 h2
3. 리액트, 타입스크립트

일단 이정도만 정했어. 어떻게 기능을 구현하면 될 지 계획을 알려줘
```

### 추가 요구사항

```
좋아 그리고 나중에 로그인에 구글 로그인을 추가할 수도 있어.
이걸 고려해줘. 그리고 디자인은 Tailwind CSS 사용할게.
자 다시 한번 정리해줄래?
```

### 구현 시작

```
좋아 그럼 구현을 시작하자. 먼저 환경조성부터 해줘.
그리고 구현 목표를 docs/requirements.md에 저장하고 싶어.
환경조성하면서 구현목표 파일과 폴더도 같이 만들어줘
```

## 기술 스택 요약

### Backend
- Java 17
- Spring Boot
- H2 Database
- Gradle

### Frontend
- React
- TypeScript
- Tailwind CSS (with @tailwindcss/postcss)
- Vite

### 주요 기능
1. 회원가입
2. 로그인 (향후 구글 로그인 추가 예정)
3. 게시판 CRUD

## 개발 과정 중 해결한 이슈

### Tailwind CSS 설정 오류
**문제**: PostCSS 플러그인 오류
```
[plugin:vite:css] [postcss] It looks like you're trying to use `tailwindcss` directly as a PostCSS plugin.
```

**해결**: `@tailwindcss/postcss` 패키지로 마이그레이션
