export interface ChapterMeta {
  track: 'js' | 'node' | 'svelte';
  slug: string;
  number: string;
  title: string;
  blurb: string;
  status: 'draft' | 'ready';
  hasQuiz: boolean;
}

export interface TrackMeta {
  code: 'JS' | 'ND' | 'SV';
  slug: 'js' | 'node' | 'svelte';
  name: string;
  intro: string;
}

export const TRACKS: Record<string, TrackMeta> = {
  js: {
    code: 'JS',
    slug: 'js',
    name: 'JavaScript',
    intro:
      'ECMAScript 언어와 런타임이 실제로 수행하는 단계를 그림과 짧은 코드로 되짚는다. 각 챕터 끝에는 개념을 확인하는 짧은 퀴즈가 있다.'
  },
  node: {
    code: 'ND',
    slug: 'node',
    name: 'Node.js',
    intro:
      '서버 런타임으로서의 Node. 브라우저와 공유하는 것과 다른 것, 그리고 Node만의 모델을 정리한다.'
  },
  svelte: {
    code: 'SV',
    slug: 'svelte',
    name: 'Svelte',
    intro: '런타임을 덜 쓰는 프레임워크. 컴파일러가 바꿔 쓰는 부분과 런타임에 남는 부분을 분리해서 본다.'
  }
};

export const CHAPTERS: ChapterMeta[] = [
  // JS
  { track: 'js', slug: 'event-loop',  number: 'CH. 01', title: '이벤트 루프와 태스크 큐',   blurb: '싱글 스레드 JS가 어떻게 "동시에 여러 일을 하는 것처럼" 보이는지. 콜 스택, 태스크 큐, 마이크로태스크 큐의 관계.', status: 'ready', hasQuiz: true },
  { track: 'js', slug: 'closures',    number: 'CH. 02', title: '스코프와 클로저',            blurb: '함수가 선언된 환경을 기억하는 메커니즘. 렉시컬 스코프가 어떻게 클로저를 만드는지.',                  status: 'ready', hasQuiz: true },
  { track: 'js', slug: 'prototypes',  number: 'CH. 03', title: '프로토타입과 상속',          blurb: 'JS의 객체 지향은 클래스가 아니라 체인이다. [[Prototype]] 링크의 정체.',                              status: 'ready', hasQuiz: true },
  { track: 'js', slug: 'promises',    number: 'CH. 04', title: '프로미스와 async/await',     blurb: '비동기를 값으로 다루는 법. 상태 기계로서의 Promise, 그리고 async 함수의 변환.',                       status: 'ready', hasQuiz: true },

  // Node
  { track: 'node', slug: 'runtime', number: 'CH. 01', title: 'Node 런타임의 구조',      blurb: 'V8, libuv, C++ 바인딩. "브라우저가 아닌 곳에서의 JS" 가 실제로 어떻게 조립되어 있는지.', status: 'ready', hasQuiz: true },
  { track: 'node', slug: 'modules', number: 'CH. 02', title: 'CommonJS와 ES 모듈',      blurb: 'require 와 import 의 차이, 해석 알고리즘, package.json 의 type 필드가 결정하는 것.',    status: 'ready', hasQuiz: true },
  { track: 'node', slug: 'streams', number: 'CH. 03', title: '스트림과 백프레셔',      blurb: '대량 데이터를 적은 메모리로 흘려보내는 추상. Readable / Writable / Transform 의 설계.', status: 'ready', hasQuiz: true },

  // Svelte
  { track: 'svelte', slug: 'reactivity',  number: 'CH. 01', title: '반응성과 런즈(runes)',        blurb: 'Svelte 5 가 컴파일 타임에 반응성 그래프를 만드는 방식. $state, $derived, $effect 의 실제 동작.', status: 'ready', hasQuiz: true },
  { track: 'svelte', slug: 'components',  number: 'CH. 02', title: '컴포넌트와 props / 슬롯',      blurb: '부모-자식 경계를 어떻게 설계할 것인가. children snippet, 이벤트, 바인딩.',                       status: 'ready', hasQuiz: true },
  { track: 'svelte', slug: 'kit-routing', number: 'CH. 03', title: 'SvelteKit 라우팅과 로드',      blurb: '파일 기반 라우팅, +page / +layout / load, 서버/클라이언트 경계.',                                status: 'ready', hasQuiz: true }
];

export function chaptersOf(track: string): ChapterMeta[] {
  return CHAPTERS.filter((c) => c.track === track);
}

export function chapterId(c: ChapterMeta): string {
  return `${c.track}/${c.slug}`;
}

export function chapterUrl(c: ChapterMeta): string {
  return `/${c.track}/${c.slug}`;
}

export function quizUrl(c: ChapterMeta): string {
  return `/${c.track}/${c.slug}/quiz`;
}
