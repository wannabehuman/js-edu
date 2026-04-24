import type { Quiz } from '$lib/quiz/types';

export const jsPromisesQuiz: Quiz = {
  id: 'js/promises',
  title: '프로미스 확인 문항',
  track: 'JS · CH. 04',
  chapter: 'promises',
  questions: [
    {
      id: 'q1',
      kind: 'output',
      prompt: '다음 코드의 출력 순서는?',
      code: `console.log('1');
setTimeout(() => console.log('2'), 0);
Promise.resolve().then(() => console.log('3'));
(async () => { console.log('4'); await null; console.log('5'); })();
console.log('6');`,
      choices: [
        '1 4 6 3 5 2',
        '1 4 3 5 6 2',
        '1 6 4 3 5 2',
        '1 4 6 3 2 5'
      ],
      answer: 0,
      explain:
        '동기 코드: 1 → async IIFE 진입해서 4 (await 전까지 동기) → await null 에서 일시 정지 → 6. 그 다음 마이크로태스크 큐: 먼저 Promise.then(3), 그 뒤에 await 이후 이어지는 5. 마지막으로 setTimeout 의 2.'
    },
    {
      id: 'q2',
      kind: 'choice',
      prompt: 'Promise.all([p1, p2, p3]) 의 동작으로 옳은 것은?',
      choices: [
        '모두 성공하면 결과 배열, 하나라도 실패하면 즉시 reject',
        '가장 먼저 끝난 것의 값을 반환',
        '실패한 것은 무시하고 성공한 것만 배열로 반환',
        '모든 것이 settle 된 후 상태와 값의 객체 배열을 반환'
      ],
      answer: 0,
      explain:
        'Promise.all 은 "전부 성공" 이 조건이다. 하나라도 reject 되면 전체가 그 에러로 reject 된다. "모두가 settle 되면 결과를 모은다" 는 Promise.allSettled, "첫 번째로 끝나는 것 하나" 는 Promise.race.'
    },
    {
      id: 'q3',
      kind: 'output',
      prompt: '다음 코드의 출력은?',
      code: `Promise.resolve(1)
  .then(v => { throw new Error('boom'); })
  .then(v => console.log('a', v))
  .catch(e => console.log('c', e.message))
  .then(() => console.log('d'));`,
      choices: [
        'c boom',
        'a 1 · c boom · d',
        'c boom · d',
        'd'
      ],
      answer: 2,
      explain:
        '첫 then 에서 throw 되면 체인은 다음 catch 까지 건너뛴다. .then 의 "a" 는 실행되지 않는다. catch 에서 에러를 잡아 "c boom" 을 찍고, 정상 반환했으므로 다음 .then 이 실행되어 "d" 가 찍힌다.'
    },
    {
      id: 'q4',
      kind: 'choice',
      prompt: 'async 함수의 특징으로 옳지 않은 것은?',
      choices: [
        '항상 Promise 를 반환한다',
        '함수 안에서 throw 한 값은 반환된 Promise 의 rejection 이 된다',
        'await 는 이벤트 루프의 매크로태스크를 사용한다',
        'await 앞까지는 동기 코드처럼 즉시 실행된다'
      ],
      answer: 2,
      explain:
        'await 뒤의 이어지는 코드는 마이크로태스크로 예약된다. 매크로태스크(setTimeout 류) 가 아니다. 나머지 셋은 모두 맞다: async 는 Promise 반환, throw 는 reject, await 이전은 동기적으로 실행.'
    }
  ]
};
