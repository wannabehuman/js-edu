import type { Quiz } from '$lib/quiz/types';

export const jsPrototypesQuiz: Quiz = {
  id: 'js/prototypes',
  title: '프로토타입 확인 문항',
  track: 'JS · CH. 03',
  chapter: 'prototypes',
  questions: [
    {
      id: 'q1',
      kind: 'output',
      prompt: '다음 코드의 출력은?',
      code: `const a = { x: 1 };
const b = Object.create(a);
b.y = 2;
console.log(b.x, b.y, Object.keys(b));`,
      choices: [
        '1 2 ["x","y"]',
        '1 2 ["y"]',
        'undefined 2 ["y"]',
        '1 2 ["x"]'
      ],
      answer: 1,
      explain:
        'b.x 는 본인에게 없어 [[Prototype]] 인 a 로 올라가 1을 찾는다. b.y 는 본인 소유라 2. Object.keys 는 "본인 소유의 열거 가능 속성" 만 반환하므로 ["y"] 다.'
    },
    {
      id: 'q2',
      kind: 'choice',
      prompt: 'F.prototype 과 obj.__proto__ 의 관계로 옳은 것은?',
      choices: [
        '같은 대상을 가리키는 두 표기법이다',
        'F.prototype 은 new F() 로 만든 인스턴스의 __proto__ 가 된다',
        'obj.__proto__ 는 obj 가 생성자 함수일 때만 존재한다',
        'F.prototype 은 함수 F 자신의 __proto__ 다'
      ],
      answer: 1,
      explain:
        'F.prototype 은 함수 객체의 속성으로, new F() 로 만든 인스턴스의 체인 조상이 된다. 즉 (new F()).__proto__ === F.prototype. 둘은 같은 것이 아니라 "한쪽이 다른 쪽을 결정" 하는 관계다.'
    },
    {
      id: 'q3',
      kind: 'output',
      prompt: '다음 코드의 출력은?',
      code: `class A { hi() { return 'A'; } }
class B extends A { hi() { return 'B:' + super.hi(); } }
const b = new B();
console.log(b.hi(), Object.getPrototypeOf(B.prototype) === A.prototype);`,
      choices: [
        'B:A true',
        'A true',
        'B:A false',
        'B false'
      ],
      answer: 0,
      explain:
        'extends 로 B.prototype 의 [[Prototype]] 이 A.prototype 이 된다. super.hi() 는 그 체인을 타고 A 의 hi 를 부른다. 따라서 "B:A" 와 true.'
    },
    {
      id: 'q4',
      kind: 'choice',
      prompt: 'instanceof 연산자가 하는 일은?',
      choices: [
        '좌측 값이 우측 생성자가 만든 것인지 타입을 체크한다',
        '좌측 값의 프로토타입 체인에 우측 함수의 prototype 이 있는지 확인한다',
        '좌측 객체의 생성자 이름과 우측 함수 이름이 같은지 비교한다',
        '좌측 값의 typeof 결과를 우측과 비교한다'
      ],
      answer: 1,
      explain:
        'instanceof 는 "좌측 객체의 [[Prototype]] 체인 어디엔가 우측 함수의 prototype 이 존재하는가" 를 검사한다. 그래서 상속 체인 위의 모든 클래스에 대해 true 가 나올 수 있다.'
    }
  ]
};
