---
paths:
  - "**/*.tsx"
---

# Component

1. 컴포넌트는 화살표 함수로 작성한다.

```js
const Component = () => {...} // ✅
function Component() {...} // ❌
```

2. 컴포넌트는 kebab-case로 파일명을 작성한다.

```js
Component.tsx; // ❌ PascalCase
component.tsx; // ✅ kebab-case
```

3. 상수, 이벤트핸들러가 아닌 순수함수는 `컴포넌트 외부에 정의하며 컴포넌트 선언 하단부에` 선언한다.

```js

const Component = () => {
  const SELECT_OPTION = [...] // ❌ 상수는 컴포넌트 외부에 정의한다.
  const transformed = () => {...} // ❌ 이벤트핸들러가 아닌 순수함수는 컴포넌트 외부에 정의한다.

  const handleClick = (arg) => {
    const transformedValue = transformed(arg)
  }
}
```

```js

const Component = () => {

  const handleClick = (arg) => {
    const transformedValue = transformed(arg)
  }
}

const SELECT_OPTION = [...] // ✅ 컴포넌트 외부 && 컴포넌트 선언 하단부
const transformed = () => {...} // ✅ 컴포넌트 외부 && 컴포넌트 선언 하단부
```

4. props type은 `type-alias`로 선언하며 `${ComponentName}Props`로 명명한다.

```ts
interface ComponentProps { ... } // ❌ interface.
type ComponentProps = { ... } // ✅ type-alias && `${ComponentName}Props`로 명명
```
