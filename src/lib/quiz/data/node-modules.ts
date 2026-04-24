import type { Quiz } from '$lib/quiz/types';

export const nodeModulesQuiz: Quiz = {
  id: 'node/modules',
  title: 'CommonJS / ESM 확인 문항',
  track: 'ND · CH. 02',
  chapter: 'modules',
  questions: [
    {
      id: 'q1',
      kind: 'choice',
      prompt: 'package.json 에 "type": "module" 이 설정된 상태에서 .js 파일은 어떻게 해석되나?',
      choices: [
        'CommonJS',
        'ES Module',
        '둘 다 지원',
        '에러'
      ],
      answer: 1,
      explain:
        '가장 가까운 package.json 의 type 필드가 .js 의 해석을 결정한다. "module" 이면 ESM, 없거나 "commonjs" 면 CJS. 파일 단위로 강제하려면 .cjs / .mjs 확장자를 쓴다.'
    },
    {
      id: 'q2',
      kind: 'choice',
      prompt: 'CommonJS 와 ES Module 의 차이로 옳지 않은 것은?',
      choices: [
        'CJS 는 동기 로딩, ESM 은 비동기',
        'ESM 은 live binding, CJS 는 스냅샷',
        'ESM 에서는 최상위 await 이 가능하다',
        'CJS 에서 this 는 undefined 다'
      ],
      answer: 3,
      explain:
        'CommonJS 모듈 최상위의 this 는 module.exports 다. undefined 는 ESM 쪽이다.'
    },
    {
      id: 'q3',
      kind: 'choice',
      prompt: 'require("foo") 가 foo 를 찾는 과정은?',
      choices: [
        '현재 디렉토리만 검색한다',
        '가장 가까운 node_modules 부터 상위로 올라가며 찾는다',
        '항상 프로젝트 루트의 node_modules 만 본다',
        '$NODE_PATH 환경변수만 참조한다'
      ],
      answer: 1,
      explain:
        'Node 의 해석 알고리즘은 "가장 가까운 node_modules → 상위 디렉토리의 node_modules → … → 루트" 까지 올라가며 찾는다. 그래서 같은 이름의 패키지가 여러 경로에 있어도 충돌 없이 찾는다.'
    },
    {
      id: 'q4',
      kind: 'choice',
      prompt: 'ESM 에서 "live binding" 이 의미하는 것은?',
      choices: [
        'import 한 값은 export 하는 모듈이 내부적으로 바꾸면 함께 바뀐다',
        'import 한 값은 런타임에 타입 검사된다',
        'import 는 HTTP 로 네트워크에서 가져온다',
        'import 한 값은 수정할 수 없다는 의미다'
      ],
      answer: 0,
      explain:
        'ESM 의 import 는 "값의 복사" 가 아니라 "원본 모듈 변수에 대한 참조(바인딩)". 원본 모듈 안에서 변수가 재할당되면 import 한 쪽에서 그것이 보인다. CJS 의 module.exports 는 복사라 이 일이 벌어지지 않는다.'
    }
  ]
};
