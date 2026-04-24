<script lang="ts">
  import Chapter from '$lib/layouts/chapter.svelte';
  import Figure from '$lib/components/Figure.svelte';
  import Callout from '$lib/components/Callout.svelte';
  import CodePlayground from '$lib/components/CodePlayground.svelte';
  import { markChapterRead } from '$lib/stores/progress';
  import { onMount } from 'svelte';

  onMount(() => markChapterRead('js/prototypes'));

  const chainCode = `const animal = {
  breathe() { console.log('breathe'); }
};

const dog = Object.create(animal);
dog.bark = function () { console.log('woof'); };

const rex = Object.create(dog);
rex.name = 'Rex';

rex.bark();    // woof      ← dog 에서 찾음
rex.breathe(); // breathe   ← animal 까지 타고 올라가서 찾음
console.log(Object.getPrototypeOf(rex) === dog); // true`;

  const classCode = `// class 는 문법 설탕. 내부적으로 프로토타입 체인을 구성한다.
class Animal {
  constructor(name) { this.name = name; }
  breathe() { return this.name + ' breathes'; }
}
class Dog extends Animal {
  bark() { return this.name + ' barks'; }
}

const rex = new Dog('Rex');
console.log(rex.bark());
console.log(rex.breathe());

// 증명: 메서드는 prototype 위에 산다.
console.log(Object.getPrototypeOf(rex) === Dog.prototype);     // true
console.log(Object.getPrototypeOf(Dog.prototype) === Animal.prototype); // true`;
</script>

<Chapter title="프로토타입과 상속" track="JS · CH. 03">
  <div class="prose">
    <p>
      JS 에는 <em>클래스 기반 상속</em> 이 없다. 대신 모든 객체에는
      <strong>[[Prototype]]</strong> 이라는 숨은 링크가 하나 달려 있어, 다른 객체를 가리킨다.
      속성을 찾을 때 본인에게 없으면 이 링크를 타고 올라간다 &mdash; 이것이
      <strong>프로토타입 체인</strong>.
    </p>

    <h2>체인이 어떻게 만들어지나</h2>
    <ul>
      <li><code>Object.create(p)</code> — 새 객체의 [[Prototype]] 을 <code>p</code> 로 설정.</li>
      <li><code>&#123;&#125;</code> 리터럴 — [[Prototype]] 이 <code>Object.prototype</code>.</li>
      <li><code>new F()</code> — 생성된 객체의 [[Prototype]] 이 <code>F.prototype</code>.</li>
      <li><code>class B extends A</code> — <code>B.prototype</code> 의 [[Prototype]] 을 <code>A.prototype</code> 으로.</li>
    </ul>

    <Callout kind="warn" title="prototype 과 __proto__ 를 헷갈리지 말자">
      <p>
        <code>F.prototype</code> 은 <strong>함수 객체의 속성</strong>. <code>new F()</code> 로 만든 인스턴스의 체인 조상이 된다.
        <code>obj.__proto__</code> (= <code>Object.getPrototypeOf(obj)</code>) 는 <strong>그 객체 자신의</strong> 체인 조상이다.
        이름이 비슷해 보여도 역할이 다르다.
      </p>
    </Callout>

    <h2>Object.create 로 체인 직접 만들기</h2>
    <CodePlayground code={chainCode} title="prototype chain" height={260} />

    <h2>class 는 문법 설탕</h2>
    <p>ES2015 의 <code>class</code> 는 이 체인 메커니즘 위에 얹은 편의 문법이다.</p>
    <CodePlayground code={classCode} title="class === prototype" height={280} />
  </div>

  <Figure label="FIG" number="01" caption="rex → dog → animal → Object.prototype → null 로 이어지는 체인">
    <svg viewBox="0 0 360 340" aria-hidden="true">
      <defs>
        <pattern id="gridPT" width="10" height="10" patternUnits="userSpaceOnUse">
          <path d="M 10 0 L 0 0 0 10" fill="none" stroke="#D8D5C6" stroke-width="0.5"/>
        </pattern>
        <marker id="arrPT" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
          <path d="M 0 0 L 8 4 L 0 8 z" fill="#2B4BFF"/>
        </marker>
      </defs>
      <rect width="360" height="340" fill="url(#gridPT)"/>

      <g stroke="#2B4BFF" stroke-width="1.2" fill="#FAFAF5">
        <rect x="100" y="20" width="160" height="50"/>
        <text x="180" y="40" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" fill="#111">rex</text>
        <text x="180" y="58" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9" fill="#6b6a63">&#123; name: 'Rex' &#125;</text>

        <rect x="100" y="110" width="160" height="50"/>
        <text x="180" y="130" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" fill="#111">dog</text>
        <text x="180" y="148" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9" fill="#6b6a63">&#123; bark &#125;</text>

        <rect x="100" y="200" width="160" height="50"/>
        <text x="180" y="220" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" fill="#111">animal</text>
        <text x="180" y="238" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9" fill="#6b6a63">&#123; breathe &#125;</text>

        <rect x="100" y="290" width="160" height="40"/>
        <text x="180" y="314" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9" fill="#6b6a63">Object.prototype → null</text>
      </g>

      <g stroke="#2B4BFF" stroke-width="1.2" fill="none">
        <path d="M 180 70 L 180 110" marker-end="url(#arrPT)"/>
        <path d="M 180 160 L 180 200" marker-end="url(#arrPT)"/>
        <path d="M 180 250 L 180 290" marker-end="url(#arrPT)"/>
      </g>
      <text x="265" y="95" font-family="IBM Plex Mono, monospace" font-size="8" fill="#2B4BFF">[[Prototype]]</text>
    </svg>
  </Figure>

  <div class="full cta">
    <a class="cta__btn" href="/js/prototypes/quiz">확인 퀴즈 풀기 →</a>
  </div>
</Chapter>

<style>
  .prose :global(strong) { font-weight: 700; }
  .prose :global(em) { font-style: italic; color: var(--accent); }
  .cta { margin-top: var(--space-6); padding-top: var(--space-5); border-top: 1px solid var(--rule); }
  .cta__btn {
    display: inline-block;
    padding: var(--space-3) var(--space-5);
    border: 1px solid var(--accent);
    color: var(--accent);
    font-family: var(--font-mono);
    font-size: var(--fs-sm);
  }
  .cta__btn:hover { background: var(--accent); color: var(--bg); }
</style>
