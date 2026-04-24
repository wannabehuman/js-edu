import type { Quiz } from '$lib/quiz/types';

export const jsEventLoopQuiz: Quiz = {
  id: 'js/event-loop',
  title: '이벤트 루프 확인 문항',
  track: 'JS · CH. 01',
  chapter: 'event-loop',
  questions: [
    {
      id: 'q1',
      kind: 'output',
      prompt: '다음 코드의 출력 순서는?',
      code: `console.log('A');
setTimeout(() => console.log('B'), 0);
Promise.resolve().then(() => console.log('C'));
console.log('D');`,
      choices: [
        'A B C D',
        'A D C B',
        'A C D B',
        'A D B C'
      ],
      answer: 1,
      explain:
        '동기 코드(A, D)가 먼저 실행된다. 스택이 비면 마이크로태스크 큐(Promise.then → C)가 전부 비워지고, 그 다음에 태스크 큐의 setTimeout 콜백(B)이 실행된다.'
    },
    {
      id: 'q2',
      kind: 'choice',
      prompt: '이벤트 루프 한 틱에서 "마이크로태스크 큐" 처리 규칙으로 올바른 것은?',
      choices: [
        '태스크 큐와 번갈아 하나씩 처리한다',
        '큐가 비워질 때까지 연속으로 전부 처리한다',
        '최대 한 개만 처리하고 다음 틱으로 넘어간다',
        '렌더링 직후에만 처리한다'
      ],
      answer: 1,
      explain:
        '마이크로태스크 큐는 "비워질 때까지" 연속 실행된다. 중간 상태를 UI에 노출하지 않기 위함이다. .then 안에서 새 Promise 를 만들어도 같은 틱에 처리된다.'
    },
    {
      id: 'q3',
      kind: 'output',
      prompt: '다음 코드의 출력은?',
      code: `Promise.resolve().then(() => {
  console.log('1');
  Promise.resolve().then(() => console.log('2'));
});
queueMicrotask(() => console.log('3'));
console.log('4');`,
      choices: [
        '4 1 3 2',
        '4 1 2 3',
        '1 3 2 4',
        '4 3 1 2'
      ],
      answer: 0,
      explain:
        '동기 4 먼저. 그 다음 마이크로태스크 큐는 FIFO: Promise.then(1) → queueMicrotask(3). (1) 실행 중에 새로 들어간 마이크로태스크(2)는 큐 끝에 추가되어, 3 다음에 실행된다.'
    },
    {
      id: 'q4',
      kind: 'choice',
      prompt: '다음 중 "마이크로태스크"에 해당하지 않는 것은?',
      choices: [
        'Promise.then 콜백',
        'queueMicrotask 콜백',
        'MutationObserver 콜백',
        'setTimeout 콜백'
      ],
      answer: 3,
      explain:
        'setTimeout 은 매크로태스크(태스크 큐)다. Promise.then / queueMicrotask / MutationObserver 는 모두 마이크로태스크다.'
    }
  ]
};
