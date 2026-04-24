import type { Quiz } from '$lib/quiz/types';

export const svelteReactivityQuiz: Quiz = {
  id: 'svelte/reactivity',
  title: '반응성 확인 문항',
  track: 'SV · CH. 01',
  chapter: 'reactivity',
  questions: [
    {
      id: 'q1',
      kind: 'choice',
      prompt: 'Svelte 5 의 룬(runes) 으로 옳지 않은 것은?',
      choices: ['$state', '$derived', '$effect', '$memo'],
      answer: 3,
      explain:
        '표준 룬은 $state, $derived, $effect, $props, $bindable, $inspect 등이다. "$memo" 는 없고, 메모이제이션은 $derived 가 담당한다.'
    },
    {
      id: 'q2',
      kind: 'choice',
      prompt: '$derived 의 특징으로 옳은 것은?',
      choices: [
        '매 렌더마다 재계산된다',
        '의존하는 반응성 값이 바뀔 때만 재계산되고 캐시된다',
        '부수 효과를 실행하기 위한 룬이다',
        'DOM 이벤트 처리에 쓰인다'
      ],
      answer: 1,
      explain:
        '$derived 는 의존하는 반응성 값이 변경됐을 때만 재계산되고 그 값을 캐시한다. 부수 효과는 $effect, 이벤트 처리는 일반 함수 prop 을 쓴다.'
    },
    {
      id: 'q3',
      kind: 'choice',
      prompt: 'Svelte 가 "컴파일러 프레임워크" 로 불리는 이유는?',
      choices: [
        '런타임에 가상 DOM 을 유지하기 때문',
        'TypeScript 컴파일러를 내장했기 때문',
        '컴파일 타임에 업데이트할 DOM 조각을 결정해 런타임 코드로 새겨 두기 때문',
        'Rust 로 작성되었기 때문'
      ],
      answer: 2,
      explain:
        'Svelte 는 컴파일 타임에 템플릿을 분석해서 "어느 DOM 노드가 어느 값에 의해 바뀌는가" 를 결정해 둔다. 런타임은 그 명시적인 업데이트 코드만 실행하므로 번들이 작고 업데이트가 세밀하다.'
    },
    {
      id: 'q4',
      kind: 'choice',
      prompt: '$effect 가 실행되는 시점은?',
      choices: [
        '컴포넌트가 마운트될 때 한 번만',
        '모든 render cycle 마다',
        '해당 effect 가 읽은 반응성 값이 변경된 직후 (그리고 최초 마운트 시)',
        '컴포넌트가 언마운트될 때만'
      ],
      answer: 2,
      explain:
        '$effect 는 자기가 읽은 반응성 값이 바뀌면 다시 실행된다. 최초 마운트 시에도 한 번 돈다. 반환하는 정리 함수(cleanup)는 다음 실행 전과 언마운트 시에 호출된다.'
    }
  ]
};
