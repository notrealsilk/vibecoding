# TypeScript Import Error 해결 가이드

## 문제 상황

프로젝트에서 다음과 같은 에러가 발생했습니다:

```
authService.ts:2 Uncaught SyntaxError: The requested module '/src/types/index.ts'
does not provide an export named 'ApiResponse'

Login.tsx:7 Uncaught SyntaxError: The requested module '/src/types/index.ts'
does not provide an export named 'LoginRequest'
```

타입이 분명히 `src/types/index.ts`에 정의되어 있음에도 불구하고, import가 실패하는 문제였습니다.

## 근본 원인

### 1. `verbatimModuleSyntax` 설정

`frontend/tsconfig.app.json` 파일에 다음 설정이 활성화되어 있었습니다:

```json
{
  "compilerOptions": {
    "verbatimModuleSyntax": true,
    // ...
  }
}
```

`verbatimModuleSyntax`는 TypeScript 5.0+에서 도입된 엄격한 모듈 문법 검사 옵션입니다.

### 2. `verbatimModuleSyntax`가 요구하는 사항

이 옵션이 활성화되면:

1. **타입 전용 import는 `import type` 키워드 사용 필수**
   - TypeScript는 타입과 값을 구분하여 처리
   - 타입만 import하는 경우 명시적으로 `import type` 사용

2. **파일 확장자 명시 필요**
   - import 경로에 파일 확장자 포함 필수
   - TypeScript 파일(`.ts`, `.tsx`)이더라도 컴파일 결과물 기준인 `.js` 사용
   - `index.ts` 파일의 경우도 `index.js`로 명시

## 잘못된 코드 (Before)

```typescript
// ❌ 잘못된 import
import { ApiResponse, AuthResponse, LoginRequest } from '../types';
```

**문제점:**
- 타입들을 일반 import로 가져옴 (`import type` 없음)
- 파일 확장자 없음

## 올바른 코드 (After)

```typescript
// ✅ 올바른 import
import type { ApiResponse, AuthResponse, LoginRequest } from '../types/index.js';
```

**개선점:**
- `import type` 키워드로 타입 전용 import 명시
- `.js` 확장자 포함 (컴파일 후 결과물 기준)
- `index` 파일명 명시

## 수정이 필요했던 파일들

프로젝트에서 다음 파일들의 import 문을 수정했습니다:

1. `frontend/src/services/authService.ts`
2. `frontend/src/services/boardService.ts`
3. `frontend/src/context/AuthContext.tsx`
4. `frontend/src/pages/Login.tsx`
5. `frontend/src/pages/Signup.tsx`
6. `frontend/src/pages/BoardForm.tsx`
7. `frontend/src/pages/BoardList.tsx`
8. `frontend/src/pages/BoardDetail.tsx`

## 수정 예시

### authService.ts

```typescript
// Before
import { ApiResponse, AuthResponse, LoginRequest, SignupRequest, User } from '../types';

// After
import type { ApiResponse, AuthResponse, LoginRequest, SignupRequest, User } from '../types/index.js';
```

### Login.tsx

```typescript
// Before
import { LoginRequest } from '../types';

// After
import type { LoginRequest } from '../types/index.js';
```

## `verbatimModuleSyntax`를 사용하는 이유

### 장점

1. **명확한 타입과 값의 구분**
   - 코드에서 타입과 값을 명확히 구분
   - 번들 크기 최적화에 도움

2. **예측 가능한 빌드 결과**
   - import 문이 그대로 출력 파일에 반영
   - JavaScript 생성 결과물을 예측 가능

3. **ESM 호환성**
   - 최신 ECMAScript 모듈 표준과 호환
   - 브라우저 네이티브 ESM 지원

### 단점

1. **더 많은 보일러플레이트**
   - `import type` 명시 필요
   - 파일 확장자 작성 필요

2. **기존 코드 수정 필요**
   - 레거시 프로젝트 마이그레이션 시 대량 수정 필요

## 대안: `verbatimModuleSyntax` 비활성화

만약 이 문제가 계속 발생하고 엄격한 모듈 문법이 필요 없다면, `tsconfig.app.json`에서 해당 옵션을 제거하거나 `false`로 설정할 수 있습니다:

```json
{
  "compilerOptions": {
    "verbatimModuleSyntax": false,
    // 또는 이 줄을 완전히 제거
  }
}
```

**주의:** 프로젝트 초기 설정에 이 옵션이 포함된 이유가 있을 수 있으므로, 팀과 상의 후 변경하는 것을 권장합니다.

## 체크리스트

프로젝트에서 타입을 import할 때 다음을 확인하세요:

- [ ] 타입만 import하는 경우 `import type` 사용
- [ ] import 경로에 `.js` 확장자 포함
- [ ] `index` 파일의 경우 `index.js`로 명시
- [ ] 값과 타입을 함께 import하는 경우 분리

## 참고 자료

- [TypeScript 5.0 Release Notes - verbatimModuleSyntax](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-5-0.html#verbatimmodulesyntax)
- [TypeScript Modules Documentation](https://www.typescriptlang.org/docs/handbook/modules.html)
