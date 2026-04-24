import type { Quiz } from '$lib/quiz/types';

export const nodeRuntimeQuiz: Quiz = {
  id: 'node/runtime',
  title: 'Node 런타임 확인 문항',
  track: 'ND · CH. 01',
  chapter: 'runtime',
  questions: [
    {
      id: 'q1',
      kind: 'choice',
      prompt: 'Node.js 의 구성 요소로 옳지 않은 것은?',
      choices: [
        'V8: JS 엔진, 파싱과 JIT 컴파일',
        'libuv: 이벤트 루프와 비동기 I/O',
        'Blink: HTML/CSS 렌더링',
        'C++ 바인딩: JS 에서 OS 기능 호출'
      ],
      answer: 2,
      explain:
        'Blink 는 Chromium 의 렌더링 엔진이라 Node 에는 없다. Node 는 헤드리스 런타임이라 DOM/CSS 관련 엔진이 포함되지 않는다.'
    },
    {
      id: 'q2',
      kind: 'choice',
      prompt: 'libuv 의 기본 스레드 풀 크기는?',
      choices: ['1', '2', '4', 'CPU 코어 수'],
      answer: 2,
      explain:
        '기본값은 4. 환경 변수 UV_THREADPOOL_SIZE 로 조정 가능하다. 파일 I/O, DNS 조회(uv_getaddrinfo), pbkdf2 같은 일부 crypto 연산이 이 풀을 공유한다.'
    },
    {
      id: 'q3',
      kind: 'output',
      prompt: 'Node 에서 다음 코드의 실행 순서는? (console.log 순서)',
      code: `setTimeout(() => console.log('timeout'), 0);
setImmediate(() => console.log('immediate'));
process.nextTick(() => console.log('nextTick'));
Promise.resolve().then(() => console.log('promise'));
console.log('sync');`,
      choices: [
        'sync nextTick promise timeout immediate',
        'sync promise nextTick timeout immediate',
        'sync nextTick promise immediate timeout',
        'sync timeout immediate nextTick promise'
      ],
      answer: 0,
      explain:
        '동기 "sync" 먼저. 동기 실행 후 process.nextTick 큐(가장 먼저) → 마이크로태스크(promise). 그 다음 이벤트 루프의 단계 순서로 timers → check(setImmediate). 따라서 timeout → immediate. (최상위 스크립트에서는 timeout 이 immediate 보다 먼저 오는 것이 보장됨)'
    },
    {
      id: 'q4',
      kind: 'choice',
      prompt: 'process.nextTick 에 대한 설명으로 옳은 것은?',
      choices: [
        'setTimeout(fn, 0) 와 완전히 같다',
        '다음 이벤트 루프 틱에서 실행된다',
        '현재 작업이 끝난 직후, 다른 마이크로태스크보다도 먼저 실행된다',
        'C++ 레벨에서만 호출 가능하다'
      ],
      answer: 2,
      explain:
        'process.nextTick 은 이름과 달리 "다음 틱" 이 아니라 "현재 작업 직후" 에 실행되며, Promise 마이크로태스크보다도 우선이다. 따라서 남용하면 I/O 가 굶을 수 있다(starvation).'
    }
  ]
};
