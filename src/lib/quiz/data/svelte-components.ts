import type { Quiz } from '$lib/quiz/types';

export const svelteComponentsQuiz: Quiz = {
  id: 'svelte/components',
  title: '컴포넌트 / props 확인 문항',
  track: 'SV · CH. 02',
  chapter: 'components',
  questions: [
    {
      id: 'q1',
      kind: 'choice',
      prompt: 'Svelte 5 에서 props 를 받는 올바른 방법은?',
      choices: [
        'export let label',
        'const { label } = props',
        'let { label } = $props()',
        '@prop label'
      ],
      answer: 2,
      explain:
        'Svelte 5 의 새 방식은 $props() 룬을 통한 구조 분해다. 기존 "export let" 은 마이그레이션 모드에서 동작하지만 권장되지 않는다.'
    },
    {
      id: 'q2',
      kind: 'choice',
      prompt: 'Svelte 5 에서 부모 → 자식으로 마크업 조각을 전달하는 새 방식은?',
      choices: [
        '<slot /> 엘리먼트',
        'children snippet (그리고 {@render children()})',
        'props.children (React 스타일)',
        'dispatchEvent("slot", ...)'
      ],
      answer: 1,
      explain:
        'Svelte 5 는 slot 을 snippet 으로 대체했다. 자식 기본 콘텐츠는 "children" 이라는 snippet 으로 들어오고, {@render children?.()} 로 렌더한다. 타입 안전성과 인자 전달이 강점.'
    },
    {
      id: 'q3',
      kind: 'choice',
      prompt: 'Svelte 5 에서 이벤트를 부모에 알리는 가장 권장되는 방법은?',
      choices: [
        'createEventDispatcher 사용',
        '함수 prop 전달: <Child onchange={...} />',
        'new CustomEvent 를 root 에 dispatch',
        'window 에 eventListener'
      ],
      answer: 1,
      explain:
        'Svelte 5 는 이벤트 디스패처 대신 "함수 prop" 패턴을 권장한다. 이름 제약이 없고 타입이 자연스럽게 잡히며, 자식이 하는 일이 명시적이다. createEventDispatcher 는 레거시로 남아있다.'
    },
    {
      id: 'q4',
      kind: 'choice',
      prompt: '자식에서 부모의 값을 직접 변경할 수 있게 하는 룬은?',
      choices: ['$derived', '$effect', '$bindable', '$writable'],
      answer: 2,
      explain:
        '$bindable() 로 선언한 prop 은 부모에서 bind:value 로 연결하면 양방향 바인딩이 된다. 꼭 필요한 경우에만 쓴다(대부분은 단방향 + 콜백이 추론하기 쉽다). "$writable" 은 룬이 아니다.'
    }
  ]
};
