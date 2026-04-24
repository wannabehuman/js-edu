import type { Quiz } from '$lib/quiz/types';

export const nodeStreamsQuiz: Quiz = {
  id: 'node/streams',
  title: '스트림과 백프레셔 확인 문항',
  track: 'ND · CH. 03',
  chapter: 'streams',
  questions: [
    {
      id: 'q1',
      kind: 'choice',
      prompt: 'Node 스트림의 네 종류가 아닌 것은?',
      choices: ['Readable', 'Writable', 'Duplex', 'Immutable'],
      answer: 3,
      explain:
        '네 종류는 Readable, Writable, Duplex, Transform. Immutable 은 없다.'
    },
    {
      id: 'q2',
      kind: 'choice',
      prompt: 'writable.write(chunk) 가 false 를 반환했을 때 바람직한 동작은?',
      choices: [
        '무시하고 계속 write 를 호출한다',
        '쓰기 전에 다시 시도한다',
        '데이터 송신을 멈추고 "drain" 이벤트를 기다린다',
        'end() 를 호출해 스트림을 닫는다'
      ],
      answer: 2,
      explain:
        'false 는 "내부 버퍼가 임계치를 넘었다, 잠시 쉬어달라" 는 신호다. "drain" 이벤트가 날아올 때까지 write 를 멈추는 것이 백프레셔를 존중하는 방식이다.'
    },
    {
      id: 'q3',
      kind: 'choice',
      prompt: 'src.pipe(dst) 와 stream.pipeline 의 차이로 옳은 것은?',
      choices: [
        'pipeline 은 에러 발생 시 중간 스트림들의 정리를 보장한다',
        'pipe 가 더 성능이 좋다',
        'pipeline 은 네트워크 전용이다',
        '차이가 없다; pipe 는 pipeline 의 별칭이다'
      ],
      answer: 0,
      explain:
        'pipe 만으로는 중간 단계에서 터졌을 때 정리가 까다롭다. pipeline(또는 Promise 버전)은 어느 단계에서 에러가 나든 나머지 스트림을 정리하고 에러를 통일된 경로로 전달한다.'
    },
    {
      id: 'q4',
      kind: 'choice',
      prompt: 'Transform 스트림이 하는 일은?',
      choices: [
        '읽기만 하는 스트림',
        '쓰기만 하는 스트림',
        '입력을 변환해서 출력으로 내보내는 Duplex',
        '양쪽 방향으로 독립적으로 읽고 쓰는 Duplex'
      ],
      answer: 2,
      explain:
        'Transform 은 Duplex 의 특수형이다. 입력을 받아 변환한 결과를 출력으로 내보낸다. 예: createGzip, createCipheriv. 양쪽이 독립적으로 움직이는 일반 Duplex 와 구분된다.'
    }
  ]
};
