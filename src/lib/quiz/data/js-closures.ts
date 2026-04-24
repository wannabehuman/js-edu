import type { Quiz } from '$lib/quiz/types';

export const jsClosuresQuiz: Quiz = {
  id: 'js/closures',
  title: '스코프와 클로저 확인 문항',
  track: 'JS · CH. 02',
  chapter: 'closures',
  questions: [
    {
      id: 'q1',
      kind: 'output',
      prompt: '다음 코드의 출력은?',
      code: `function make() {
  let x = 10;
  return () => ++x;
}
const f = make();
const g = make();
console.log(f(), f(), g(), f());`,
      choices: [
        '11 12 11 13',
        '11 12 13 14',
        '11 12 11 12',
        '10 11 10 12'
      ],
      answer: 0,
      explain:
        'f 와 g 는 서로 다른 make() 호출이라 독립적인 환경을 가진다. f() 호출은 자기 x 를 3번 증가시켜 11→12→13, g() 는 자기 환경의 첫 증가라 11. 따라서 11 12 11 13.'
    },
    {
      id: 'q2',
      kind: 'output',
      prompt: '다음 코드의 출력은? (var / let 차이)',
      code: `for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 0);
}`,
      choices: [
        '0 1 2',
        '3 3 3',
        '0 0 0',
        'undefined × 3'
      ],
      answer: 1,
      explain:
        'var 로 선언된 i 는 함수 스코프라 루프 전체가 공유한다. setTimeout 콜백이 실행될 때는 이미 루프가 끝나 i=3 인 상태라 3 이 세 번 찍힌다. let 을 쓰면 매 iteration 마다 새 바인딩이 생겨 0 1 2 가 된다.'
    },
    {
      id: 'q3',
      kind: 'choice',
      prompt: '클로저에 대한 설명으로 옳은 것은?',
      choices: [
        '클로저는 IIFE 안에서만 만들어진다',
        '클로저는 함수와 그 함수가 선언된 렉시컬 환경의 조합이다',
        '클로저는 호출 시점의 this 를 기억하는 장치다',
        '클로저는 ES2015 에서 도입되었다'
      ],
      answer: 1,
      explain:
        '클로저는 "함수 + 선언 시점의 환경". 렉시컬 스코프라서 호출 장소가 아니라 선언 장소의 변수에 접근한다. JS 에서는 모든 함수가 클로저이며, 언어 설계 초기부터 있었다. this 와는 별개다.'
    },
    {
      id: 'q4',
      kind: 'output',
      prompt: '다음 코드의 출력은?',
      code: `function once(fn) {
  let done = false, result;
  return (...args) => {
    if (!done) { done = true; result = fn(...args); }
    return result;
  };
}
const init = once(() => { console.log('init'); return 42; });
console.log(init(), init(), init());`,
      choices: [
        'init 42 init 42 init 42',
        'init 42 42 42',
        '42 42 42',
        'init 42 42 undefined'
      ],
      answer: 1,
      explain:
        '첫 호출에서만 fn 이 실행되어 "init" 이 찍히고 42 가 반환된다. done 이 true 로 바뀌었으므로 이후 호출은 저장된 result 만 돌려준다. 출력은 "init" 한 번, 그 다음 42 세 번.'
    }
  ]
};
