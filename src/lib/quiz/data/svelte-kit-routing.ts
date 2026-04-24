import type { Quiz } from '$lib/quiz/types';

export const svelteKitRoutingQuiz: Quiz = {
  id: 'svelte/kit-routing',
  title: 'SvelteKit 라우팅 확인 문항',
  track: 'SV · CH. 03',
  chapter: 'kit-routing',
  questions: [
    {
      id: 'q1',
      kind: 'choice',
      prompt: '다음 중 SvelteKit 의 특수 파일이 아닌 것은?',
      choices: ['+page.svelte', '+layout.svelte', '+server.ts', '+client.ts'],
      answer: 3,
      explain:
        '+client.ts 는 존재하지 않는다. 클라이언트 전용 로직은 +page.ts 또는 onMount 안에서 처리한다. 나머지 셋은 실제 특수 파일이다.'
    },
    {
      id: 'q2',
      kind: 'choice',
      prompt: '+page.ts 와 +page.server.ts 의 load 차이로 옳은 것은?',
      choices: [
        '+page.server.ts 의 load 는 서버에서만 실행된다',
        '+page.ts 는 빌드 타임에만 실행된다',
        '둘은 같은 파일의 다른 이름이다',
        '+page.server.ts 는 더 빠르다'
      ],
      answer: 0,
      explain:
        '+page.server.ts 의 load 는 반드시 서버에서 실행된다 (DB, 시크릿 다룰 수 있음). +page.ts 는 SSR 첫 렌더는 서버에서, 이후 클라이언트 네비게이션 때는 브라우저에서 실행된다.'
    },
    {
      id: 'q3',
      kind: 'choice',
      prompt: '동적 세그먼트 [slug] 의 값은 load 함수에서 어디서 읽나?',
      choices: [
        'params.slug',
        'query.slug',
        'route.slug',
        'props.slug'
      ],
      answer: 0,
      explain:
        'load({ params }) 로 받아서 params.slug 로 접근한다. 쿼리스트링은 url.searchParams, 데이터는 load 의 반환값이 +page.svelte 의 data prop 이 된다.'
    },
    {
      id: 'q4',
      kind: 'choice',
      prompt: 'SvelteKit 폼 액션과 use:enhance 의 관계로 옳은 것은?',
      choices: [
        'use:enhance 없이는 폼 액션이 동작하지 않는다',
        '폼 액션은 JS 없이도 동작하고, use:enhance 는 JS 로 그 UX 를 매끄럽게 확장한다',
        'use:enhance 는 클라이언트 상태 관리용이다',
        '둘은 서로 대체재다'
      ],
      answer: 1,
      explain:
        '폼 액션은 <form method="POST"> 에 대한 서버 처리로, JS 가 꺼져 있어도 네이티브 폼으로 동작한다. use:enhance 는 같은 흐름을 JS 로 가로채 네비게이션/상태 업데이트를 부드럽게 만든다 &mdash; progressive enhancement.'
    }
  ]
};
