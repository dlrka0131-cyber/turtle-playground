// 거북이 코딩 놀이터 — 차시별로 새로 넣거나 바꾼 내용
// lesson.js 가 이 파일을 읽어서 각 차시의 원래 미션 목록에 끼워 넣거나 통째로 다시 짠다.
// 번호는 모두 "원래 차시 파일의 미션 순서(0부터)"다. 화면에 보이는 미션 번호와 다르다.
//
//   rebuild   b => [...]  원래 미션 배열 b 를 받아 새 목록을 돌려준다 (차시 흐름을 통째로 다시 짤 때. 1차시)
//   insert    [[번호, 미션]]  그 원래 미션 "바로 앞"에 끼워 넣는다
//   challenge 도전 미션. 마지막 자유 미션 바로 앞에 들어간다
//   review    복습 미션. 미리보기 바로 다음에 들어간다
//   clues     { 번호: 글 }  원래 미션의 1단계 "생각 힌트" (정답 힌트는 원래 hint 를 쓴다)
//   talk      { 번호: 글 }  원래 미션의 설명을 바꾼다 (설명이 정답을 그대로 말해 주던 곳)
//   recall    { 번호: [[원래 줄, 새 줄]] }  원래 미션의 한 줄을 다른 줄로 바꾼다
//   showPrep  true 면 거북이 데려오기 3줄을 접지 않고 펼쳐서 보여 준다
//
// 미션 종류(kind): 없음 = 코드 카드(따라 쓰기 type · 직접 쓰기 write · 빈칸 blank)
//   goal   흐린 목표 그림과 같은 그림이 나오면 통과 (고치기·바꾸기·조립하기·빈 화면에서 만들기)
//   pick   한글 설명을 보고 알맞은 코드를 순서대로 골라 넣는다
//   order  섞인 줄을 ▲▼ 로 옮겨 순서를 맞춘다
// 객관식은 쓰지 않는다. (찍게 되기 때문)

(function () {
  const P = { prep: true };
  const G = (given, note) => ({ given, note });
  const B = (blank, answers, note) => ({ blank, answers, note });
  const BOX = (...box) => ({ box });
  const START = G('t.penup(); t.goto(-250, 0); t.pendown()');
  const SQUARE = [G('def square():'), BOX(G('for i in range(4):'), BOX(G('t.forward(100)'), G('t.left(90)')))];
  const NEW_TURTLE = '🐢 새 거북이를 만드는 주문이에요. <b>"거북이"</b>를 영어로 쓰되, <b>첫 글자만 큰 글자</b>로 써요!';
  const DOWN_KEY = '🧭 방향 숫자는 오른쪽 0, 위 90, 왼쪽 180 … <b>90씩 커져요.</b> 아래는?<br>⌨️ 키 이름은 Up(위)의 <b>반대말</b>이고, 첫 글자는 큰 글자예요.';

  window.LESSON_EXTRAS = {
    1: {
      clues: {
        7: '🔺 세모는 변이 3개예요. 한 바퀴(360)를 변의 수로 나눠 보세요. <b>360 ÷ 3 = ?</b>',
        8: '⭐ 뾰족한 끝이 5개! 도는 숫자는 세모(120)보다 커요. <b>140과 150 사이</b>에서 찾아보세요.',
        9: '⬡ 육각형은 변이 6개예요. <b>360 ÷ 6 = ?</b>',
      },
    },
    2: {
      review: {
        title: '네모 그리기',
        talk: '지난 시간에 네모를 그렸죠? 네모는 <b>몇 번</b> 반복하고, <b>어떤 단어</b>로 왼쪽으로 돌았나요?',
        lines: [P, B('for i in range(@):', ['4'], '몇 번?'), BOX(G('t.forward(100)'), B('t.@(90)', ['left'], '왼쪽으로 돌기'))],
        clue: '⬜ 네모는 변이 몇 개죠? 그만큼 반복해요.<br>↩️ "왼쪽"은 영어로 <b>l</b> 로 시작하는 4글자예요.',
      },
    },
    3: {
      review: {
        title: '색칠하기',
        talk: '지난 시간에 배운 <b>색칠 시작</b>과 <b>색칠 끝</b>을 기억하나요? 빨간 동그라미를 칠해 보세요.',
        lines: [P, G('t.color("red")'), B('t.@()', ['begin_fill'], '색칠 시작!'), G('t.circle(60)'), B('t.@()', ['end_fill'], '색칠 끝!')],
      },
    },
    4: {
      review: {
        title: '펜 들고 내리기',
        talk: '가운데가 <b>끊어진 선</b>을 그려요. 지난 시간에 배운 펜 <b>들기</b>와 <b>내리기</b>를 기억해 보세요!',
        lines: [P, START, G('t.forward(100)'), B('t.@()', ['penup'], '펜 들기'), G('t.forward(100)'), B('t.@()', ['pendown'], '펜 내리기'), G('t.forward(100)')],
      },
    },
    5: {
      review: {
        title: '나만의 명령',
        talk: '지난 시간에 <b>새 명령을 만드는 단어</b>와 <b>명령을 부르는 방법</b>을 배웠어요. 기억해서 채워 보세요!',
        lines: [P, B('@ square():', ['def'], '"square" 명령 만들기'), BOX(G('for i in range(4):'), BOX(G('t.forward(100)'), G('t.left(90)'))), B('@()', ['square'], '네모 명령 실행!')],
      },
      clues: {
        4: '🌸 한 번에 45씩 돌아요. 45를 <b>몇 번</b> 더해야 한 바퀴 360이 될까요?',
        5: '🌼 한 바퀴는 360이에요. <b>360 ÷ 12 = ?</b>',
      },
    },
    6: {
      review: {
        title: '네모로 꽃 피우기',
        talk: '네모를 <b>8번</b> 그려서 꽃을 만들었죠? 8번 만에 딱 한 바퀴를 돌려면 한 번에 얼마씩 돌아야 할까요?',
        lines: [P, G('t.speed(0)'), ...SQUARE, G('for i in range(8):'), BOX(G('square()'), B('t.left(@)', ['45'], '얼마나 돌까?'))],
        clue: '🌸 한 바퀴는 360이에요. <b>360 ÷ 8 = ?</b>',
      },
      talk: {
        5: '이번엔 <b>아래로</b> 가요. 위 명령을 보고 빈칸 2개를 채워 보세요.<br>방향 숫자 실험에서 <b>아래쪽</b>은 몇이었죠? 키 이름은 Up 의 <b>반대말</b>이에요.',
      },
      clues: { 5: DOWN_KEY },
      challenge: {
        title: '왼쪽으로 가는 명령 ⬅️',
        talk: '<b>← 키</b>를 누르면 왼쪽으로 가게 만들어요.<br>왼쪽 방향 숫자, 키와 명령을 <b>연결하는 단어</b>, 키 이름까지 스스로!',
        lines: [P, G('def go_left():'), BOX(B('t.setheading(@)', ['180'], '왼쪽을 봐!'), G('t.forward(50)')), B('turtle.@(go_left, "@")', ['onkey', 'Left'], '← 키 → go_left'), G('turtle.listen()')],
        clue: '🧭 방향 숫자: 오른쪽 0, 위 90, <b>왼쪽은?</b>, 아래 270<br>🔗 연결하는 단어는 <b>on</b> 으로 시작해요. 키 이름은 "왼쪽"의 영어, 첫 글자는 큰 글자!',
      },
    },
    7: {
      review: {
        title: '키와 명령 연결하기',
        talk: '지난 시간에 ↑ 키와 명령을 <b>연결</b>하고, 마지막에 <b>귀를 열었죠?</b> 두 단어를 기억해 보세요!',
        lines: [P, G('def go_up():'), BOX(G('t.setheading(90)'), G('t.forward(50)')), B('turtle.@(go_up, "Up")', ['onkey'], '↑ 키를 누르면 go_up!'), B('turtle.@()', ['listen'], '귀 열기!')],
      },
      clues: {
        2: '⬇️ 위 빈칸: 펜 들기는 penup 이었죠? 내리기는 <b>pen</b> 뒤에 "아래"라는 영어가 붙어요.<br>⌨️ 아래 빈칸: 설명에 나온 <b>키 이름 한 글자!</b>',
        3: '🧽 위 빈칸: "지우기"는 <b>c</b> 로 시작하는 5글자예요. 📒 단어장을 열어 보세요.<br>⌨️ 아래 빈칸: 설명에 나온 <b>키 이름 한 글자!</b>',
      },
      challenge: {
        title: '굵은 펜 키 🖍️',
        talk: '<b>b 키</b>를 누르면 펜이 굵어지게 만들어요.<br>펜 굵기를 바꾸는 단어는 <b>2차시</b>에서 배웠어요. 키를 연결하는 단어도 떠올려 보세요!',
        base: 1,
        edits: [
          ['def pen_up():', G('def big_pen():')],
          ['t.penup()', B('t.@(10)', ['pensize'], '펜 굵기 10')],
          ['turtle.onkey(pen_up, "u")', B('turtle.@(big_pen, "b")', ['onkey'], 'b 키 → 굵은 펜')],
        ],
        clue: '🖍️ 굵기 단어는 <b>pen</b> 으로 시작하고 "크기(size)"가 붙어요.<br>🔗 연결하는 단어는 <b>on</b> 으로 시작해요.',
      },
    },
    8: {
      review: {
        title: '지우개 키',
        talk: '선을 그린 뒤 <b>c 키</b>로 지울 수 있게 해요. <b>지우기</b> 단어와 <b>귀 열기</b> 단어를 기억해 보세요!',
        lines: [P, G('t.forward(150)'), G('def erase():'), BOX(B('t.@()', ['clear'], '그림 지우기')), G('turtle.onkey(erase, "c")'), B('turtle.@()', ['listen'], '귀 열기!')],
      },
      challenge: {
        title: '도장 20번 찍기 🐾',
        talk: '아무 데나 도장을 <b>20번</b> 찍어요.<br>숫자를 <b>뽑는 단어</b>와, 뽑은 자리로 <b>가는 단어</b>를 스스로 써 보세요!',
        lines: [P, G('import random'), G('t.penup()'), B('for i in range(@):', ['20'], '몇 번?'),
          BOX(B('x = random.@(-250, 250)', ['randint'], '가로 숫자 뽑기'), G('y = random.randint(-150, 150)'), B('t.@(x, y)', ['goto'], '그 자리로 가!'), G('t.stamp()'))],
      },
    },
    9: {
      review: {
        title: '랜덤 도장',
        talk: '주사위로 가로 자리를 뽑아 도장을 찍었죠? <b>숫자 뽑기</b> 단어와 <b>도장 찍기</b> 단어를 기억해 보세요!',
        lines: [P, G('import random'), G('t.penup()'), B('x = random.@(-200, 200)', ['randint'], '숫자 뽑아서 x 상자에'), G('t.goto(x, 0)'), B('t.@()', ['stamp'], '도장 쾅!')],
      },
      challenge: {
        title: '클릭하면 동그라미 ⭕',
        talk: '클릭한 곳에 <b>동그라미</b>가 그려지는 마법을 만들어요.<br>클릭한 자리로 <b>가는 단어</b>와, 클릭과 마법을 <b>연결하는 단어</b>를 써 보세요!',
        lines: [P, G('t.color("purple")'), G('def magic(x, y):'), BOX(G('t.penup()'), B('t.@(x, y)', ['goto'], '클릭한 자리로!'), G('t.pendown()'), G('t.circle(20)')), B('turtle.@(magic)', ['onscreenclick'], '클릭하면 magic!')],
      },
    },
    10: {
      review: {
        title: '마우스 마법',
        talk: '클릭한 곳에 도장을 찍는 마법이에요. <b>도장 단어</b>와, 클릭했을 때 부를 <b>명령 이름</b>을 채워 보세요!',
        lines: [P, G('t.penup()'), G('def magic(x, y):'), BOX(G('t.goto(x, y)'), B('t.@()', ['stamp'], '도장 쾅!')), B('turtle.onscreenclick(@)', ['magic'], '클릭하면 어떤 명령?')],
      },
      challenge: {
        title: '상자 이름으로 그리기 📦',
        talk: '이번엔 숫자를 쓰면 안 돼요! 빈칸 2개에 <b>상자 이름</b>을 써서, 맨 윗줄 숫자만 바꾸면 도형이 바뀌게 만들어요.',
        lines: [P, G('t.color("red")'), G('n = 6', 'n 상자에 6 넣기'), B('for i in range(@):', ['n'], '상자 속 숫자만큼 반복'), BOX(G('t.forward(80)'), B('t.left(360 / @)', ['n'], '360 ÷ 상자 속 숫자'))],
        clue: '📦 맨 윗줄을 보세요. 숫자 6이 들어 있는 <b>상자의 이름</b>은 무엇인가요? 그 글자를 그대로 써요.',
      },
    },
    11: {
      review: {
        title: '몇 각형?',
        talk: '<b>n</b> 상자의 숫자만큼 변이 있는 도형을 그려요. 도는 숫자는 <b>한 바퀴</b>를 n 으로 나눈 거였죠?',
        lines: [P, G('n = 8'), G('for i in range(n):'), BOX(G('t.forward(60)'), B('t.left(@ / n)', ['360'], '한 바퀴 ÷ n'))],
        clue: '🔄 빙글 한 바퀴는 몇이었죠? 1차시부터 계속 나눴던 그 숫자예요!',
      },
      clues: { 5: '➖ 더하기(+)의 반대 기호예요. 키보드 숫자 0 바로 옆에 있어요.' },
      challenge: {
        title: '세모 달팽이 🔺🌀',
        talk: '이번엔 <b>세모 모양</b>으로 커지는 달팽이예요.<br>걷는 길이는 <b>상자 이름</b>으로, 도는 숫자는 <b>세모</b>에 맞게 써 보세요!',
        lines: [P, G('t.speed(0)'), G('size = 10'), G('for i in range(40):'), BOX(B('t.forward(@)', ['size'], '상자 속 숫자만큼'), B('t.left(@)', ['120'], '세모는 얼마나 돌까?'), G('size = size + 6'))],
        clue: '📦 첫 빈칸은 숫자가 아니라 <b>상자 이름</b>이에요.<br>🔺 둘째 빈칸: <b>360 ÷ 3 = ?</b>',
      },
    },
    12: {
      review: {
        title: '커지는 달팽이',
        talk: '<b>size</b> 상자의 숫자를 점점 키워서 달팽이를 그렸죠? 빈칸 2개를 채워 보세요.',
        lines: [P, G('t.speed(0)'), G('size = 20'), G('for i in range(20):'), BOX(B('t.forward(@)', ['size'], '상자 속 숫자만큼'), G('t.left(90)'), B('size = size @ 10', ['+'], '숫자 키우기'))],
        clue: '📦 첫 빈칸은 <b>상자 이름</b>이에요.<br>➕ 둘째 빈칸은 숫자를 <b>키우는 기호</b> 한 글자!',
      },
      clues: {
        4: '🎫 반복 줄 <b>for i in range(3)</b> 을 보세요. 0, 1, 2 로 바뀌는 글자가 무엇이죠?',
        5: '🚂 colors 기차 안의 색깔 낱말을 하나씩 세어 보세요.',
      },
      challenge: {
        title: '4칸 기차 🚃',
        talk: '색깔이 <b>4칸</b>인 기차예요. 몇 번 반복할지, 그리고 색을 꺼낼 <b>기차 이름</b>을 스스로 써 보세요!',
        lines: [P, START, G('colors = ["red", "gold", "green", "blue"]'), B('for i in range(@):', ['4'], '몇 번?'),
          BOX(B('t.color(@[i])', ['colors'], '기차의 i번 칸 색'), G('t.begin_fill()'), G('t.circle(30)'), G('t.end_fill()'), G('t.penup()'), G('t.forward(80)'), G('t.pendown()'))],
        clue: '🚃 첫 빈칸: 기차 칸을 세어 보세요.<br>🚂 둘째 빈칸: 위에서 만든 <b>기차의 이름</b>이에요. (= 기호 왼쪽을 보세요)',
      },
    },
    13: {
      review: {
        title: '색깔 기차',
        talk: '기차에서 <b>blue</b> 를 꺼내 파란 동그라미를 그려요. blue 는 <b>몇 번 칸</b>일까요? (번호는 어디서부터 셌죠?)',
        lines: [P, G('colors = ["red", "green", "blue"]'), B('t.color(colors[@])', ['2'], '몇 번 칸?'), G('t.begin_fill()'), G('t.circle(60)'), G('t.end_fill()')],
        clue: '🚂 칸 번호는 1이 아니라 <b>0부터</b> 세요! red 가 0번이에요.',
      },
      clues: { 5: '🔄 칸이 3개일 때는 <b>% 3</b> 이었어요. 칸이 2개면?' },
      challenge: {
        title: '4색 구슬 12개 📿',
        talk: '색깔 <b>4가지</b>가 돌고 도는 구슬 줄이에요.<br><b>나머지 기호</b>와 <b>나누는 수</b>를 스스로 써 보세요!',
        lines: [P, START, G('colors = ["red", "gold", "green", "blue"]'), G('for i in range(12):'),
          BOX(B('t.color(colors[i @ @])', ['%', '4'], '돌고 도는 번호의 색'), G('t.begin_fill()'), G('t.circle(15)'), G('t.end_fill()'), G('t.penup()'), G('t.forward(40)'), G('t.pendown()'))],
        clue: '🍬 첫 빈칸은 <b>나머지</b>를 구하는 기호예요. (숫자 5 키와 같이 있어요)<br>🔢 둘째 빈칸은 <b>기차의 칸 수</b>예요.',
      },
    },
    14: {
      review: {
        title: '돌고 도는 번호',
        talk: '<b>0 1 0 1 0 1</b> 이 나오게 하려면 몇으로 나눈 나머지를 써야 할까요?',
        lines: [G('for i in range(6):'), BOX(B('print(i % @)', ['2'], '나누는 수'))],
        clue: '🔄 나오는 숫자가 0, 1 <b>두 가지</b>예요. 3으로 나누면 0, 1, 2 세 가지가 나왔죠?',
      },
      clues: { 6: '🌸 첫 빈칸은 <b>잎사귀 수</b>예요. 둘째 빈칸은 <b>360 ÷ 잎사귀 수</b>!' },
      challenge: {
        title: '잎사귀 6장 🍀',
        talk: '잎사귀가 <b>6장</b>인 꽃이에요.<br>바깥 반복, 안쪽 반복(잎사귀 한 장), 다음 잎 자리로 도는 숫자까지 모두 스스로!',
        lines: [P, G('t.speed(0)'), G('t.color("purple")'), B('for i in range(@):', ['6'], '잎사귀 몇 장?'),
          BOX(B('for j in range(@):', ['2'], '조각 몇 개가 잎사귀 한 장?'), BOX(G('t.circle(100, 90)'), G('t.left(90)')), B('t.left(@)', ['60'], '다음 잎 자리로'))],
        clue: '🍃 잎사귀 한 장은 동그라미 조각 <b>2개</b>로 만들었어요.<br>🔄 다음 잎 자리로 도는 숫자는 <b>360 ÷ 잎사귀 수</b>예요.',
      },
    },
    15: {
      review: {
        title: '잎사귀 한 장',
        talk: '동그라미 조각 <b>2개</b>로 잎사귀 한 장을 만들었죠? 반복 횟수와 조각의 각도를 채워 보세요.',
        lines: [P, G('t.speed(0)'), G('t.color("green")'), G('t.begin_fill()'), B('for j in range(@):', ['2'], '조각 몇 개?'), BOX(B('t.circle(100, @)', ['90'], '1/4 조각'), G('t.left(90)')), G('t.end_fill()')],
        clue: '🍕 동그라미 한 바퀴는 360이에요. 1/4 조각은 <b>360 ÷ 4 = ?</b>',
      },
      clues: { 5: '📖 설명을 다시 읽어 보세요. 숫자가 나와 있어요! (10칸 × <b>?</b>번 = 400칸)' },
      challenge: {
        title: '벽 지킴이 완성하기 🧱',
        talk: '벽에 닿으면 돌아오는 코드를 <b>처음부터</b> 완성해요.<br>"만약에", "보다 크면", 그리고 뒤로 도는 숫자까지 스스로!',
        base: 5,
        edits: [
          ['for i in range(@):', G('for i in range(40):')],
          ['if t.xcor() > 120:', B('@ t.xcor() @ 120:', ['if', '>'], '만약에 120보다 크면')],
          ['t.right(180)', B('t.right(@)', ['180'], '뒤로 돌기!')],
        ],
        clue: '🤔 "만약에"는 영어로 <b>2글자</b>예요. "보다 크다"는 <b>기호 한 글자</b>!<br>🔄 뒤로 돌기는 <b>반 바퀴</b>예요. 360의 절반은?',
      },
    },
    16: {
      review: {
        title: '만약에',
        talk: '거북이가 150만큼 갔어요. 가로 위치가 120보다 크면 "벽이다!"라고 말하게 해요. <b>"만약에"</b>는 영어로 뭐였죠?',
        lines: [P, G('t.forward(150)'), B('@ t.xcor() > 120:', ['if'], '만약에 120보다 크면'), BOX(G('print("벽이다!")'))],
      },
      clues: {
        3: '⬇️ 위쪽 벽이 90이에요. 아래쪽 벽은 같은 숫자에 <b>마이너스(-)</b>를 붙여요.',
        5: '🧱 오른쪽 벽 150 ↔ 왼쪽 벽은? 위쪽 벽 90 ↔ 아래쪽 벽은? <b>마이너스(-)</b>를 붙여요.',
      },
      challenge: {
        title: '위·아래 벽 스스로 지키기 ↕️',
        talk: '위·아래로 왔다 갔다 하는 코드를 완성해요.<br><b>세로 위치</b>를 알려 주는 단어, <b>"아니면 만약에"</b>, 아래쪽 벽 숫자까지 스스로!',
        base: 3,
        edits: [
          ['if t.ycor() > 90:', B('if t.@() > 90:', ['ycor'], '세로 위치가 90보다 크면')],
          ['elif t.ycor() < @:', B('@ t.ycor() < @:', ['elif', '-90'], '아니면 만약에 아래쪽 벽이면')],
        ],
        clue: '↕️ 가로 위치는 xcor, <b>세로 위치</b>는 x 대신 다른 글자예요.<br>🙅 "아니면 만약에"는 <b>el</b> 로 시작하는 4글자! 아래쪽 벽은 90에 마이너스를 붙여요.',
      },
    },
    17: {
      review: {
        title: '아니면 만약에',
        talk: '오른쪽 벽(100)과 왼쪽 벽(-100) 사이를 왔다 갔다 해요. <b>"아니면 만약에"</b>는 영어로 뭐였죠?',
        lines: [P, G('t.speed(0)'), G('for i in range(60):'), BOX(G('t.forward(10)'), G('if t.xcor() > 100:'), BOX(G('t.right(180)')), B('@ t.xcor() < -100:', ['elif'], '아니면 만약에 왼쪽 벽이면'), BOX(G('t.right(180)')))],
      },
      challenge: {
        title: '재료를 넣는 네모 ⬜',
        talk: '크기를 재료로 받는 <b>square</b> 명령을 만들어요.<br>재료 칸 이름을 <b>두 군데</b>에 똑같이 쓰고, 큰 네모는 명령 이름을 써서 불러 보세요!',
        lines: [P, G('t.color("blue")'), B('def square(@):', ['size'], '재료 칸 이름'), BOX(G('for i in range(4):'), BOX(B('t.forward(@)', ['size'], '재료만큼 앞으로'), G('t.left(90)'))),
          G('square(50)', '작은 네모'), B('@(120)', ['square'], '큰 네모')],
        clue: '🥣 별 명령에서 쓴 재료 칸 이름과 같아요. "크기"라는 뜻의 영어 4글자!<br>⬜ 마지막 빈칸은 위에서 만든 <b>명령 이름</b>이에요.',
      },
    },
    18: {
      review: {
        title: '재료를 넣는 명령',
        talk: '<b>star</b> 명령은 재료(크기)를 받아요. 안쪽에서 그 재료를 쓰려면 빈칸에 무엇을 써야 할까요?',
        lines: [P, G('t.color("gold")'), G('def star(size):'), BOX(G('for i in range(5):'), BOX(B('t.forward(@)', ['size'], '재료만큼 앞으로'), G('t.left(144)'))), G('star(80)')],
        clue: '🥣 명령을 만드는 줄 <b>def star(…)</b> 의 괄호 안을 보세요. 그 이름을 그대로 써요.',
      },
      challenge: {
        title: '게임 제목 쓰기 🎮',
        talk: '화면 위쪽 한가운데에 <b>게임 제목</b>을 써요.<br>자리로 <b>가는 단어</b>, 글씨 <b>쓰는 단어</b>, <b>가운데 맞춤</b>까지 스스로!',
        lines: [P, G('t.hideturtle()'), G('t.penup()'), B('t.@(0, 50)', ['goto'], '(0, 50) 자리로!'), G('t.color("blue")'),
          B('t.@("My Game", align="@", font=("Arial", 30, "bold"))', ['write', 'center'], '가운데 맞춰 글씨 쓰기')],
      },
    },
    19: {
      review: {
        title: '글씨 쓰기',
        talk: '화면에 큰 글씨로 <b>Hello!</b> 를 써요. 글씨를 쓰는 단어를 기억해 보세요!',
        lines: [P, G('t.penup()'), G('t.goto(-100, 0)'), B('t.@("Hello!", font=("Arial", 30, "bold"))', ['write'], '글씨 쓰기')],
      },
      talk: {
        3: '점수를 올리는 줄은 <b>11차시</b>에서 배운 "상자 숫자 키우기"예요.<br>빈칸에 알맞은 <b>기호</b>를 써서 점수를 5점 올려 보세요. <code>t.clear()</code> 는 이전 글씨를 지워요.',
      },
      recall: { 3: [['score = score + 5', B('score = score @ 5', ['+'], '점수 올리기! (10 → 15)')]] },
      clues: { 3: '➕ 숫자를 <b>키우는 기호</b> 한 글자예요.' },
      challenge: {
        title: '2점씩 쌓는 점수판 🧮',
        talk: '5번 반복하면서 점수를 <b>2점씩</b> 올려요.<br>올리는 <b>기호</b>, 이전 글씨 <b>지우기</b>, 글씨 속에 넣을 <b>상자 이름</b>까지 스스로!',
        lines: [P, G('t.hideturtle()'), G('t.penup()'), G('score = 0'), G('for i in range(5):'),
          BOX(B('score = score @ 2', ['+'], '2점 올리기'), B('t.@()', ['clear'], '이전 글씨 지우기'), B('t.write(f"Score: {@}", font=("Arial", 24, "bold"))', ['score'], '점수 글씨 쓰기'))],
        clue: '🧽 "지우기"는 <b>c</b> 로 시작하는 5글자예요.<br>🔗 중괄호 { } 안에는 점수가 들어 있는 <b>상자 이름</b>을 써요.',
      },
    },
    20: {
      review: {
        title: '점수 글씨',
        talk: '점수를 5점 올려서 화면에 써요. 글씨 속 <b>{ }</b> 안에는 무엇을 넣어야 점수가 보일까요?',
        lines: [P, G('score = 10'), G('score = score + 5'), B('t.write(f"Score: {@}", font=("Arial", 24, "bold"))', ['score'], '점수 글씨 쓰기')],
        clue: '🔗 중괄호 { } 안에는 점수가 들어 있는 <b>상자 이름</b>을 써요. 맨 윗줄을 보세요!',
      },
      recall: {
        3: [['t2.goto(-150, -40)', B('t2.@(-150, -40)', ['goto'], 't2 는 아래쪽 레인 출발선')]],
        4: [['t2.forward(random.randint(1, 20))', B('t2.@(random.randint(1, 20))', ['forward'], 't2 달리기')]],
      },
      clues: { 5: '📖 설명을 다시 읽어 보세요. 몇 번 반복하라고 했죠?' },
      challenge: {
        title: '경주 코드 스스로 완성하기 🏁',
        talk: '세 마리 경주를 스스로 완성해요.<br>주사위 <b>상자 이름</b>, 둘째 <b>선수 이름</b>, 앞으로 <b>달리는 단어</b>를 채워 보세요!',
        base: 6,
        edits: [
          ['import random', B('import @', ['random'], '주사위 상자 열기')],
          ['t2.forward(random.randint(1, 12))', B('@.forward(random.randint(1, 12))', ['t2'], '둘째 선수 달리기')],
          ['t3.forward(random.@(1, 12))', B('t3.@(random.randint(1, 12))', ['forward'], 't3 달리기')],
        ],
        clue: '🎲 주사위 상자 이름은 아래 줄의 <b>…….randint</b> 앞에 있어요.<br>🐢 선수 이름은 t, <b>?</b>, t3 순서예요.',
      },
    },
    21: {
      review: {
        title: '두 번째 거북이',
        talk: '파란 거북이 <b>t2</b> 를 새로 만들어요. 거북이를 만드는 주문을 기억하나요?',
        lines: [P, G('t.color("red")'), B('t2 = turtle.@()', ['Turtle'], '두 번째 거북이!'), G('t2.shape("turtle")'), G('t2.color("blue")'), G('t2.penup()'), G('t2.goto(0, -40)')],
        clue: NEW_TURTLE,
      },
      recall: { 1: [['coin = turtle.Turtle()', B('coin = turtle.@()', ['Turtle'], '코인 만들기!')]] },
      clues: {
        1: NEW_TURTLE,
        5: '📏 앞 미션에서 "만약에 거리가 <b>?</b> 보다 작으면"의 숫자를 떠올려 보세요.',
      },
      challenge: {
        title: '코인 먹기 스스로 완성하기 🪙',
        talk: '거북이가 코인 가까이 가면 코인이 사라지게 해요.<br>"만약에", <b>거리 재는 단어</b>, <b>숨기는 단어</b>를 스스로 써 보세요!',
        base: 4,
        edits: [
          ['if t.distance(coin) < 20:', B('@ t.@(coin) < 20:', ['if', 'distance'], '만약에 거리가 20보다 작으면')],
          ['coin.hideturtle()', B('coin.@()', ['hideturtle'], '코인 숨기기')],
        ],
      },
    },
    22: {
      review: {
        title: '거리 재기',
        talk: '거북이와 코인 사이 <b>거리</b>를 재서 말해요. 거리를 재는 단어를 기억해 보세요!',
        lines: [P, G('t.penup()'), G('coin = turtle.Turtle()'), G('coin.shape("circle")'), G('coin.color("gold")'), G('coin.penup()'), G('coin.goto(100, 0)'), B('print(t.@(coin))', ['distance'], '코인까지 거리는?')],
      },
      clues: { 4: '📏 21차시에서 코인을 먹었다고 인정한 거리예요. <b>10보다 크고 30보다 작아요.</b>' },
      challenge: {
        title: '10점씩 올리기 🔟',
        talk: '<b>add</b> 명령을 한 번 부를 때마다 <b>10점</b>씩 오르게 해요. 두 번 부르면 20이 나와야 해요!<br>밖의 상자를 쓰겠다는 단어도 스스로 써 보세요.',
        base: 1,
        edits: [
          ['global score', B('@ score', ['global'], '밖의 score 를 쓸게요!')],
          ['score = score + 1', B('score = score + @', ['10'], '한 번에 몇 점?')],
        ],
      },
    },
    23: {
      review: {
        title: '명령 안에서 점수 올리기',
        talk: '명령 <b>안</b>에서 밖에 있는 score 상자를 바꾸려면, 맨 윗줄에 어떤 단어가 필요했죠?',
        lines: [G('score = 0'), G('def add():'), BOX(B('@ score', ['global'], '밖의 score 를 쓸게요!'), G('score = score + 1')), G('add()'), G('add()'), G('print(score)')],
      },
      talk: {
        4: '이제 방향키로 <b>도망쳐요!</b> 방향키 코드는 6차시에서 만든 거예요.<br>타이머 단어를 한 번 더 써 보고, 마지막에는 <b>귀 열기</b>가 필요해요. 6차시에서 배운 단어를 떠올려 보세요!',
      },
      recall: {
        4: [['turtle.ontimer(chase, 100)', B('turtle.@(chase, 100)', ['ontimer'], '0.1초 뒤에 chase 또 해!')]],
        5: [['turtle.ontimer(chase, 100)', G('turtle.ontimer(chase, 100)', '0.1초 뒤에 chase 또 해!')]],
      },
      challenge: {
        title: '쫓아오는 좀비 스스로 만들기 🧟',
        talk: '좀비가 계속 쫓아오는 코드를 스스로 완성해요.<br>나를 <b>쳐다보는 단어</b>, <b>타이머 단어</b>, 타이머가 다시 부를 <b>명령 이름</b>을 채워 보세요!',
        base: 3,
        edits: [
          ['enemy.setheading(enemy.towards(t))', B('enemy.setheading(enemy.@(t))', ['towards'], '나를 쳐다봐!')],
          ['turtle.ontimer(chase, 100)', B('turtle.@(@, 100)', ['ontimer', 'chase'], '0.1초 뒤에 또 해!')],
        ],
        clue: '👀 "~쪽으로"라는 뜻의 영어, <b>to</b> 로 시작해요. 📒 단어장을 열어 보세요.<br>⏱️ 타이머 단어는 <b>on</b> 으로 시작해요. 다시 부를 명령은 지금 만들고 있는 <b>바로 그 명령</b>이에요!',
      },
    },
    24: {
      review: {
        title: '쳐다보기',
        talk: '좀비가 나를 <b>쳐다보고</b> 다가오게 해요. 쳐다보는 방향을 알려 주는 단어를 기억해 보세요!',
        lines: [P, G('t.penup()'), G('t.goto(100, 60)'), G('enemy = turtle.Turtle()'), G('enemy.color("green")'), B('enemy.setheading(enemy.@(t))', ['towards'], '나를 쳐다봐!'), G('enemy.forward(80)')],
        clue: '👀 "~쪽으로"라는 뜻의 영어예요. <b>to</b> 로 시작하는 7글자!',
      },
      recall: { 1: [['if enemy.distance(t) < 20:', B('if enemy.@(t) < 20:', ['distance'], '만약에 좀비가 20보다 가까우면')]] },
      challenge: {
        title: '게임 오버 스스로 완성하기 💀',
        talk: '잡히면 GAME OVER, 아니면 계속 쫓아오는 코드를 완성해요.<br>"만약에", <b>거리 재는 단어</b>, "아니면"을 스스로 써 보세요!',
        base: 3,
        edits: [['if enemy.distance(t) < 20:', B('@ enemy.@(t) < 20:', ['if', 'distance'], '만약에 좀비가 20보다 가까우면')]],
      },
    },
    25: {
      review: {
        title: '아니면',
        talk: '점수가 10보다 크지 <b>않으면</b> "작은 점수"라고 말해요. <b>"아니면"</b>은 영어로 뭐였죠?',
        lines: [G('score = 5'), G('if score > 10:'), BOX(G('print("큰 점수")')), B('@:', ['else'], '아니면'), BOX(G('print("작은 점수")'))],
      },
      recall: {
        1: [['body = turtle.Turtle()', B('body = turtle.@()', ['Turtle'], '몸통 만들기!')]],
        5: [['snakes[0].color("red")', B('snakes[@].color("red")', ['0'], '머리는 빨간색!')]],
      },
      clues: {
        1: NEW_TURTLE,
        5: '🚂 맨 앞 칸의 번호예요. 번호는 1이 아니라 <b>어디서부터</b> 셌죠?',
      },
      challenge: {
        title: '꼬리 색 바꾸기 🐍',
        talk: '5칸짜리 뱀을 만들고, 이번엔 <b>꼬리(맨 마지막 칸)</b>를 파란색으로 칠해요.<br>기차에 <b>붙이는 단어</b>와 꼬리의 <b>칸 번호</b>를 스스로! (번호는 0부터 세요)',
        base: 5,
        edits: [
          ['snakes.append(body)', B('snakes.@(body)', ['append'], '기차에 붙이기')],
          ['snakes[0].color("red")', B('snakes[@].color("blue")', ['4'], '꼬리는 파란색!')],
        ],
        clue: '🚂 붙이는 단어는 <b>ap</b> 로 시작해요. 📒 단어장을 열어 보세요.<br>🔢 5칸의 번호는 0, 1, 2, 3, <b>?</b>',
      },
    },
    26: {
      review: {
        title: '기차에 붙이기',
        talk: '빈 기차에 몸통 한 칸을 <b>붙이고</b>, 기차가 <b>몇 칸</b>인지 말해요. 두 단어를 기억해 보세요!',
        lines: [G('snakes = []'), G('body = turtle.Turtle()'), G('body.shape("circle")'), G('body.color("green")'), B('snakes.@(body)', ['append'], '기차에 붙이기'), B('print(@(snakes))', ['len'], '칸이 몇 개?')],
        clue: '🚂 붙이는 단어는 <b>ap</b> 로 시작하는 6글자예요.<br>📏 칸 수를 세는 단어는 "길이(length)"를 줄인 <b>3글자</b>예요.',
      },
      recall: { 1: [['print(len(snakes))', B('print(@(snakes))', ['len'], '칸이 몇 개?')]] },
      clues: {
        1: '📏 칸 수를 세는 단어는 "길이(length)"를 줄인 <b>3글자</b>예요. 설명에도 나와 있어요!',
        3: '⬇️ 거꾸로 세려면 "하나씩 줄이기"가 필요해요. 1 앞에 <b>기호 하나</b>를 붙여요.',
      },
      challenge: {
        title: '따라오는 뱀 스스로 만들기 🐍',
        talk: '꼬리부터 앞 칸 자리로 옮기고, 머리를 한 칸 전진시켜요.<br><b>거꾸로 세기</b>, <b>바로 앞 칸 번호</b>, <b>머리 번호</b>를 스스로 써 보세요!',
        base: 4,
        edits: [
          ['for i in range(len(snakes) - 1, 0, -1):', B('for i in range(len(snakes) - 1, 0, @):', ['-1'], '꼬리부터 거꾸로')],
          ['snakes[i].goto(snakes[i-1].xcor(), snakes[i-1].ycor())', B('snakes[i].goto(snakes[@].xcor(), snakes[i-1].ycor())', ['i-1'], '앞 칸 자리로!')],
          ['snakes[0].forward(20)', B('snakes[@].forward(20)', ['0'], '머리가 한 칸 앞으로')],
        ],
        clue: '⬇️ 거꾸로 세기는 1 앞에 <b>마이너스</b>!<br>🚃 i번 칸의 <b>바로 앞 칸</b>은 i 에서 1을 뺀 번호예요. 같은 줄 오른쪽을 보세요.<br>🐍 머리는 맨 앞 칸, 번호는 <b>0부터</b>!',
      },
    },
    27: {
      review: {
        title: '거꾸로 세기',
        talk: '<b>3, 2, 1</b> 이 나오게 거꾸로 세요. 마지막 빈칸에 무엇을 써야 하나씩 줄어들까요?',
        lines: [B('for i in range(3, 0, @):', ['-1'], '3부터 1까지 거꾸로'), BOX(G('print(i)'))],
        clue: '⬇️ "하나씩 줄이기"예요. 1 앞에 <b>마이너스(-)</b>를 붙여요.',
      },
      talk: {
        4: '위로 가는 중에는 아래로, 아래로 가는 중에는 위로 못 돌게 해요.<br>위(90)와 아래(270)는 서로 <b>반대</b>예요. 어느 빈칸에 어느 숫자가 들어갈까요?',
      },
      recall: { 1: [['turtle.onkey(go_up, "Up")', B('turtle.@(go_up, "Up")', ['onkey'], '↑ 키 → go_up')]] },
      clues: {
        2: DOWN_KEY,
        4: '🧭 방향 숫자는 위 90, 아래 270이에요. 줄 옆의 <b>회색 설명</b>을 읽고 알맞은 숫자를 골라 보세요.',
      },
      challenge: {
        title: '오른쪽 키 스스로 만들기 ➡️',
        talk: '<b>→ 키</b>로 오른쪽을 보게 만들어요. 단, <b>왼쪽(180)</b>으로 가는 중에는 못 돌게 막아야 해요!<br>막을 방향 숫자, 볼 방향 숫자, 키 이름을 스스로!',
        base: 3,
        edits: [
          ['def go_left():', G('def go_right():')],
          ['if snakes[0].heading() != 0:', B('if snakes[0].heading() != @:', ['180'], '왼쪽을 보고 있지 않으면')],
          ['snakes[0].setheading(180)', B('snakes[0].setheading(@)', ['0'], '오른쪽을 봐!')],
          ['turtle.onkey(go_left, "Left")', B('turtle.onkey(go_right, "@")', ['Right'], '→ 키')],
        ],
        clue: '🧭 방향 숫자: <b>오른쪽 0</b>, 위 90, <b>왼쪽 180</b>, 아래 270<br>⌨️ 키 이름은 "오른쪽"의 영어, 첫 글자는 큰 글자!',
      },
    },
    28: {
      review: {
        title: '방향키 연결',
        talk: '↑ 키를 누르면 위로 가게 해요. <b>위쪽 방향 숫자</b>와 <b>키 이름</b>을 기억해 보세요!',
        lines: [P, G('def go_up():'), BOX(B('t.setheading(@)', ['90'], '위쪽을 봐!'), G('t.forward(50)')), B('turtle.onkey(go_up, "@")', ['Up'], '↑ 키'), G('turtle.listen()')],
        clue: '🧭 방향 숫자: 오른쪽 0, <b>위는?</b>, 왼쪽 180, 아래 270<br>⌨️ 키 이름은 "위"의 영어 2글자, 첫 글자는 큰 글자!',
      },
      recall: { 1: [['food = turtle.Turtle()', B('food = turtle.@()', ['Turtle'], '사과 만들기!')]] },
      clues: { 1: NEW_TURTLE },
      challenge: {
        title: '자라는 뱀 스스로 만들기 🆕',
        talk: '새 몸통을 <b>꼬리 끝 자리</b>에 놓고 기차에 붙여요.<br>맨 끝 칸을 가리키는 <b>번호</b>와, 기차에 <b>붙이는 단어</b>를 스스로!',
        base: 3,
        edits: [
          ['body.goto(snakes[-1].xcor(), snakes[-1].ycor())', B('body.goto(snakes[@].xcor(), snakes[@].ycor())', ['-1', '-1'], '꼬리 끝 자리에 놓기')],
          ['snakes.append(body)', B('snakes.@(body)', ['append'], '기차에 붙이기')],
        ],
        clue: '🚃 맨 끝 칸은 "뒤에서 첫 번째"예요. 1 앞에 <b>마이너스(-)</b>를 붙여요. 두 빈칸에 같은 것을 써요!<br>🚂 붙이는 단어는 <b>ap</b> 로 시작하는 6글자예요.',
      },
    },
    29: {
      review: {
        title: '사과까지 거리',
        talk: '거북이와 사과 사이 <b>거리</b>가 100보다 작으면 "사과가 가까워요!"라고 말해요. 거리를 재는 단어는?',
        lines: [P, G('food = turtle.Turtle()'), G('food.shape("circle")'), G('food.color("red")'), G('food.penup()'), G('food.goto(60, 0)'), B('if t.@(food) < 100:', ['distance'], '거리가 100보다 작으면'), BOX(G('print("사과가 가까워요!")'))],
      },
      talk: {
        5: '이제 다 합쳐요! 한 칸 움직일 때마다 <b>벽에 닿았나? 몸통을 물었나?</b> 를 확인하고, 하나라도 맞으면 죽은 거예요!<br>죽었으면 GAME OVER, 아니면 계속 기어가요. 빈칸 4개를 채워 보세요!',
      },
      clues: {
        4: '📖 설명을 다시 읽어 보세요. 거리가 <b>몇</b>보다 작으면 물은 거라고 했죠?',
        5: '🧱 첫 줄 빈칸 3개는 모두 같은 단어, <b>"또는"</b>이에요.<br>💀 마지막 빈칸은 "맞다"는 뜻의 영어! 첫 글자는 큰 글자 <b>T</b>.',
      },
      challenge: {
        title: '몸통 물었나 스스로 확인하기 😱',
        talk: '머리가 몸통에 닿았는지 확인해요.<br>머리(0번)를 뺀 <b>몸통만</b> 꺼내는 번호와, <b>거리 재는 단어</b>를 스스로 써 보세요!',
        base: 4,
        edits: [
          ['for body in snakes[1:]:', B('for body in snakes[@:]:', ['1'], '몸통만 하나씩!')],
          ['if snakes[0].distance(body) < @:', B('if snakes[0].@(body) < 10:', ['distance'], '머리가 몸통에 닿았으면')],
        ],
        clue: '🐍 머리는 0번이에요. 몸통은 <b>그 다음 번호</b>부터 끝까지!<br>📏 거리 재는 단어는 <b>di</b> 로 시작하는 8글자예요.',
      },
    },
    30: {
      review: {
        title: '또는, 맞다/아니다',
        talk: '오른쪽 벽 <b>또는</b> 왼쪽 벽을 넘었으면 죽은 거예요. "또는"과 "맞다"를 영어로 써 보세요!',
        lines: [G('x = 200'), G('dead = False'), B('if x > 140 @ x < -140:', ['or'], '오른쪽 벽 또는 왼쪽 벽이면'), BOX(B('dead = @', ['True'], '죽었다!')), G('print(dead)')],
        clue: '🧱 "또는"은 영어로 <b>2글자</b>예요.<br>💀 "맞다"는 윗줄 False 의 반대말! 첫 글자는 큰 글자 <b>T</b>.',
      },
      recall: { 2: [['turtle.onscreenclick(t.goto)', B('turtle.@(t.goto)', ['onscreenclick'], '클릭하면 그리기!')]] },
      challenge: {
        title: '그림판 스스로 조립하기 🎨',
        talk: '끌어서 그리고, c 키로 지우는 그림판을 스스로 완성해요.<br><b>지우기</b>, <b>끌기</b>, <b>귀 열기</b> 단어 3개를 채워 보세요!',
        base: 3,
        edits: [
          ['t.ondrag(t.goto)', B('t.@(t.goto)', ['ondrag'], '끌고 다니면 그리기!')],
          ['turtle.listen()', B('turtle.@()', ['listen'], '귀 열기!')],
        ],
        clue: '🧽 지우기는 <b>c</b> 로 시작하는 5글자!<br>🖱️ 끌기는 <b>on</b> 뒤에 "끌다(drag)"가 붙어요.<br>👂 귀 열기는 "듣다"라는 뜻의 영어 6글자예요.',
      },
    },
  };

  // ====================================================================================
  // 생각하는 미션 (1~5차시)
  //   pick     한글 설명을 보고 알맞은 코드를 순서대로 골라 넣는다
  //   goal     흐린 목표 그림과 똑같이 그려지게 코드를 고치거나(고치기) 처음부터 쓴다(만들기).
  //            글자가 아니라 "그려진 그림"으로 맞았는지 본다. 방법이 달라도 그림이 같으면 통과.
  //   order    섞인 줄을 ▲▼ 로 옮겨 순서를 맞춘다. 역시 그림으로 확인한다.
  // ====================================================================================
  const E = window.LESSON_EXTRAS;
  const PT = 'import turtle\nt = turtle.Turtle()\nt.shape("turtle")\n';
  const code = (...lines) => lines.join('\n');
  const fix = (title, talk, broken, fixed, clue) => ({ kind: 'goal', title: '🔧 고치기! ' + title, talk, start: PT + broken + '\n', solution: PT + fixed + '\n', clue,
    done: '버그를 찾아 고쳤어요! 🔧 코딩에서 제일 중요한 힘이에요. <b>다음 →</b>' });
  const SQ = code('def square():', '    for i in range(4):', '        t.forward(100)', '        t.left(90)');

  // ---------- 1차시: 흐름을 통째로 다시 짰다 ----------
  // 거북이 데려오기 3줄을 직접 써 보며 뜻을 알고, 그 뒤로는
  // 직접 쓰기 → 조립 → 고치기·바꾸기 → 코드 고르기 → 빈 화면에서 만들기로 이어 간다. (객관식은 쓰지 않는다)
  const P1 = {
    bring: { title: '거북이 데려오기 🐢',
      talk: '거북이를 무대에 데려오려면 <b>3줄</b>이 필요해요. 모든 거북이 코딩은 이 3줄로 시작해요!<br>'
        + '① <b>거북이 상자</b>를 열고 → ② 상자에서 거북이를 꺼내 <b>t</b> 라고 부르고 → ③ t 를 <b>거북이 모양</b>으로 바꿔요.<br>'
        + '<span class="small">③번 줄이 없으면 거북이 대신 화살표(▶)가 나와요. 줄마다 맡은 일이 있어요!</span><br>'
        + '<b>흐린 글씨</b> 위에 그대로 따라 써 보세요. 쓰면 글씨가 진해져요.',
      lines: [
        { type: 'import turtle', note: '① 거북이 상자 열기' },
        { type: 't = turtle.Turtle()', note: '② 거북이를 꺼내 t 라고 부르기' },
        { type: 't.shape("turtle")', note: '③ t 를 거북이 모양으로' },
      ],
      done: '거북이가 나타났어요! 🎉 <b>상자 열기 → 거북이 꺼내기 → 거북이 모양</b>. 이 순서를 기억해 두세요!' },
    write: { title: '직접 써 보기 🔢',
      talk: '괄호 <b>( )</b> 안의 숫자는 <b>얼마나 멀리</b> 갈지예요.<br>이번엔 보여 주는 글씨가 없어요! 방금 쓴 <b>앞으로 가는 명령</b>을 떠올려서, <b>원하는 숫자</b>로 직접 써 보세요. <span class="small">(예: 30, 200)</span>',
      lines: [{ prep: true }, { write: 't.forward(@)', note: '앞으로 ? 만큼', placeholder: '✏️ 앞으로 가는 명령을 직접 써 보세요' }],
      done: '보지 않고 스스로 썼어요! 👍 숫자가 크면 멀리, 작으면 조금 가요. 숫자를 바꿔서 또 실행해 봐도 돼요.' },
    square: { kind: 'goal', title: '🧩 조립하기! 네모 만들기',
      talk: '이번엔 타자 대신 <b>단어 버튼</b>으로 코드를 조립해요. 버튼을 누르면 한 줄씩 써져요.<br>흐린 그림 같은 <b>네모</b>가 되려면 어떤 버튼을 <b>어떤 순서로 몇 번</b> 눌러야 할까요?',
      start: PT, fullAnswer: true,
      solution: PT + code('t.forward(100)', 't.left(90)', 't.forward(100)', 't.left(90)', 't.forward(100)', 't.left(90)', 't.forward(100)', 't.left(90)') + '\n',
      bank: ['t.forward(100)', 't.left(90)'],
      clue: '⬜ 네모의 변 하나는 <b>앞으로 가기</b>, 모서리 하나는 <b>왼쪽으로 돌기</b>예요. 변은 모두 몇 개인가요?',
      done: '네모 완성! 🎉<br>그런데… 똑같은 2줄을 <b>4번이나</b> 썼어요. 너무 길죠? 😵<br>거북이에게 <b>"이거 4번 해 줘!"</b> 하고 한 번에 말하는 방법이 있어요! <b>다음 →</b>' },
    small: Object.assign(fix('더 작은 네모로', '방금 만든 네모 코드예요. 이 코드를 <b>고쳐서</b> 흐린 그림처럼 <b>더 작은 네모</b>로 만들어 보세요.<br>먼저 ▶ 실행해서 지금 네모와 흐린 네모를 비교해 보세요. 어느 숫자를 바꿔야 할까요?',
      code('for i in range(4):', '    t.forward(100)', '    t.left(90)'), code('for i in range(4):', '    t.forward(50)', '    t.left(90)'),
      '📏 숫자가 세 개 있어요. <b>반복 횟수</b>, <b>변의 길이</b>, <b>도는 숫자</b>. 크기를 정하는 건 어느 것일까요?<br>흐린 네모는 지금 네모의 <b>딱 절반</b>이에요.'),
      { title: '🔧 바꾸기! 더 작은 네모로', done: '작은 네모 완성! 📏 숫자 하나가 그림의 크기를 정해요. <b>다음 →</b>' }),
    tri: fix('세모가 이상해요', '네모 코드를 조금 바꿔서 <b>세모</b>를 그리려고 했어요. 반복은 3번으로 바꿨는데 이상한 모양이 나와요! 😵<br>먼저 <b>▶ 실행하기</b>로 무엇이 잘못됐는지 보고, <b>한 군데만</b> 고쳐서 흐린 그림과 똑같이 만들어 보세요.',
      code('for i in range(3):', '    t.forward(100)', '    t.left(90)'), code('for i in range(3):', '    t.forward(100)', '    t.left(120)'),
      '🔺 거북이가 도형을 다 그리고 제자리로 오면 <b>빙글 한 바퀴(360)</b>를 돈 거예요.<br>네모는 4번에 나눠 돌아서 360 ÷ 4 = 90. 세모는 3번에 나눠 도니까 <b>360 ÷ 3 = ?</b>'),
    star: fix('별이 그리다 말았어요', '맨 처음에 본 <b>별</b>을 그리는 코드예요. 별은 뾰족한 끝이 <b>5개</b>인데, 그리다 말았어요! 😵<br>▶ 실행해서 확인하고, <b>한 군데만</b> 고쳐서 별을 완성해 보세요.',
      code('for i in range(3):', '    t.forward(150)', '    t.left(144)'), code('for i in range(5):', '    t.forward(150)', '    t.left(144)'),
      '⭐ 선이 몇 개 그려졌는지 세어 보세요. 별에는 선이 몇 개 필요할까요? <b>몇 번 반복</b>하는지 정하는 숫자를 찾아보세요.'),
    hex: Object.assign(fix('네모를 육각형으로', '이번엔 고장 난 게 아니에요! 잘 되는 <b>네모 코드</b>를 여러분이 <b>바꿔서</b>, 흐린 그림 같은 <b>육각형(변 6개)</b>으로 만들어 보세요.<br>숫자 <b>두 군데</b>를 바꿔야 해요.',
      code('for i in range(4):', '    t.forward(100)', '    t.left(90)'), code('for i in range(6):', '    t.forward(100)', '    t.left(60)'),
      '⬡ 반복 횟수는 <b>변의 수</b>만큼!<br>도는 숫자는 한 바퀴를 변의 수로 나눠요. <b>360 ÷ 6 = ?</b>'),
      { title: '🔧 바꾸기! 네모를 육각형으로', done: '육각형 완성! ⬡ 숫자 두 개만 바꿔서 전혀 다른 도형을 만들었어요. <b>다음 →</b>' }),
    circle: { kind: 'pick', noPrep: true, title: '🧩 골라서 만들기! 빨간 동그라미',
      talk: '이번엔 <b>처음부터 끝까지</b> 여러분이 코드를 골라서 만들어요.<br>왼쪽 <b>한글 설명</b>을 읽고, 그 일을 하는 <b>코드</b>를 아래에서 골라 순서대로 눌러 보세요.<br><span class="small">새 단어: <b>color</b> = 색깔, <b>circle</b> = 동그라미</span>',
      steps: [
        { ko: '① 거북이 상자 열기', code: 'import turtle' },
        { ko: '② 거북이를 꺼내 t 라고 부르기', code: 't = turtle.Turtle()' },
        { ko: '③ t 를 거북이 모양으로', code: 't.shape("turtle")' },
        { ko: '④ 펜을 빨간색으로', code: 't.color("red")' },
        { ko: '⑤ 크기 80인 동그라미 그리기', code: 't.circle(80)' },
      ],
      bank: ['t.circle(80)', 't = turtle.Turtle()', 't.forward(80)', 't.color("red")', 'import turtle', 't.left(80)', 't.shape("turtle")'],
      clue: '🔤 영어 단어를 살펴보세요. <b>import</b> 는 "가져오다", <b>shape</b> 는 "모양", <b>color</b> 는 "색깔", <b>circle</b> 은 "동그라미"예요.<br>forward(앞으로)와 left(왼쪽)는 이번에 쓰지 않아요.',
      done: '빨간 동그라미 완성! ⭕ 코드 한 줄 한 줄이 무슨 일을 하는지 알고 골랐어요. <b>다음 →</b>' },
    stairs: { kind: 'goal', challenge: true, title: '🏆 도전! 계단 만들기 🪜',
      talk: '이번엔 <b>완전히 빈 화면</b>이에요! 흐린 그림처럼 <b>계단 3칸</b>을 그려 보세요.<br>맨 먼저 <b>거북이부터 데려와야</b> 해요. 계단 한 칸은 <b>앞으로 50 → 위로 50</b> 이에요.<br>방법은 여러 가지! 그림만 똑같으면 성공이에요.',
      start: '',
      solution: PT + code('for i in range(3):', '    t.forward(50)', '    t.left(90)', '    t.forward(50)', '    t.right(90)') + '\n', fullAnswer: true,
      bank: ['t.shape("turtle")', 'import turtle', 't = turtle.Turtle()', 't.forward( )', 't.left( )', 't.right( )', 'for i in range( ):'],
      must: [['import turtle', '그림은 똑같아요! 👍 그런데 맨 위에 <b>거북이 상자를 여는 줄</b>이 빠졌어요.'], ['t.shape("turtle")', '그림은 똑같아요! 👍 그런데 화살표가 그리고 있어요. <b>거북이 모양으로 바꾸는 줄</b>을 넣어 보세요.']],
      clue: '🐢 첫머리 3줄: <b>상자 열기 → 거북이 꺼내기 → 거북이 모양</b> 순서예요.<br>🪜 계단 한 칸을 말로 해 보세요: <b>앞으로 → 왼쪽으로 돌기 → 앞으로 → 오른쪽으로 돌기</b>. 이걸 몇 번 하면 3칸이 될까요?',
      done: '빈 화면에서 스스로 만들어 냈어요! 🏆 이게 진짜 코딩이에요. <b>다음 →</b>' },
  };
  delete E[1].clues;
  Object.assign(E[1], {
    showPrep: true,
    // 원래 미션에서 남긴 것: 0 미리보기, 2 앞으로 가, 4 돌아, 6 반복, 11 자유
    rebuild: b => [b[0], P1.bring, b[2], P1.write, b[4], P1.square, b[6], P1.small, P1.tri, P1.star, P1.hex, P1.circle, P1.stairs, Object.assign({}, b[11], { title: '나만의 그림 만들기 🎨', code: '', placeholder: '여기에 직접 써 보세요!  🐢 거북이 데려오기 3줄부터 시작해요', talk: '이번엔 <b>완전히 빈 화면</b>이에요! 오늘 배운 <b>앞으로, 돌기, 반복</b>으로 <b>내가 그리고 싶은 도형</b>을 마음대로 그려 보세요.<br>맨 먼저 <b>거북이 데려오기 3줄</b>부터 써요. 숫자는 마음대로 정해도 돼요!' })],
  });

  // ---------- 2차시: 1차시 방식으로 통째로 다시 짰다 ----------
  // 새 명령(color, pensize, begin_fill/end_fill)을 따라 써 보고 → 직접 쓰기 → 조립 →
  // 줄이 빠진 코드 고치기 → 바꾸기 → 코드 고르기 → 빈 화면에서 만들기로 이어 간다.
  const FILL = 't.begin_fill()', END = 't.end_fill()';
  const P2 = {
    write: { title: '직접 써 보기 🖍️',
      talk: '펜을 굵게 하는 명령, 기억나나요? 이번엔 보여 주는 글씨가 없어요!<br>괄호 안 숫자는 <b>원하는 굵기</b>로 정해서, 펜 굵기를 바꾸는 줄을 <b>직접</b> 써 보세요. <span class="small">(예: 3, 20)</span>',
      lines: [{ prep: true }, { given: 't.color("red")', note: '빨간색 펜' }, { write: 't.pensize(@)', note: '펜 굵기 ?', placeholder: '✏️ 펜 굵기를 바꾸는 명령을 직접 써 보세요' }, { given: 't.circle(80)', note: '동그라미 80' }],
      done: '보지 않고 스스로 썼어요! 👍 숫자가 클수록 선이 뚱뚱해져요.' },
    color: { title: '다른 색 골라 직접 쓰기 🌈',
      talk: '이번엔 <b>빨강 말고 다른 색</b> 펜으로 바꿔 보세요! 보여 주는 글씨는 없어요.<br>펜 색깔을 바꾸는 <b>줄 전체</b>를 처음부터 직접 써 보세요.<br>'
        + '<span class="small">색깔 이름 예시: <b>blue</b> · <b>green</b> · <b>gold</b> · <b>purple</b> · <b>pink</b></span>',
      lines: [{ prep: true }, { write: 't.color("@")', wild: 'text', wildNot: ['red'], wildNotMsg: '🙅 빨강은 아까 썼어요! <b>다른 색</b> 이름으로 바꿔 써 보세요.', note: '내가 고른 색 펜', placeholder: '✏️ 펜 색깔을 바꾸는 줄을 직접 써 보세요' }, { given: 't.circle(80)', note: '동그라미 80' }],
      done: '보지 않고 한 줄을 통째로 썼어요! 🎨 따옴표 안의 색깔 이름만 바꾸면 어떤 색이든 돼요.' },
    apple: { kind: 'goal', title: '🧩 조립하기! 빨간 사과',
      talk: '단어 버튼으로 <b>속이 꽉 찬 빨간 동그라미</b>를 조립해 보세요.<br>색칠은 샌드위치 같아요. 어떤 버튼을 <b>어떤 순서로</b> 눌러야 안이 칠해질까요?',
      start: PT, fullAnswer: true,
      solution: PT + code('t.color("red")', FILL, 't.circle(80)', END) + '\n',
      bank: ['t.circle(80)', 't.end_fill()', 't.forward(80)', 't.color("red")', 't.color("blue")', 't.begin_fill()'],
      clue: '🪣 색칠은 <b>시작 → 그리기 → 끝</b> 순서예요. 동그라미를 그리기 <b>전</b>에 시작하고, 다 그린 <b>뒤</b>에 끝내요.<br>🎨 색은 맨 처음에 정해요.',
      done: '빨간 사과 완성! 🍎 순서가 틀리면 칠해지지 않아요. 컴퓨터는 <b>쓴 순서대로만</b> 해요. <b>다음 →</b>' },
    green: fix('초록 네모가 안 칠해져요', '속이 꽉 찬 <b>초록 네모</b>를 그리려고 했는데 선만 나와요! 😵<br>먼저 <b>▶ 실행하기</b>로 확인하고, <b>빠진 줄 하나</b>를 알맞은 자리에 넣어 보세요.',
      code('t.color("green")', FILL, 'for i in range(4):', '    t.forward(120)', '    t.left(90)'),
      code('t.color("green")', FILL, 'for i in range(4):', '    t.forward(120)', '    t.left(90)', END),
      '🪣 색칠을 <b>시작</b>하면 꼭 <b>끝</b>도 해야 칠해져요. 끝내는 줄은 도형을 다 그린 <b>뒤</b>에 써요.'),
    star: fix('노란 별이 안 칠해져요', '이번에도 칠이 안 돼요! 😵 <b>노란 별</b>을 칠하려고 했는데 선만 그려져요.<br>▶ 실행해서 확인하고, 이번엔 <b>다른 줄</b>이 빠졌어요. 찾아서 넣어 보세요.',
      code('t.color("gold")', 'for i in range(5):', '    t.forward(150)', '    t.left(144)', END),
      code('t.color("gold")', FILL, 'for i in range(5):', '    t.forward(150)', '    t.left(144)', END),
      '🌟 샌드위치의 위쪽 빵이 없어요. 색칠 <b>시작</b> 줄이 있나요? 그리기 <b>전에</b> 있어야 해요.'),
    blue: Object.assign(fix('초록 네모를 파란 세모로', '이번엔 고장 난 게 아니에요! 잘 되는 <b>초록 네모</b> 코드를 <b>바꿔서</b>, 흐린 그림 같은 <b>파란 세모</b>로 만들어 보세요.<br>숫자와 색을 <b>세 군데</b> 바꿔야 해요.',
      code('t.color("green")', FILL, 'for i in range(4):', '    t.forward(120)', '    t.left(90)', END),
      code('t.color("blue")', FILL, 'for i in range(3):', '    t.forward(120)', '    t.left(120)', END),
      '🔺 세모는 변이 <b>3개</b>, 도는 숫자는 <b>360 ÷ 3 = ?</b><br>🎨 색 이름도 영어로 바꿔요.'),
      { title: '🔧 바꾸기! 초록 네모를 파란 세모로', done: '파란 세모 완성! 🔺 색, 횟수, 도는 숫자를 바꿔서 전혀 다른 그림을 만들었어요. <b>다음 →</b>' }),
    pick: { kind: 'pick', noPrep: true, title: '🧩 골라서 만들기! 굵은 노란 별',
      talk: '처음부터 끝까지 코드를 <b>골라서</b> 만들어요.<br>왼쪽 <b>한글 설명</b>을 읽고, 그 일을 하는 <b>코드</b>를 골라 순서대로 눌러 보세요. 안쪽 줄은 들여써져 있어요.',
      steps: [
        { ko: '① 거북이 상자 열기', code: 'import turtle' },
        { ko: '② 거북이를 꺼내 t 라고 부르기', code: 't = turtle.Turtle()' },
        { ko: '③ t 를 거북이 모양으로', code: 't.shape("turtle")' },
        { ko: '④ 펜을 금색으로', code: 't.color("gold")' },
        { ko: '⑤ 펜을 굵기 8로', code: 't.pensize(8)' },
        { ko: '⑥ 색칠 시작!', code: 't.begin_fill()' },
        { ko: '⑦ 5번 해 줘!', code: 'for i in range(5):' },
        { ko: '⑧ 앞으로 150', code: 't.forward(150)', indent: 1 },
        { ko: '⑨ 별 각도 144로 돌기', code: 't.left(144)', indent: 1 },
        { ko: '⑩ 색칠 끝!', code: 't.end_fill()' },
      ],
      bank: ['t.left(144)', 't.end_fill()', 'for i in range(5):', 't.color("gold")', 'import turtle', 't.pensize(8)', 't.begin_fill()', 't.forward(150)', 't = turtle.Turtle()', 't.shape("turtle")', 't.circle(150)', 't.color("red")'],
      clue: '🪣 색칠은 <b>시작 → 그리기 → 끝</b> 순서예요.<br>🎨 색과 굵기는 <b>그리기 전에</b> 정해요. 동그라미(circle)와 빨강(red)은 이번에 쓰지 않아요.',
      done: '굵은 노란 별 완성! ⭐ 코드 한 줄 한 줄이 무슨 일을 하는지 알고 골랐어요. <b>다음 →</b>' },
    orange: { kind: 'goal', challenge: true, title: '🏆 도전! 주황 세모 칠하기 🔺',
      talk: '이번엔 <b>완전히 빈 화면</b>이에요! 흐린 그림처럼 <b>속이 꽉 찬 주황색 세모</b>를 그려 보세요.<br>맨 먼저 <b>거북이부터 데려와야</b> 해요. 세모의 변은 <b>120</b>, 색 이름은 <code>"orange"</code>예요.<br>방법은 여러 가지! 그림만 똑같으면 성공이에요.',
      start: '',
      solution: PT + code('t.color("orange")', FILL, 'for i in range(3):', '    t.forward(120)', '    t.left(120)', END) + '\n', fullAnswer: true,
      bank: ['t.shape("turtle")', 't.end_fill()', 'import turtle', 't = turtle.Turtle()', 't.color("orange")', 't.begin_fill()', 'for i in range( ):', 't.forward( )', 't.left( )'],
      must: [['import turtle', '그림은 똑같아요! 👍 그런데 맨 위에 <b>거북이 상자를 여는 줄</b>이 빠졌어요.'], ['t.shape("turtle")', '그림은 똑같아요! 👍 그런데 화살표가 그리고 있어요. <b>거북이 모양으로 바꾸는 줄</b>을 넣어 보세요.']],
      clue: '🐢 첫머리 3줄: <b>상자 열기 → 거북이 꺼내기 → 거북이 모양</b> 순서예요.<br>🪣 색칠은 <b>시작 → 그리기 → 끝</b>! 세모는 <b>3번</b> 반복하고 <b>360 ÷ 3</b> 만큼 돌아요.',
      done: '빈 화면에서 색칠까지 스스로 만들어 냈어요! 🏆 <b>다음 →</b>' },
  };
  delete E[2].review; delete E[2].challenge; delete E[2].insert;
  Object.assign(E[2], {
    showPrep: true,
    // 원래 미션에서 남긴 것: 0 미리보기, 1 펜 색깔, 3 펜 굵게, 4 색칠 시작, 7 자유 (2 는 직접 쓰기로 바꿈)
    rebuild: b => [b[0], b[1], P2.color, b[3], P2.write, b[4], P2.apple, P2.green, P2.star, P2.blue, P2.pick, P2.orange, Object.assign({}, b[7], { title: '나만의 그림 만들기 🎨', code: '', placeholder: '여기에 직접 써 보세요!  🐢 거북이 데려오기 3줄부터 시작해요', talk: '이번엔 <b>완전히 빈 화면</b>이에요! 오늘 배운 <b>색깔, 굵기, 색칠</b>로 <b>내가 만들고 싶은 그림</b>을 마음대로 그려 보세요.<br>맨 먼저 <b>거북이 데려오기 3줄</b>부터 써요. 색칠은 <b>시작 → 그리기 → 끝</b> 순서예요!' })],
  });

  // ---------- 3차시: 1·2차시 방식으로 통째로 다시 짰다 ----------
  // 펜 들기·내리기를 따라 써 보고 → 직접 쓰기 → 조립 → 빠진 줄 고치기 → 점선 조립·바꾸기 →
  // 코드 고르기(징검다리) → 빈 화면에서 만들기로 이어 간다.
  const ST = 't.penup(); t.goto(-250, 0); t.pendown()';   // 왼쪽 끝에서 시작 (goto 는 8차시에 배움)
  const STN = '거북이를 왼쪽 끝으로 옮기는 줄 (펜을 든 채 옮기고 다시 내려요)';
  const P3 = {
    up: { title: '펜 들기 ⬆️',
      talk: '거북이는 움직이면 <b>늘 선을 그려요.</b> 동그라미를 따로 떨어뜨려 그리려면 선 없이 움직여야 해요!<br>'
        + '<b>penup</b> 은 <b>"펜을 들어!"</b> 라는 뜻이에요. 펜을 들면 거북이가 움직여도 <b>선이 안 생겨요.</b><br><span class="small">✍️ 종이에서 연필을 떼는 것처럼요. <b>흐린 글씨</b> 위에 따라 써 보세요.</span><br>'
        + '<span class="small">📍 맨 위 회색 줄은 거북이를 <b>왼쪽 끝으로 옮기는 줄</b>이에요. 펜을 든 채 <b>goto(-250, 0)</b> 자리로 가서 다시 내려요. 그림이 화면 안에 들어오게 하려는 거예요. goto 는 나중에 자세히 배워요!</span>',
      lines: [{ prep: true }, G(ST, STN), G('t.forward(100)', '앞으로 100 (선 그림)'), { type: 't.penup()', note: '펜 들기!' }, G('t.forward(100)', '앞으로 100 (선 없음)')],
      done: '처음 100은 선이 있고, 나중 100은 선이 없어요! 👀' },
    down: { title: '펜 내리기 ⬇️',
      talk: '펜을 들었으면 다시 <b>내려야</b> 그릴 수 있어요.<br><b>pendown</b> 은 <b>"펜을 내려!"</b> 라는 뜻이에요. 흐린 글씨 위에 따라 써 보세요.',
      lines: [{ prep: true }, G(ST, STN), G('t.forward(80)', '앞으로 (선 그림)'), G('t.penup()', '펜 들기'), G('t.forward(80)', '앞으로 (선 없음)'), { type: 't.pendown()', note: '펜 내리기!' }, G('t.forward(80)', '앞으로 (선 그림)')],
      done: '선 – 빈칸 – 선! 펜을 들고 내리는 걸 해냈어요! 👏' },
    write: { title: '직접 써 보기 ✏️',
      talk: '이번엔 보여 주는 글씨가 없어요! 아래 줄 설명을 보고 <b>펜을 들고, 내리는 줄</b>을 <b>직접</b> 써 보세요.<br>선 → 빈칸 → 선 모양이 되어야 해요.',
      lines: [{ prep: true }, G(ST, STN), G('t.forward(80)', '앞으로 (선 그림)'),
        { write: 't.penup()', note: '펜을 든다', placeholder: '✏️ 펜을 드는 명령을 직접 써 보세요' }, G('t.forward(80)', '앞으로 (선 없음)'),
        { write: 't.pendown()', note: '펜을 내린다', placeholder: '✏️ 펜을 내리는 명령을 직접 써 보세요' }, G('t.forward(80)', '앞으로 (선 그림)')],
      done: '보지 않고 스스로 썼어요! 👍 <b>들었으면 꼭 내려야</b> 다시 그릴 수 있어요.' },
    two: { kind: 'goal', title: '🧩 조립하기! 떨어진 동그라미 2개',
      talk: '단어 버튼으로 <b>떨어진 동그라미 2개</b>를 조립해요. 동그라미 크기는 <b>30</b>, 두 동그라미 사이는 <b>120</b>만큼 떨어져 있어요.<br>어떤 버튼을 <b>어떤 순서로</b> 눌러야 두 동그라미 <b>사이에 선이 없을까요?</b>',
      start: PT + ST + '\n', solution: PT + ST + '\n' + code('t.circle(30)', 't.penup()', 't.forward(120)', 't.pendown()', 't.circle(30)') + '\n',
      bank: ['t.pendown()', 't.circle(30)', 't.forward(30)', 't.forward(120)', 't.penup()', 't.circle(60)', 't.left(90)'],
      clue: '⭕ 동그라미를 그리고 → 선 없이 <b>걸어가려면</b> 걷기 <b>전에</b> 무엇을 해야 하죠? 그리고 두 번째 동그라미를 그리려면 걷고 난 <b>뒤에</b> 무엇이 필요할까요?',
      done: '떨어진 동그라미 완성! ⭕ ⭕ <b>들고 → 걷고 → 내리기</b> 순서가 중요해요. <b>다음 →</b>' },
    fixDown: fix('선이 하나뿐이에요', '<b>떨어진 선 2개</b>를 그리려고 했는데 선이 하나만 나와요! 😵<br>▶ 실행해서 확인하고, <b>빠진 줄 하나</b>를 알맞은 자리에 넣어 보세요.',
      code('t.forward(100)', 't.penup()', 't.forward(50)', 't.forward(100)'), code('t.forward(100)', 't.penup()', 't.forward(50)', 't.pendown()', 't.forward(100)'),
      '✏️ 펜을 <b>든 뒤에 다시 내린 적</b>이 있나요? 두 번째 선을 그리기 <b>바로 전</b>에 필요해요.'),
    fixUp: fix('동그라미가 이어졌어요', '<b>떨어진 동그라미 2개</b>를 그리려고 했는데 선으로 이어져 버렸어요! 😵<br>이번엔 <b>다른 줄</b>이 빠졌어요. ▶ 실행해서 확인하고 찾아 넣어 보세요.',
      code(ST, 't.circle(30)', 't.forward(150)', 't.pendown()', 't.circle(30)'), code(ST, 't.circle(30)', 't.penup()', 't.forward(150)', 't.pendown()', 't.circle(30)'),
      '🪄 두 동그라미 사이에 <b>선이 생긴 곳</b>을 보세요. 그 길을 걷기 <b>전에</b> 펜을 어떻게 해야 했을까요?'),
    dots: { kind: 'goal', title: '🧩 조립하기! 점선 ┄┄',
      talk: '"그리고 → 들고 → 가고 → 내리고"를 <b>10번 반복</b>하면 <b>점선</b>이 돼요! 선 한 칸은 <b>25</b>, 빈 칸도 <b>25</b>예요.<br>버튼을 눌러 흐린 점선처럼 만들어 보세요. <b>같은 버튼</b>은 여러 번 눌러도 돼요.',
      start: PT + ST + '\nt.pensize(6)\n', fullAnswer: false,
      solution: PT + ST + '\nt.pensize(6)\n' + code('for i in range(10):', '    t.forward(25)', '    t.penup()', '    t.forward(25)', '    t.pendown()') + '\n',
      bank: ['t.forward(25)', 't.pendown()', 'for i in range( ):', 't.penup()', 't.forward(50)', 't.circle(25)'],
      clue: '┄ 점선 한 칸을 말로 해 보세요: <b>선 그리기 → 펜 들기 → 선 없이 가기 → 펜 내리기</b>. 이걸 몇 번 하면 길 끝까지 갈까요? 반복 줄은 <b>맨 앞</b>이에요.',
      done: '멋진 점선 완성! ┄┄┄ 반복 안에 들고 내리기를 넣었어요. <b>다음 →</b>' },
    dash: Object.assign(fix('점선을 점점선으로', '이번엔 고장 난 게 아니에요! 잘 되는 <b>점선 코드</b>를 <b>바꿔서</b>, 흐린 그림처럼 <b>선은 짧게, 빈 칸은 길게</b> 만들어 보세요.<br>선 한 칸은 <b>10</b>, 빈 칸은 <b>40</b>으로 만들어요. 숫자 <b>두 군데</b>를 바꿔야 해요! 어느 숫자가 <b>선</b>이고 어느 숫자가 <b>빈 칸</b>일까요? 먼저 ▶ 실행해서 확인해 보세요.',
      code(ST, 't.pensize(6)', 'for i in range(10):', '    t.forward(25)', '    t.penup()', '    t.forward(25)', '    t.pendown()'),
      code(ST, 't.pensize(6)', 'for i in range(10):', '    t.forward(10)', '    t.penup()', '    t.forward(40)', '    t.pendown()'),
      '📏 선을 그리는 칸은 <b>펜을 들기 전</b>의 forward, 빈 칸은 <b>펜을 든 뒤</b>의 forward예요. 숫자를 하나씩 바꿔 실행해 보고, <b>선이 그려지는 칸</b>이 어느 숫자 때문인지 비교해 보세요.'),
      { title: '🔧 바꾸기! 점선을 짧은 점선으로', done: '짧은 점선 완성! 📏 숫자 두 개가 선과 빈 칸의 길이를 정해요. <b>다음 →</b>' }),
    pick: { kind: 'pick', noPrep: true, title: '🧩 골라서 만들기! 징검다리 🪨',
      talk: '처음부터 끝까지 코드를 <b>골라서</b> 만들어요.<br>왼쪽 <b>한글 설명</b>을 읽고, 그 일을 하는 <b>코드</b>를 골라 순서대로 눌러 보세요. 돌 하나 그리고 점프하는 걸 5번 반복해요.',
      steps: [
        { ko: '① 거북이 상자 열기', code: 'import turtle' },
        { ko: '② 거북이를 꺼내 t 라고 부르기', code: 't = turtle.Turtle()' },
        { ko: '③ t 를 거북이 모양으로', code: 't.shape("turtle")' },
        { ko: '④ 거북이를 왼쪽 끝으로 옮기기 (펜을 든 채 옮기고 다시 내려요)', code: ST },
        { ko: '⑤ 펜을 회색으로', code: 't.color("gray")' },
        { ko: '⑥ 5번 해 줘!', code: 'for i in range(5):' },
        { ko: '⑦ 색칠 시작!', code: 't.begin_fill()', indent: 1 },
        { ko: '⑧ 크기 25인 동그라미 (돌)', code: 't.circle(25)', indent: 1 },
        { ko: '⑨ 색칠 끝!', code: 't.end_fill()', indent: 1 },
        { ko: '⑩ 펜 들기', code: 't.penup()', indent: 1 },
        { ko: '⑪ 점프! 110 앞으로', code: 't.forward(110)', indent: 1 },
        { ko: '⑫ 펜 내리기', code: 't.pendown()', indent: 1 },
      ],
      bank: ['t.pendown()', 't.circle(25)', 't.forward(110)', ST, 't.begin_fill()', 'import turtle', 't.color("gray")', 't.end_fill()', 't.shape("turtle")', 'for i in range(5):', 't = turtle.Turtle()', 't.penup()', 't.forward(25)', 't.color("red")', 't.circle(110)'],
      clue: '🪨 돌 하나를 말로 해 보세요: <b>색칠 시작 → 동그라미 → 색칠 끝 → 펜 들기 → 점프 → 펜 내리기</b>. 이 여섯 줄이 <b>반복 안쪽</b>이에요.<br>색칠은 <b>시작 → 그리기 → 끝</b> 순서!',
      done: '징검다리 완성! 🪨🪨🪨 코드 한 줄 한 줄이 무슨 일을 하는지 알고 골랐어요. <b>다음 →</b>' },
    three: { kind: 'goal', challenge: true, title: '🏆 도전! 떨어진 동그라미 3개 ⚪⚪⚪',
      talk: '이번엔 <b>완전히 빈 화면</b>이에요! 흐린 그림처럼 <b>동그라미 3개</b>를 <b>선으로 이어지지 않게</b> 그려 보세요.<br>맨 먼저 <b>거북이부터 데려와야</b> 해요. 동그라미 크기는 <b>30</b>, 다음 동그라미까지는 <b>100</b>만큼 걸어가요.<br>반복을 써도 되고 안 써도 돼요. 그림만 똑같으면 성공!',
      start: '', fullAnswer: true,
      solution: PT + code('for i in range(3):', '    t.circle(30)', '    t.penup()', '    t.forward(100)', '    t.pendown()') + '\n',
      bank: ['t.shape("turtle")', 't.circle( )', 'import turtle', 't = turtle.Turtle()', 't.penup()', 't.forward( )', 't.pendown()', 'for i in range( ):'],
      must: [['import turtle', '그림은 똑같아요! 👍 그런데 맨 위에 <b>거북이 상자를 여는 줄</b>이 빠졌어요.'], ['t.shape("turtle")', '그림은 똑같아요! 👍 그런데 화살표가 그리고 있어요. <b>거북이 모양으로 바꾸는 줄</b>을 넣어 보세요.']],
      clue: '⚪ 동그라미 하나를 말로 해 보세요: <b>동그라미 → 펜 들기 → 걸어가기 → 펜 내리기</b>. 이걸 몇 번 하면 3개가 될까요?<br>🐢 첫머리 3줄: <b>상자 열기 → 거북이 꺼내기 → 거북이 모양</b>.',
      done: '빈 화면에서 스스로 만들어 냈어요! 🏆 <b>다음 →</b>' },
  };
  delete E[3].review; delete E[3].challenge; delete E[3].insert;
  Object.assign(E[3], {
    showPrep: true,
    // 원래 미션에서 남긴 것: 0 미리보기, 6 자유 (빈 화면으로 바꿈. 나머지는 모두 새로 짰다)
    rebuild: b => [b[0], P3.up, P3.down, P3.write, P3.two, P3.fixDown, P3.fixUp, P3.dots, P3.dash, P3.pick, P3.three, Object.assign({}, b[6], { title: '나만의 그림 만들기 🎨', code: '', placeholder: '여기에 직접 써 보세요!  🐢 거북이 데려오기 3줄부터 시작해요', talk: '이번엔 <b>완전히 빈 화면</b>이에요! 오늘 배운 <b>펜 들기와 내리기</b>로 <b>떨어진 그림</b>을 마음대로 그려 보세요.<br>맨 먼저 <b>거북이 데려오기 3줄</b>부터 써요. 점선, 징검다리, 떨어진 도형 무엇이든 좋아요!' })],
  });

  const BOX4 = (size = '80') => ({ box: [G('for i in range(4):', '4번 해 줘!'), BOX(G(`t.forward(${size})`, `앞으로 ${size}`), G('t.left(90)', '왼쪽으로 돌기'))], label: '📦 square 명령 상자 안' });
  // ---------- 4차시: 1·2·3차시 방식으로 통째로 다시 짰다 ----------
  // 명령 만들기(def)를 따라 써 보고 → 부르기 → 직접 쓰기 → 조립 → 고치기(괄호·이름·상자 안 숫자) →
  // 바꾸기 → 코드 고르기 → 빈 화면에서 집 짓기(네모·세모 명령 2개)로 이어 간다.
  const SL = ST + '\nt.pensize(3)';   // 흐린 그림이 잘 보이게 펜을 조금 굵게 (채점은 같은 칸 비교라 크게 너그러워지지 않는다)
  const SQ8 = code('def square():', '    for i in range(4):', '        t.forward(80)', '        t.left(90)');
  const TR8 = code('def triangle():', '    for i in range(3):', '        t.forward(80)', '        t.left(120)');
  const JMP = (n) => code('t.penup()', `t.forward(${n})`, 't.pendown()');
  const P4 = {
    def: { title: '새 명령 가르치기 📦',
      talk: '거북이는 <b>"네모"</b> 라는 말을 몰라요. 그래서 네모를 그리려면 매번 앞으로·돌기를 4번 말해야 했죠.<br>'
        + '<b>def</b> 는 <b>"새 명령을 만들게!"</b> 라는 뜻이에요. <b>def square():</b> 는 "square(네모) 라는 명령을 만들게" 라는 말이에요.<br>'
        + '<span class="small">✍️ 노란 상자 안에는 네모 그리는 방법이 들어 있어요. 맨 위 줄을 <b>흐린 글씨</b> 위에 따라 쓰고 ▶ 실행해 보세요.</span>',
      chips: [['def', '새 명령 만들게'], ['square', '명령 이름'], ['():', '상자 시작!']],
      lines: [{ prep: true }, { type: 'def square():', note: '"square" 명령 만들기' }, BOX4()],
      done: '어? <b>아무것도 안 그려졌죠?</b> 🤔<br>거북이에게 네모 그리는 법을 <b>가르쳐 주기만</b> 했기 때문이에요. 이제 "해 봐!" 하고 불러야 해요. <b>다음 →</b>' },
    call: { title: '명령 부르기 ▶️',
      talk: '명령을 만들었으면 이제 <b>불러야</b> 해요. 상자 <b>밖</b>에 명령 이름을 쓰면 거북이가 그 명령을 <b>실행</b>해요.<br>이름 뒤의 괄호 <b>()</b> 는 <b>"지금 해!"</b> 라는 뜻이에요. 흐린 글씨 위에 따라 써 보세요.',
      chips: [['square', '네모 명령'], ['()', '지금 해!']],
      sentence: '🗣️ "거북아, 네모 그려!"',
      lines: [{ prep: true }, G('def square():', '"square" 명령 만들기'), BOX4(), { type: 'square()', note: '네모 명령 실행!' }],
      done: '네모가 나왔어요! ⬜ 한 줄로 네모를 그렸어요! <b>다음 →</b>' },
    again: { title: '한 번 더 부르기 ✏️',
      talk: '한 번 만든 명령은 <b>몇 번이든</b> 부를 수 있어요. 이번엔 보여 주는 글씨가 없어요.<br>펜을 들고 점프한 다음, <b>두 번째 네모</b>를 그리는 줄을 <b>직접</b> 써 보세요.',
      lines: [{ prep: true }, G('def square():', '"square" 명령 만들기'), BOX4(), G('square()', '네모 1'), G('t.penup()', '펜 들기'), G('t.forward(150)', '옆으로 점프'), G('t.pendown()', '펜 내리기'),
        { write: 'square()', note: '네모 2', placeholder: '✏️ 네모 명령을 부르는 줄을 직접 써 보세요' }],
      done: '네모가 2개! ⬜⬜ 네모 그리는 4줄을 또 쓸 필요가 없었죠? <b>다음 →</b>' },
    mine: { title: '내 명령 만들기 🔺',
      talk: '이번엔 <b>세모 명령</b>이에요. 노란 상자 안에는 세모 그리는 방법이 들어 있어요.<br>이름을 <b>triangle</b> 로 붙여서 <b>명령을 만드는 줄</b>과 <b>명령을 부르는 줄</b>을 둘 다 직접 써 보세요.',
      lines: [{ prep: true },
        { write: 'def triangle():', note: '"triangle" 명령 만들기', placeholder: '✏️ 새 명령을 만드는 줄을 직접 써 보세요' },
        { box: [G('for i in range(3):', '3번 해 줘!'), BOX(G('t.forward(80)', '앞으로 80'), G('t.left(120)', '세모 각도로 돌기'))], label: '📦 triangle 명령 상자 안' },
        { write: 'triangle()', note: '세모 명령 실행!', placeholder: '✏️ 세모 명령을 부르는 줄을 직접 써 보세요' }],
      done: '내가 만든 명령으로 세모를 그렸어요! 🔺 이제 거북이는 triangle 이라는 말도 알아요. <b>다음 →</b>' },
    three: { kind: 'goal', title: '🧩 조립하기! 네모 3개 나란히',
      talk: '<b>square</b> 명령은 이미 만들어져 있어요. 단어 버튼으로 흐린 그림처럼 <b>네모 3개</b>를 <b>선으로 이어지지 않게</b> 나란히 그려 보세요.<br>네모와 네모 사이는 <b>150</b>만큼 옮겨 가요. 반복을 써도 되고 안 써도 돼요.',
      start: PT + SL + '\n' + SQ8 + '\n', solution: PT + SL + '\n' + SQ8 + '\n' + code('for i in range(3):', '    square()', '    t.penup()', '    t.forward(150)', '    t.pendown()') + '\n',
      bank: ['t.pendown()', 'square()', 't.forward(150)', 'for i in range( ):', 't.penup()', 't.forward(80)', 't.left(90)'],
      clue: '⬜ 네모 하나를 말로 해 보세요: <b>네모 그리기 → 펜 들기 → 옆으로 가기 → 펜 내리기</b>. 이걸 몇 번 하면 3개가 될까요?<br>펜을 든 채로 걸으려면 걷기 <b>전에</b> 무엇을 해야 하죠?',
      done: '네모 3개 완성! ⬜⬜⬜ 명령을 한 번 만들어 두니 <b>부르기만</b> 하면 돼요. <b>다음 →</b>' },
    small: Object.assign(fix('네모를 작게', '이번엔 고장 난 게 아니에요! 네모 2개를 그리는 잘 되는 코드예요. 그런데 흐린 그림은 네모가 <b>더 작아요</b> (한 변이 <b>50</b>).<br>▶ 실행해서 확인하고, 코드에서 <b>숫자 한 군데만</b> 바꿔서 두 네모가 <b>모두</b> 작아지게 해 보세요. 어디를 바꿔야 할까요?',
      code(SL, 'def square():', '    for i in range(4):', '        t.forward(100)', '        t.left(90)', '', 'square()', JMP(150), 'square()'),
      code(SL, 'def square():', '    for i in range(4):', '        t.forward(50)', '        t.left(90)', '', 'square()', JMP(150), 'square()'),
      '📏 네모 크기를 정하는 숫자는 <b>네모를 그리는 방법이 들어 있는 상자</b> 안에 있어요. 숫자를 하나씩 바꿔 실행해 보고, 네모가 <b>작아지는 숫자</b>를 찾아보세요.'),
      { title: '🔧 바꾸기! 네모를 작게', done: '두 네모가 한 번에 작아졌어요! 💪 <b>명령 안</b>의 숫자 <b>하나</b>가 네모 크기를 모두 정해요. 이게 명령 만들기의 힘이에요. <b>다음 →</b>' }),
    paren: fix('네모가 하나뿐이에요', '<b>네모 2개</b>를 그리려고 했는데 하나만 나와요! 😵 에러는 나지 않아요.<br>▶ 실행해서 확인하고, <b>한 군데만</b> 고쳐서 흐린 그림과 똑같이 만들어 보세요.',
      code(SL, SQ8, '', 'square()', JMP(150), 'square'),
      code(SL, SQ8, '', 'square()', JMP(150), 'square()'),
      '🔔 명령을 <b>부를 때</b> 이름 뒤에 꼭 필요한 것이 있었어요. 두 번째 줄을 첫 번째 줄과 <b>글자 하나하나</b> 비교해 보세요.'),
    angle: fix('세모가 다 이상해요', '<b>세모 2개</b>를 나란히 그리려고 했는데 둘 다 세모가 아니에요! 😵<br>▶ 실행해서 확인하고, <b>한 군데만</b> 고쳐서 <b>두 세모를 한꺼번에</b> 고쳐 보세요. 어디를 고치면 될까요?',
      code(SL, 'def triangle():', '    for i in range(3):', '        t.forward(80)', '        t.left(90)', '', 'triangle()', JMP(120), 'triangle()'),
      code(SL, 'def triangle():', '    for i in range(3):', '        t.forward(80)', '        t.left(120)', '', 'triangle()', JMP(120), 'triangle()'),
      '🔺 두 세모는 <b>같은 명령</b>으로 그렸어요. 그럼 고칠 곳은 명령을 부르는 줄일까요, 만들어 둔 상자 안일까요? 세모는 한 바퀴(360)를 <b>3</b>으로 나눠서 돌아요. <b>360 ÷ 3 = ?</b>'),
    name: fix('이름이 달라요', '<b>세모 2개</b>를 그리려고 했는데 <b>빨간 에러</b>가 나요! 😵<br>▶ 실행해서 어느 줄에서 에러가 났는지 확인하고, <b>한 군데만</b> 고쳐 보세요.',
      code(SL, TR8, '', 'triangle()', JMP(120), 'triangel()'),
      code(SL, TR8, '', 'triangle()', JMP(120), 'triangle()'),
      '🔤 에러가 알려 준 줄을 보세요. 명령을 <b>만들 때 붙인 이름</b>과 <b>부를 때 쓴 이름</b>이 글자 하나까지 똑같아야 해요.'),
    pick: { kind: 'pick', noPrep: true, title: '🧩 골라서 만들기! 파란 네모 2개 🟦',
      talk: '처음부터 끝까지 코드를 <b>골라서</b> 만들어요.<br>왼쪽 <b>한글 설명</b>을 읽고, 그 일을 하는 <b>코드</b>를 골라 순서대로 눌러 보세요. 오늘 배운 <b>명령 만들기</b>를 써서 네모 2개를 그려요.',
      steps: [
        { ko: '① 거북이 상자 열기', code: 'import turtle' },
        { ko: '② 거북이를 꺼내 t 라고 부르기', code: 't = turtle.Turtle()' },
        { ko: '③ t 를 거북이 모양으로', code: 't.shape("turtle")' },
        { ko: '④ 거북이를 왼쪽 끝으로 옮기기 (펜을 든 채 옮기고 다시 내려요)', code: ST },
        { ko: '⑤ 펜을 파란색으로', code: 't.color("blue")' },
        { ko: '⑥ "square" 명령 만들기', code: 'def square():' },
        { ko: '⑦ 4번 해 줘!', code: 'for i in range(4):', indent: 1 },
        { ko: '⑧ 앞으로 80', code: 't.forward(80)', indent: 2 },
        { ko: '⑨ 왼쪽으로 돌기', code: 't.left(90)', indent: 2 },
        { ko: '⑩ 네모 명령 실행!', code: 'square()' },
        { ko: '⑪ 펜 들기', code: 't.penup()' },
        { ko: '⑫ 옆으로 점프! 150 앞으로', code: 't.forward(150)' },
        { ko: '⑬ 펜 내리기', code: 't.pendown()' },
        { ko: '⑭ 네모 명령 한 번 더!', code: 'square()' },
      ],
      bank: ['t.pendown()', 'square()', 't.forward(150)', 'def square():', 't.forward(80)', 'for i in range(4):', 't.color("blue")', 'import turtle', 't.left(90)', 't.shape("turtle")', 't.penup()', 't = turtle.Turtle()', ST, 'square()', 't.color("red")', 'for i in range(3):'],
      clue: '🟦 <b>명령을 만들기</b>(def … 상자 안) 가 먼저예요. 명령을 <b>부르는 줄</b>은 그 뒤에 와야 해요. 같은 코드 버튼이 두 번 필요한 곳이 있어요!<br>🖌️ 색은 그림을 그리기 <b>전에</b> 정해요.',
      done: '파란 네모 2개 완성! 🟦🟦 코드 한 줄 한 줄이 무슨 일을 하는지 알고 골랐어요. <b>다음 →</b>' },
    house: { kind: 'goal', challenge: true, title: '🏆 도전! 집 짓기 🏠',
      talk: '이번엔 <b>완전히 빈 화면</b>이에요! 흐린 그림처럼 <b>네모 몸통 위에 세모 지붕</b>이 있는 집을 그려 보세요.<br>맨 먼저 <b>거북이부터 데려와야</b> 해요. 네모와 세모는 <b>한 변이 모두 100</b>이에요. 네모 명령과 세모 명령을 <b>직접 만들어서</b> 불러 보세요.<br><span class="small">지붕은 네모 윗변 왼쪽 끝에서 시작해요. 거북이를 거기까지 어떻게 데려갈까요?</span>',
      start: '', fullAnswer: true,
      solution: PT + code('t.pensize(3)', 'def square():', '    for i in range(4):', '        t.forward(100)', '        t.left(90)', '', 'def triangle():', '    for i in range(3):', '        t.forward(100)', '        t.left(120)', '', 'square()', 't.left(90)', 't.forward(100)', 't.right(90)', 'triangle()') + '\n',
      bank: ['def triangle():', 't.forward( )', 'import turtle', 'def square():', 't = turtle.Turtle()', 't.left( )', 't.right( )', 'square()', 'triangle()', 'for i in range( ):', 't.shape("turtle")'],
      must: [['import turtle', '그림은 똑같아요! 👍 그런데 맨 위에 <b>거북이 상자를 여는 줄</b>이 빠졌어요.'], ['t.shape("turtle")', '그림은 똑같아요! 👍 그런데 화살표가 그리고 있어요. <b>거북이 모양으로 바꾸는 줄</b>을 넣어 보세요.'], ['def ', '그림은 똑같아요! 👍 그런데 이번 도전은 <b>def 로 나만의 명령</b>을 만들어서 그려야 해요.']],
      clue: '🏠 먼저 <b>네모 명령</b>과 <b>세모 명령</b>을 만들어요 (오늘 배운 두 명령!). 그다음 <b>네모를 부르고 → 거북이를 윗변 왼쪽 끝으로 옮기고 → 세모를 불러요.</b><br>🧭 네모를 그리고 나면 거북이는 출발한 자리(왼쪽 아래)에 오른쪽을 보고 있어요. 위로 100 올라가려면 <b>왼쪽으로 돌고 → 앞으로 → 다시 오른쪽을 보게</b> 돌아요.',
      done: '빈 화면에서 스스로 집을 지었어요! 🏆🏠 <b>명령 2개</b>를 직접 만들고 불렀어요. <b>다음 →</b>' },
  };
  delete E[4].review; delete E[4].challenge; delete E[4].insert;
  Object.assign(E[4], {
    showPrep: true,
    // 원래 미션에서 남긴 것: 0 미리보기, 6 자유 (빈 화면으로 바꿈. 나머지는 모두 새로 짰다)
    rebuild: b => [b[0], P4.def, P4.call, P4.again, P4.mine, P4.three, P4.small, P4.paren, P4.angle, P4.name, P4.pick, P4.house, Object.assign({}, b[6], { title: '나만의 그림 만들기 🎨', code: '', placeholder: '여기에 직접 써 보세요!  🐢 거북이 데려오기 3줄부터 시작해요', talk: '이번엔 <b>완전히 빈 화면</b>이에요! 오늘 배운 <b>나만의 명령</b>(def)을 만들어서 마음대로 그려 보세요.<br>맨 먼저 <b>거북이 데려오기 3줄</b>부터 써요. 명령을 한 번 만들고 여러 번 불러서 그림을 꾸며 보세요. 꽃, 눈사람, 마을 무엇이든 좋아요!' })],
  });

  // ---------- 5차시: 1~4차시 방식으로 통째로 다시 짰다 ----------
  // 네모 명령 다시 쓰기 → 돌고 또 그리기 → 버튼으로 조립(길다!) → 반복에 명령 넣기 →
  // 직접 쓰기 → 고치기·바꾸기(횟수·각도·띄어쓰기·색 순서) → 코드 고르기 → 빈 화면에서 세모 꽃
  const FL = 't.pensize(3)\nt.speed(0)';
  const SQF = code('def square():', '    for i in range(4):', '        t.forward(100)', '        t.left(90)');
  const flower = (n, deg, color) => code(FL, ...(color ? [`t.color("${color}")`] : []), SQF, '', `for i in range(${n}):`, '    square()', `    t.left(${deg})`);
  const SQBOX = { box: [G('for i in range(4):', '4번 해 줘!'), BOX(G('t.forward(100)', '앞으로 100'), G('t.left(90)', '왼쪽으로 돌기'))], label: '📦 square 명령 상자 안' };
  const SQCARD = [G('def square():', '"square" 명령 만들기'), SQBOX];
  const FASTG = G('t.speed(0)', '가장 빠르게!');
  const P5 = {
    again: { title: '네모 명령 다시 만들기 ⬜',
      talk: '오늘은 지난 시간에 만든 <b>square(네모)</b> 명령으로 <b>꽃</b>을 피워요.<br>먼저 기억을 살려서 <b>명령을 만드는 줄</b>과 <b>부르는 줄</b>을 직접 써 보세요. 상자 안은 써 있어요.',
      lines: [{ prep: true },
        { write: 'def square():', note: '"square" 명령 만들기', placeholder: '✏️ 새 명령을 만드는 줄을 직접 써 보세요' },
        SQBOX,
        { write: 'square()', note: '네모 명령 실행!', placeholder: '✏️ 네모 명령을 부르는 줄을 직접 써 보세요' }],
      done: '네모 하나! ⬜ 잘 기억하고 있네요. 이제 이 네모로 꽃을 만들어 볼게요. <b>다음 →</b>' },
    twist: { title: '돌고 또 그리기 🔄',
      talk: '네모를 그리고 <b>조금 돈 다음</b> 한 번 더 그리면 어떻게 될까요?<br>두 네모 사이에 <b>왼쪽으로 도는 줄</b>을 직접 써 보세요. 숫자는 <b>마음대로</b>! 여러 번 바꿔 실행해 봐도 좋아요.',
      lines: [{ prep: true }, ...SQCARD, G('square()', '네모 1'),
        { write: 't.left(@)', note: '조금 돌기', placeholder: '✏️ 왼쪽으로 도는 줄을 직접 써 보세요' },
        G('square()', '네모 2')],
      done: '네모 2개가 비스듬히 겹쳤어요! 👀 이걸 계속하면 <b>꽃</b>이 될 것 같죠? <b>다음 →</b>' },
    four: { kind: 'goal', title: '🧩 조립하기! 꽃잎 4장',
      talk: '<b>square</b> 명령은 이미 만들어져 있어요. 단어 버튼으로 흐린 그림처럼 <b>네모 4개</b>를 돌려 가며 그려 보세요.<br>네모를 하나 그릴 때마다 <b>얼마나 돌아야</b> 할까요? 4번 돌면 딱 한 바퀴예요.',
      start: PT + FL + '\n' + SQF + '\n', solution: PT + flower(4, 90) + '\n',
      bank: ['square()', 't.left( )'],
      clue: '🍀 말로 해 보면 <b>네모 → 돌기</b>를 4번이에요.<br>한 바퀴는 360. <b>360 ÷ 4 = ?</b>',
      done: '꽃잎 4장 완성! 🍀 그런데 같은 두 줄을 <b>계속</b> 눌렀죠? 꽃잎이 100장이면…? 😵 <b>다음 →</b>' },
    loop: { title: '"8번 해 줘!" 꽃 피우기 🔁',
      talk: '1차시에 배운 <b>반복</b>을 써요! 반복 <b>상자 안</b>에서 내가 만든 명령도 부를 수 있어요.<br><b>t.speed(0)</b> 은 <b>"가장 빠르게!"</b> 라는 뜻이에요. 흐린 글씨 위에 따라 써 보세요.',
      chips: [['speed(0)', '가장 빠르게'], ['range(8)', '8번'], ['square()', '네모 그려']],
      sentence: '🗣️ "네모 그리고 45만큼 돌기를 8번 해 줘!"',
      lines: [{ prep: true }, { type: 't.speed(0)', note: '가장 빠르게!' }, ...SQCARD,
        { type: 'for i in range(8):', note: '8번 해 줘!' },
        { box: [G('square()', '네모'), G('t.left(45)', '45만큼 돌기')], label: '🔁 반복 상자 안' }],
      done: '꽃이 피었어요! 🌸 16줄이 될 뻔한 걸 <b>3줄</b>로 끝냈어요. <b>다음 →</b>' },
    mine: { title: '내 꽃 돌려 보기 ✏️',
      talk: '이번엔 <b>반복하는 줄</b>과 <b>도는 줄</b>을 직접 써요. 숫자는 <b>마음대로</b>!<br><span class="small">숫자를 바꿔 여러 번 실행해 보세요. <b>반복 횟수 × 도는 숫자 = 360</b> 이면 딱 한 바퀴예요.</span>',
      lines: [{ prep: true }, FASTG, ...SQCARD,
        { write: 'for i in range(@):', note: '몇 번?', placeholder: '✏️ 반복하는 줄을 직접 써 보세요' },
        { box: [G('square()', '네모'), { write: 't.left(@)', note: '돌기', placeholder: '✏️ 왼쪽으로 도는 줄을 직접 써 보세요' }], label: '🔁 반복 상자 안' }],
      done: '내 손으로 만든 꽃이에요! 🌼 <b>다음 →</b>' },
    fewer: fix('꽃이 덜 피었어요', '<b>꽃잎 8장</b>짜리 꽃을 그리려고 했는데 꽃이 덜 피었어요! 😵<br>▶ 실행해서 확인하고, <b>한 군데만</b> 고쳐서 흐린 그림과 똑같이 만들어 보세요.',
      flower(6, 45), flower(8, 45),
      '🌸 45씩 돌아요. 45를 <b>몇 번</b> 더해야 한 바퀴 360이 될까요? 지금은 몇 번 반복하고 있죠?'),
    indent: fix('네모 하나만 보여요', '꽃을 그리려고 했는데 <b>네모 하나</b>만 보여요! 😵 에러는 나지 않아요.<br>▶ 실행해서 확인하고 고쳐 보세요. 힌트: 거북이가 <b>돌기 전에</b> 그린 네모는 모두 어디에 있을까요?',
      code(FL, SQF, '', 'for i in range(8):', '    square()', 't.left(45)'), flower(8, 45),
      '📦 <b>t.left(45)</b> 가 반복 <b>상자 안</b>에 있나요? 상자 안의 줄은 앞에 <b>띄어쓰기 4칸</b>이 있어요.'),
    twelve: Object.assign(fix('꽃잎 12장으로', '이번엔 고장 난 게 아니에요! 꽃잎 8장짜리 꽃이에요. 흐린 그림처럼 <b>꽃잎 12장</b>으로 바꿔 보세요.<br>숫자를 <b>두 군데</b> 바꿔야 해요.',
      flower(8, 45), flower(12, 30),
      '🌼 12번 반복해서 딱 한 바퀴를 돌아야 해요. <b>360 ÷ 12 = ?</b>'),
      { title: '🔧 바꾸기! 꽃잎 12장으로', done: '꽃잎 12장 완성! 🌼 <b>횟수</b>를 바꾸면 <b>도는 숫자</b>도 같이 바꿔야 해요. <b>다음 →</b>' }),
    color: fix('보라색 꽃이 안 나와요', '<b>보라색 꽃</b>을 그리려고 했는데 <b>까만 꽃</b>이 나왔어요! 😵<br>▶ 실행해서 확인하고, 줄의 <b>순서</b>를 고쳐 보세요.',
      code(FL, SQF, '', 'for i in range(8):', '    square()', '    t.left(45)', 't.color("purple")'), flower(8, 45, 'purple'),
      '🖌️ 색연필은 그림을 그리기 <b>전에</b> 골라야 해요. <b>t.color</b> 줄이 어디에 있어야 할까요?'),
    pick: { kind: 'pick', noPrep: true, title: '🧩 골라서 만들기! 주황 꽃 🧡',
      talk: '처음부터 끝까지 코드를 <b>골라서</b> 꽃잎 <b>6장</b>짜리 주황 꽃을 만들어요.<br>왼쪽 <b>한글 설명</b>을 읽고 알맞은 코드를 순서대로 눌러 보세요.',
      steps: [
        { ko: '① 거북이 상자 열기', code: 'import turtle' },
        { ko: '② 거북이를 꺼내 t 라고 부르기', code: 't = turtle.Turtle()' },
        { ko: '③ t 를 거북이 모양으로', code: 't.shape("turtle")' },
        { ko: '④ 가장 빠르게!', code: 't.speed(0)' },
        { ko: '⑤ 펜을 주황색으로', code: 't.color("orange")' },
        { ko: '⑥ "square" 명령 만들기', code: 'def square():' },
        { ko: '⑦ 4번 해 줘!', code: 'for i in range(4):', indent: 1 },
        { ko: '⑧ 앞으로 100', code: 't.forward(100)', indent: 2 },
        { ko: '⑨ 왼쪽으로 돌기 (네모 모서리)', code: 't.left(90)', indent: 2 },
        { ko: '⑩ 6번 해 줘!', code: 'for i in range(6):' },
        { ko: '⑪ 네모 명령 실행!', code: 'square()', indent: 1 },
        { ko: '⑫ 꽃잎 사이만큼 돌기', code: 't.left(60)', indent: 1 },
      ],
      bank: ['t.left(60)', 'for i in range(4):', 't.color("orange")', 'def square():', 'square()', 't.speed(0)', 'import turtle', 't.left(90)', 'for i in range(6):', 't.shape("turtle")', 't.forward(100)', 't = turtle.Turtle()', 't.left(45)', 'for i in range(8):'],
      clue: '🧡 <b>명령 만들기</b>가 먼저, 그다음 <b>반복해서 부르기</b>예요.<br>꽃잎 6장이면 한 번에 <b>360 ÷ 6</b> 만큼 돌아요.',
      done: '주황 꽃 완성! 🧡 처음부터 끝까지 무슨 일을 하는지 알고 골랐어요. <b>다음 →</b>' },
    tri: { kind: 'goal', challenge: true, title: '🏆 도전! 세모 꽃 🌺',
      talk: '이번엔 <b>완전히 빈 화면</b>이에요! 흐린 그림은 <b>세모 12개</b>를 돌려 만든 꽃이에요. 세모 한 변은 <b>100</b>.<br><b>triangle</b> 명령을 직접 만들고, <b>반복</b>해서 불러 보세요. 맨 먼저 <b>거북이부터 데려와야</b> 해요!',
      start: '', fullAnswer: true,
      solution: PT + code('t.pensize(3)', 't.speed(0)', 'def triangle():', '    for i in range(3):', '        t.forward(100)', '        t.left(120)', '', 'for i in range(12):', '    triangle()', '    t.left(30)') + '\n',
      bank: ['def triangle():', 't.forward( )', 'import turtle', 't = turtle.Turtle()', 't.left( )', 'triangle()', 'for i in range( ):', 't.shape("turtle")', 't.speed(0)'],
      must: [['import turtle', '그림은 똑같아요! 👍 그런데 맨 위에 <b>거북이 상자를 여는 줄</b>이 빠졌어요.'], ['t.shape("turtle")', '그림은 똑같아요! 👍 그런데 화살표가 그리고 있어요. <b>거북이 모양으로 바꾸는 줄</b>을 넣어 보세요.'], ['def ', '그림은 똑같아요! 👍 그런데 이번 도전은 <b>def 로 나만의 명령</b>을 만들어서 그려야 해요.']],
      clue: '🔺 먼저 <b>세모 명령</b>(3번 반복, 120씩 돌기)을 만들어요. 그다음 <b>세모 → 조금 돌기</b>를 12번!<br>도는 숫자는 <b>360 ÷ 12</b>.',
      done: '빈 화면에서 스스로 꽃을 피웠어요! 🏆🌺 <b>명령 + 반복</b>, 정말 큰 힘이에요. <b>다음 →</b>' },
  };
  delete E[5].review; delete E[5].challenge; delete E[5].insert; delete E[5].clues;
  Object.assign(E[5], {
    showPrep: true,
    // 원래 미션에서 남긴 것: 0 미리보기, 6 자유 (빈 화면으로 바꿈. 나머지는 모두 새로 짰다)
    rebuild: b => [b[0], P5.again, P5.twist, P5.four, P5.loop, P5.mine, P5.fewer, P5.indent, P5.twelve, P5.color, P5.pick, P5.tri, Object.assign({}, b[6], { title: '나만의 꽃 만들기 🎨', code: '', placeholder: '여기에 직접 써 보세요!  🐢 거북이 데려오기 3줄부터 시작해요', talk: '이번엔 <b>완전히 빈 화면</b>이에요! 네모, 세모 등 <b>내 명령</b>을 만들고 돌려 가며 <b>나만의 꽃</b>을 피워 보세요.<br>맨 먼저 <b>거북이 데려오기 3줄</b>부터 써요. <b>반복 횟수 × 도는 숫자 = 360</b> 이면 딱 한 바퀴예요. 색깔도 바꿔 보세요!' })],
  });
})();

// ====================================================================================
// 6~30차시: 1~5차시와 같은 방식으로 통째로 다시 짰다.
// 순서: 미리보기 → 따라 쓰기·직접 쓰기 → 고치기·바꾸기 → 골라서 만들기 → 도전 → 자유
// ====================================================================================
(function () {
  const E = window.LESSON_EXTRAS;
  const PT = 'import turtle\nt = turtle.Turtle()\nt.shape("turtle")\n';
  const J = (...a) => a.filter(x => x !== null).join('\n');
  // 바꿔 쓰기: 고장 난 코드를 정답에서 만든다. 못 찾으면 콘솔에 알려 준다.
  const sub = (s, a, b) => { if (!s.includes(a)) console.error('extras.js: 바꿀 글자를 못 찾았어요 → ' + a); return s.replace(a, b); };

  // 카드: 한 줄에 하나. 'T:' 따라 쓰기, 'W:' 직접 쓰기, 그 밖은 써 있는 줄. '  ## ' 뒤는 설명. 들여쓰기는 상자, { } 는 접기
  function lines(src) {
    const root = [], stack = [{ depth: 0, list: root }];
    let fold = null;
    src.replace(/^\n+|\s+$/g, '').split('\n').forEach(raw => {
      if (raw === '{') { fold = []; stack[0].list.push({ fold: fold, title: '이미 만든 코드' }); stack.length = 1; stack.push({ depth: 0, list: fold }); return; }
      if (raw === '}') { fold = null; stack.length = 1; return; }
      const sp = raw.match(/^ */)[0].length / 4;
      let [text, note] = raw.trim().split('  ## ');
      while (stack.length > 1 && stack[stack.length - 1].depth > sp) stack.pop();
      let top = stack[stack.length - 1];
      while (top.depth < sp) { const box = []; top.list.push({ box }); top = { depth: top.depth + 1, list: box }; stack.push(top); }
      const o = text.startsWith('T:') ? { type: text.slice(2) }
        : text.startsWith('W:') ? { write: text.slice(2), placeholder: '✏️ 이 줄을 직접 써 보세요' }
          : { given: text };
      if (note) o.note = note;
      top.list.push(o);
    });
    return root;
  }
  const card = (title, talk, src, done, extra) => Object.assign({ title, talk, lines: [{ prep: true }, ...lines(src)], done: done + ' <b>다음 →</b>' }, extra);
  const goal = (title, talk, start, solution, clue, done, extra) => Object.assign({ kind: 'goal', title, talk, start: PT + start + '\n', solution: PT + solution + '\n', clue, done: done + ' <b>다음 →</b>' }, extra);
  const RUN = '<br>▶ 먼저 실행해서 무엇이 잘못됐는지 보고, 흐린 그림과 똑같이 고쳐 보세요.';
  // 고치기: good 에서 a 를 b 로 망가뜨린 코드를 준다
  const fix = (title, talk, good, a, b, clue, extra) => goal('🔧 고치기! ' + title, talk + RUN, sub(good, a, b), good, clue, '버그를 찾아 고쳤어요! 🔧', extra);
  const change = (title, talk, from, to, clue, extra) => goal('🔧 바꾸기! ' + title, talk, from, to, clue, '원하는 대로 바꿨어요! 💪', extra);
  const boss = (title, talk, start, solution, clue, extra) => goal('🏆 도전! ' + title, talk, start, solution, clue, '스스로 해냈어요! 🏆', Object.assign({ challenge: true }, extra));
  // 골라서 만들기: rows 는 '코드  ## 한글 설명', 들여쓰기는 그대로. head 는 이미 써 있는 앞부분
  function pick(title, talk, head, rows, more, clue, extra) {
    const steps = rows.replace(/^\n+|\s+$/g, '').split('\n').map((r, i) => {
      const [c, ko] = r.trim().split('  ## ');
      return { ko: '①②③④⑤⑥⑦⑧⑨⑩⑪⑫⑬⑭⑮'[i] + ' ' + ko, code: c, indent: r.match(/^ */)[0].length / 4 };
    });
    const mix = s => [...s].reduce((h, ch) => (h * 31 + ch.charCodeAt(0)) % 9973, 7);
    const bank = steps.map(s => s.code).concat(more).sort((x, y) => mix(x) - mix(y));
    return Object.assign({ kind: 'pick', title: '🧩 골라서 만들기! ' + title, talk, head, steps, bank, clue, done: '한 줄 한 줄 뜻을 알고 골랐어요! 🧩 <b>다음 →</b>' }, extra);
  }
  // 미션 목록: 원래 미리보기(첫 미션)와 자유(마지막 미션)는 남긴다
  // 글씨·점수·게임처럼 작은 차이가 중요한 차시는 점 단위로 엄격하게 비교한다 (strict)
  const STRICT = [11, 18, 19, 21, 22, 24, 25, 28, 30];
  // 뱀 차시(25~29)는 안 쓰는 거북이 t 가 가운데에 남지 않게, 거북이 데려오기 3줄을 빼고 import 만 둔다
  const noT = m => { if (m.kind === 'goal') { m.start = m.start.replace(PT, 'import turtle\n'); m.solution = m.solution.replace(PT, 'import turtle\n'); m.fullAnswer = true; } if (m.kind === 'pick') { m.noPrep = true; m.head = 'import turtle\n' + m.head; } };
  const set = (n, list) => { if (n >= 25 && n <= 29) list.forEach(noT); if (STRICT.includes(n)) list.forEach(m => { if (m.kind === 'goal') m.strict = true; }); E[n] = { showPrep: true, rebuild: b => [b[0], ...list, b[b.length - 1]] }; };

  // ---------- 6차시: 키보드로 조종하기 ----------
  {
    const DIR = (name, deg, step = 50) => J(`def ${name}():`, `    t.setheading(${deg})`, `    t.forward(${step})`);
    const KEY = (f, k) => `turtle.onkey(${f}, "${k}")`;
    const UD = J('t.pensize(3)', DIR('go_up', 90), DIR('go_down', 270), DIR('go_right', 0), KEY('go_up', 'Up'), KEY('go_down', 'Down'), KEY('go_right', 'Right'), 'turtle.listen()');
    const play = { seq: ['Up', 'Right', 'Right', 'Down', 'Right'] };
    set(6, [
      card('방향 숫자 🧭', '<b>setheading</b> 은 "이 방향을 봐!" 예요. 0은 오른쪽, 90은 위, 180은 왼쪽, 270은 아래.<br>거북이가 보고 싶은 방향을 직접 써 보세요.',
        `W:t.setheading(@)  ## 방향 보기\nt.forward(100)  ## 앞으로 100`, '숫자만 바꿔도 가는 방향이 달라져요!'),
      card('위로 가는 명령 만들기 ⬆️', '키를 눌렀을 때 할 일을 <b>명령</b>으로 만들어요. 명령 이름 줄을 직접 쓰고, 상자 안 두 줄도 직접 써 보세요.',
        `W:def go_up():  ## "go_up" 명령 만들기\n    W:t.setheading(90)  ## 위를 봐\n    W:t.forward(50)  ## 앞으로 50\nW:go_up()  ## 한 번 불러 보기`, '위로 가는 명령 완성!'),
      card('키와 명령 연결하기 🔗', '<b>onkey</b> 는 "이 키를 누르면 이 명령을 해!" 라는 뜻이에요. <b>listen</b> 은 "키보드를 듣고 있어!" 예요.<br>따라 쓰고 실행한 뒤, 무대를 한 번 누르고 <b>↑ 키</b>를 눌러 보세요.',
        `def go_up():\n    t.setheading(90)\n    t.forward(50)\nT:turtle.onkey(go_up, "Up")  ## ↑ 키 → go_up\nT:turtle.listen()  ## 귀 열기`, '내 키보드로 거북이가 움직여요! 🎮'),
      fix('아래 키가 위로 가요', '↓ 키를 눌렀는데 거북이가 <b>위로</b> 가요! 😵', UD, DIR('go_down', 270), DIR('go_down', 90), '🧭 아래쪽을 보는 숫자는 몇이죠? <b>go_down</b> 명령 안을 보세요.', { play }),
      fix('키가 안 먹어요', '키를 눌러도 거북이가 <b>꼼짝도 안 해요!</b> 😵 에러도 없어요.', UD, '\nturtle.listen()', '', '👂 거북이가 키보드를 <b>듣고</b> 있나요? 맨 아래에 필요한 한 줄이 있었죠.', { play }),
      fix('키가 바뀌었어요', '↑ 와 → 를 누르면 <b>서로 반대로</b> 움직여요! 😵', UD, J(KEY('go_up', 'Up'), KEY('go_down', 'Down'), KEY('go_right', 'Right')), J(KEY('go_right', 'Up'), KEY('go_down', 'Down'), KEY('go_up', 'Right')), '🔗 onkey 줄에서 <b>명령 이름</b>과 <b>키 이름</b>의 짝을 하나씩 확인해 보세요.', { play }),
      change('위로는 성큼성큼', '고장은 아니에요! <b>↑ 키</b>를 누를 때만 <b>100</b>씩 가게 바꿔 보세요.', UD, sub(UD, DIR('go_up', 90), DIR('go_up', 90, 100)), '📏 얼마나 가는지는 명령 <b>안</b>의 forward 숫자가 정해요. 어느 명령일까요?', { play }),
      pick('← 키 달기', '위로 가는 키는 이미 있어요. <b>← 키</b>를 누르면 왼쪽으로 가게 만들어 보세요.', J(DIR('go_up', 90), KEY('go_up', 'Up')), `
def go_left():  ## "go_left" 명령 만들기
    t.setheading(180)  ## 왼쪽을 봐
    t.forward(50)  ## 앞으로 50
turtle.onkey(go_left, "Left")  ## ← 키를 누르면 go_left
turtle.listen()  ## 귀 열기`, ['t.setheading(0)', 'turtle.onkey(go_left, "Up")'], '🧭 왼쪽은 180이에요. 명령을 <b>먼저 만들고</b> 키에 연결해요.'),
      boss('← 키를 스스로 달기 ⬅️', '↑ ↓ → 키는 있어요. <b>← 키</b>만 빠졌어요. 다른 명령을 보고 <b>go_left</b> 를 만들어 연결해 보세요.', UD,
        sub(UD, KEY('go_up', 'Up'), J(DIR('go_left', 180), KEY('go_left', 'Left'), KEY('go_up', 'Up'))), '① def 로 go_left 만들기 → ② onkey 로 "Left" 에 연결하기. <b>listen 줄 위</b>에 써 보세요.', { play: { seq: ['Up', 'Left', 'Left', 'Down', 'Left'] } }),
    ]);
  }

  // ---------- 7차시: 키보드 그림판 ----------
  {
    const DIR = (name, deg) => J(`def ${name}():`, `    t.setheading(${deg})`, `    t.forward(60)`);
    const ACT = (name, line) => J(`def ${name}():`, `    ${line}`);
    const KEY = (f, k) => `turtle.onkey(${f}, "${k}")`;
    const GOOD = J('t.pensize(4)', DIR('go_up', 90), DIR('go_right', 0), DIR('go_down', 270), ACT('pen_up', 't.penup()'), ACT('pen_down', 't.pendown()'), ACT('color_red', 't.color("red")'),
      KEY('go_up', 'Up'), KEY('go_right', 'Right'), KEY('go_down', 'Down'), KEY('pen_up', 'u'), KEY('pen_down', 'd'), KEY('color_red', 'r'), 'turtle.listen()');
    const play = { seq: ['Up', 'u', 'Right', 'd', 'Down', 'r', 'Right', 'Up'] };
    const BASE7 = J(DIR('go_up', 90), DIR('go_right', 0), KEY('go_up', 'Up'), KEY('go_right', 'Right'), 'turtle.listen()');
    const ERASE = J('t.pensize(4)', DIR('go_up', 90), DIR('go_right', 0), ACT('erase', 't.clear()'), KEY('go_up', 'Up'), KEY('go_right', 'Right'), KEY('erase', 'c'), 'turtle.listen()');
    set(7, [
      card('펜 들기 키 ⬆️', '<b>u</b> 키를 누르면 펜을 들게 해 봐요. 명령 만들기와 키 연결을 직접 써 보세요.',
        `W:def pen_up():  ## 명령 만들기\n    W:t.penup()  ## 펜 들기\nW:turtle.onkey(pen_up, "u")  ## u 키에 연결\nturtle.listen()`, 'u 키로 펜을 들 수 있어요!'),
      card('지우개 키 🧽', '<b>clear</b> 는 "그린 것을 모두 지워!" 예요. 새 단어니까 따라 써 보세요.',
        `t.circle(60)\ndef erase():\n    T:t.clear()  ## 모두 지우기\nturtle.onkey(erase, "c")\nturtle.listen()`, '실행하고 무대를 누른 뒤 c 를 눌러 보세요!'),
      fix('펜이 안 내려와요', '<b>d</b> 키로 펜을 내렸는데 선이 안 그려져요! 😵', GOOD, ACT('pen_down', 't.pendown()'), ACT('pen_down', 't.penup()'), '🖊️ <b>pen_down</b> 명령 안에서 실제로 무엇을 하고 있나요?', { play }),
      fix('빨간색 키가 안 돼요', '<b>r</b> 키를 눌러도 색이 안 바뀌어요! 😵', GOOD, KEY('color_red', 'r'), KEY('color_red', 'R'), '⌨️ 키 이름은 <b>큰 글자와 작은 글자</b>가 달라요.', { play }),
      fix('지우개가 안 지워져요', '<b>c</b> 키를 눌렀는데 그림이 그대로예요! 😵', ERASE, ACT('erase', 't.clear()'), ACT('erase', 't.penup()'), '🧽 모두 지우는 단어는 <b>clear</b> 였어요. erase 명령 안을 보세요.', { play: { seq: ['Up', 'Right', 'c', 'Up', 'Right'] } }),
      change('빨강을 파랑으로', '이번엔 <b>r</b> 대신 <b>b</b> 키를 누르면 <b>파란색</b>이 되게 바꿔 보세요. 세 군데를 바꿔요(이름·색·키).', GOOD,
        sub(sub(GOOD, ACT('color_red', 't.color("red")'), ACT('color_blue', 't.color("blue")')), KEY('color_red', 'r'), KEY('color_blue', 'b')), '🎨 명령 안의 색, 명령 이름, onkey 의 이름과 키를 모두 맞춰야 해요.', { play: { seq: ['Up', 'b', 'Right', 'Down', 'Right'] } }),
      pick('초록색 키', '<b>g</b> 키를 누르면 초록색이 되게 만들어 보세요.', BASE7, `
def color_green():  ## 초록색 명령 만들기
    t.color("green")  ## 펜을 초록색으로
turtle.onkey(color_green, "g")  ## g 키에 연결`, ['t.color("red")', 'turtle.onkey(color_green, "c")'], '명령을 만들고 → 키에 연결해요.'),
      boss('펜 들기·내리기 달기 ✏️', '<b>u</b> 키는 펜 들기, <b>d</b> 키는 펜 내리기! 두 명령을 만들고 연결해 보세요.', sub(BASE7, '\nturtle.listen()', '\n\n\nturtle.listen()'),
        sub(BASE7, 'turtle.listen()', J(ACT('pen_up', 't.penup()'), ACT('pen_down', 't.pendown()'), KEY('pen_up', 'u'), KEY('pen_down', 'd'), 'turtle.listen()')), '명령 2개(pen_up, pen_down)와 onkey 2줄이 필요해요.', { play: { seq: ['Up', 'u', 'Right', 'd', 'Up', 'Right'] } }),
    ]);
  }

  // ---------- 8차시: 랜덤 도장 찍기 ----------
  {
    const P = { play: {} };
    const LOOP = (n, x = 250, y = 150) => J('import random', 't.speed(0)', 't.penup()', `for i in range(${n}):`, `    x = random.randint(-${x}, ${x})`, `    y = random.randint(-${y}, ${y})`, '    t.goto(x, y)', '    t.stamp()');
    const THREE = J('t.penup()', 't.goto(-150, 0)', 't.stamp()', 't.goto(0, 100)', 't.stamp()', 't.goto(150, 0)', 't.stamp()');
    set(8, [
      card('그곳으로 가! 📍', '<b>goto(가로, 세로)</b> 는 "그 자리로 가!" 예요. 가운데가 (0, 0), 오른쪽·위가 + 예요.',
        `t.penup()\nT:t.goto(100, 50)  ## 오른쪽 100, 위 50`, '선 없이 그 자리로 갔어요!'),
      card('도장 찍기 🐾', '<b>stamp</b> 는 거북이 모양 도장을 찍어요. 도장 2개를 직접 써서 찍어 보세요.',
        `t.penup()\nW:t.goto(-100, 0)  ## 왼쪽으로\nW:t.stamp()  ## 도장!\nW:t.goto(100, 0)  ## 오른쪽으로\nW:t.stamp()  ## 도장!`, '도장 2개 콩콩! 🐾'),
      card('주사위 굴리기 🎲', '<b>random.randint(1, 6)</b> 은 1부터 6 사이 숫자를 아무거나 골라요. 여러 번 실행해 보세요!',
        `T:import random\nt.penup()\nT:x = random.randint(-200, 200)  ## 아무 숫자를 x 상자에\nt.goto(x, 0)\nt.stamp()`, '실행할 때마다 자리가 달라져요!'),
      fix('도장이 하나 빠졌어요', '도장 <b>3개</b>를 찍으려고 했는데 가운데 것이 없어요! 😵', THREE, 't.goto(0, 100)\nt.stamp()', 't.goto(0, 100)', '🐾 자리로 간 다음에는 무엇을 해야 하죠? 세 자리를 하나씩 확인해 보세요.'),
      fix('줄이 생겨 버렸어요', '도장만 찍으려고 했는데 <b>선이 마구</b> 그려져요! 😵', LOOP(15), '\nt.penup()', '', '✏️ 움직이기 전에 펜을 어떻게 해야 할까요?', P),
      fix('도장이 하나뿐이에요', '도장 <b>15개</b>를 찍으려고 했는데 하나만 보여요! 😵', LOOP(15), '    t.stamp()', 't.stamp()', '📦 stamp 가 반복 <b>상자 안</b>에 있나요? 띄어쓰기 4칸!', P),
      change('가로로 긴 도장밭', '도장이 <b>30개</b>가 되게, 그리고 세로는 <b>-30 부터 30</b> 사이에만 찍히게 바꿔 보세요.', LOOP(15), LOOP(30, 250, 30), '🔁 몇 번 = range 숫자, 세로 = <b>y</b> 를 고르는 randint 숫자.', P),
      pick('랜덤 도장 8개', '아무 데나 도장 <b>8개</b>를 찍는 코드를 골라 만들어 보세요.', null, `
import random  ## 랜덤 상자 열기
t.penup()  ## 펜 들기
for i in range(8):  ## 8번 해 줘
    x = random.randint(-250, 250)  ## 가로 자리 고르기
    y = random.randint(-150, 150)  ## 세로 자리 고르기
    t.goto(x, y)  ## 그 자리로 가기
    t.stamp()  ## 도장 찍기`, ['t.pendown()', 'for i in range(15):'], '자리를 <b>먼저 고르고</b> → 가서 → 찍어요.', P),
      boss('파란 도장 20개 💙', '<b>파란색</b> 거북이 도장 <b>20개</b>를 아무 데나 찍어 보세요. 가로 -250~250, 세로 -150~150이에요.<br>x 를 먼저 고르고 y 를 고르세요.', J('import random', ''),
        sub(LOOP(20), 't.speed(0)', J('t.speed(0)', 't.color("blue")')), '펜 색 → 펜 들기 → 20번 반복 상자 안에서 x, y 고르기 → goto → stamp', { play: {}, must: [['randint', '그림은 같아요! 👍 그런데 이번엔 <b>random.randint</b> 로 자리를 골라야 해요.']] }),
    ]);
  }

  // ---------- 9차시: 마우스 마법 지팡이 ----------
  {
    const MAGIC = (...body) => J('def magic(x, y):', ...body.map(b => '    ' + b));
    const GOOD = J('t.penup()', 't.color("purple")', MAGIC('t.goto(x, y)', 't.stamp()'), 'turtle.onscreenclick(magic)');
    const play = { seq: [[-150, 60], [0, -60], [150, 60]] };
    set(9, [
      card('클릭하면 거기로! 🖱️', '<b>onscreenclick</b> 은 "화면을 누르면 이걸 해!" 예요. 따라 쓰고 실행한 뒤 무대를 눌러 보세요.',
        `T:turtle.onscreenclick(t.goto)  ## 누른 곳으로 가기`, '누르는 곳마다 거북이가 따라와요!'),
      card('나만의 마법 만들기 🪄', '누른 곳의 자리가 <b>x, y</b> 에 담겨서 들어와요. 그 자리로 가서 도장 찍는 마법을 직접 써 보세요.',
        `t.penup()\nW:def magic(x, y):  ## 마법 명령 만들기\n    W:t.goto(x, y)  ## 누른 자리로\n    W:t.stamp()  ## 도장!\nW:turtle.onscreenclick(magic)  ## 클릭에 연결`, '내 마법 지팡이 완성! 🪄'),
      fix('도장이 안 찍혀요', '누를 때마다 도장이 찍혀야 하는데 <b>아무것도 안 남아요!</b> 😵', GOOD, MAGIC('t.goto(x, y)', 't.stamp()'), MAGIC('t.goto(x, y)'), '🐾 magic 명령 안에 도장 찍는 줄이 있나요?', { play }),
      fix('선이 따라다녀요', '도장만 찍고 싶은데 <b>선</b>까지 그려져요! 😵', GOOD, 't.penup()\n', '', '✏️ 움직이기 전에 펜을 들어야 해요.', { play }),
      fix('한 박자 늦어요', '누른 곳이 아니라 <b>그 전 자리</b>에 도장이 찍혀요! 😵', GOOD, MAGIC('t.goto(x, y)', 't.stamp()'), MAGIC('t.stamp()', 't.goto(x, y)'), '🔀 먼저 <b>가고</b> 나서 찍어야 해요. 상자 안 두 줄의 순서를 보세요.', { play }),
      change('선 긋는 지팡이', '이번엔 <b>빨간색 선</b>이 누른 곳을 따라 그려지게 바꿔 보세요. 도장은 그대로 찍어요.', GOOD, sub(sub(GOOD, 't.penup()\n', ''), '"purple"', '"red"'), '선을 긋고 싶으면 펜을 들면 안 되겠죠? 색 이름도 바꿔요.', { play }),
      pick('초록 도장 지팡이', '누른 곳에 <b>초록색</b> 도장을 찍는 지팡이를 만들어 보세요.', null, `
t.penup()  ## 펜 들기
t.color("green")  ## 초록색
def magic(x, y):  ## 마법 명령 만들기
    t.goto(x, y)  ## 누른 자리로
    t.stamp()  ## 도장 찍기
turtle.onscreenclick(magic)  ## 클릭에 연결`, ['t.pendown()', 'turtle.onkey(magic, "m")'], '명령을 만들고 → 클릭에 연결해요.', { play }),
      boss('동그라미 마법 ⭕', '누른 곳마다 <b>반지름 30</b> 동그라미가 그려지게 해 보세요. 옮겨 갈 때는 선이 생기면 안 돼요!', J('def magic(x, y):', '    ', 'turtle.onscreenclick(magic)'),
        J(MAGIC('t.penup()', 't.goto(x, y)', 't.pendown()', 't.circle(30)'), 'turtle.onscreenclick(magic)'), '상자 안 순서: <b>펜 들기 → 가기 → 펜 내리기 → 동그라미</b>', { play }),
    ]);
  }

  // ---------- 10차시: 몇 각형을 그릴까? ----------
  {
    const ASK = 'n = int(turtle.textinput("질문", "몇 각형을 그릴까?"))';
    const BODY = J('for i in range(n):', '    t.forward(80)', '    t.left(360 / n)');
    const GOOD = J('t.pensize(3)', 't.color("purple")', ASK, BODY);
    const P = { play: { ans: '6' } };
    const N = n => J('t.pensize(3)', 't.color("purple")', `n = ${n}`, BODY);
    set(10, [
      card('상자에 숫자 넣기 📦', '<b>n = 5</b> 는 "n 이라는 상자에 5를 넣어" 예요. 아래 반복은 상자 속 숫자를 꺼내 써요. 숫자는 마음대로!',
        `W:n = @  ## 몇 각형?\nfor i in range(n):\n    t.forward(80)\n    t.left(360 / n)  ## 360을 n으로 나눠 돌기`, '숫자 하나로 도형이 정해져요!'),
      card('반복을 직접 쓰기 ✏️', '상자 <b>n</b> 을 쓰는 반복 두 줄을 직접 써 보세요. <b>/</b> 는 나누기예요.',
        `n = 6\nW:for i in range(n):  ## n번 해 줘\n    t.forward(80)\n    W:t.left(360 / n)  ## 한 바퀴를 n으로 나누기`, '6각형 완성!'),
      card('거북이가 물어보게 하기 💬', '<b>textinput</b> 은 질문 창을 띄워요. 대답은 글자라서 <b>int( )</b> 로 숫자로 바꿔요.',
        `T:n = int(turtle.textinput("질문", "몇 각형을 그릴까?"))\nfor i in range(n):\n    t.forward(80)\n    t.left(360 / n)`, '대답한 대로 그려 줘요!'),
      fix('상자를 무시해요', '8각형을 그리려고 <b>n = 8</b> 이라고 했는데 모양이 덜 닫혔어요! 😵', N(8), 'range(n)', 'range(5)', '🔁 몇 번 반복할지도 상자 <b>n</b> 을 써야 해요.'),
      fix('도는 각도가 이상해요', '5각형을 그리려고 했는데 이상한 모양이에요! 😵', N(5), '360 / n', '360 / 4', '↩️ 도는 숫자도 n 에 따라 달라져야 해요.'),
      fix('질문에 답하면 에러', '질문에 6이라고 답했더니 <b>빨간 에러</b>가 나요! 😵', GOOD, ASK, 'n = turtle.textinput("질문", "몇 각형을 그릴까?")', '🔢 대답은 <b>글자</b>예요. 숫자로 바꾸는 <b>int( )</b> 가 필요해요.', P),
      change('10각형 주황색', '흐린 그림은 <b>10각형</b>이고 <b>주황색</b>, 한 변은 <b>50</b>이에요. 바꿔 보세요.', N(6), J('t.pensize(3)', 't.color("orange")', 'n = 10', sub(BODY, 'forward(80)', 'forward(50)')), '숫자 2개와 색 1개를 바꿔요.'),
      pick('묻고 그리기', '질문하고 그 도형을 그리는 코드를 골라 만들어 보세요.', null, `
${ASK}  ## 몇 각형인지 물어 숫자 상자에 넣기
for i in range(n):  ## n번 해 줘
    t.forward(80)  ## 앞으로 80
    t.left(360 / n)  ## 한 바퀴를 n으로 나눠 돌기`, ['t.left(90)', 'for i in range(4):'], '먼저 묻고, 그다음 반복해요.', P),
      boss('색칠한 도형 🎨', '질문해서 받은 <b>n</b> 각형을 <b>금색(gold)</b> 으로 <b>색칠</b>해 보세요. 한 변은 80.', J('', ''),
        J('t.color("gold")', ASK, 't.begin_fill()', BODY, 't.end_fill()'), '색 → 묻기 → 색칠 시작 → 반복 → 색칠 끝', P),
    ]);
  }

  // ---------- 11차시: 커지는 달팽이 ----------
  {
    const SP = (start, n, step, turn = 90, op = '+') => J('t.speed(0)', 't.color("blue")', `size = ${start}`, `for i in range(${n}):`, '    t.forward(size)', `    t.left(${turn})`, `    size = size ${op} ${step}`);
    set(11, [
      card('상자 숫자만큼 걷기 📦', '숫자 대신 <b>상자 이름</b>을 쓰면 상자 속 숫자만큼 걸어요.', `size = 80\nW:t.forward(size)  ## size 만큼 앞으로`, '상자 숫자만큼 걸었어요!'),
      card('상자 숫자 키우기 ✨', '<b>size = size + 20</b> 은 "지금 숫자에 20을 더해서 다시 넣어" 예요.', `size = 50\nt.forward(size)\nt.left(90)\nT:size = size + 20  ## 20 더 크게\nt.forward(size)\nt.left(90)\nW:size = size + 20  ## 한 번 더 키우기\nt.forward(size)`, '갈수록 길어져요!'),
      fix('안 커져요', '달팽이가 점점 커져야 하는데 <b>네모만</b> 그려요! 😵', SP(5, 30, 6), '    size = size + 6', '', '📦 반복할 때마다 상자 숫자를 키우는 줄이 필요해요.'),
      fix('커지는 줄이 밖에 있어요', '커지는 줄은 있는데 <b>네모만</b> 나와요! 😵', SP(5, 30, 6), '    size = size + 6', 'size = size + 6', '📦 그 줄이 반복 <b>상자 안</b>에 있나요?'),
      change('촘촘한 달팽이', '더 <b>촘촘하게</b>! 한 번에 <b>3</b>씩 커지고 <b>60번</b> 도는 달팽이로 바꿔 보세요.', SP(5, 30, 6), SP(5, 60, 3), '숫자 두 군데예요: 몇 번, 얼마씩.'),
      change('작아지는 달팽이', '이번엔 <b>200</b>에서 시작해 <b>6씩 작아지게</b> 바꿔 보세요. 30번 그대로.', SP(5, 30, 6), SP(200, 30, 6, 90, '-'), '시작 숫자를 바꾸고, 더하기를 <b>빼기</b>로!'),
      change('세모 달팽이', '도는 각도를 바꿔 <b>세모 달팽이</b>를 만들어 보세요.', SP(5, 30, 6), SP(5, 30, 6, 120), '세모를 그릴 때 도는 숫자는?'),
      pick('커지는 달팽이', '달팽이를 처음부터 골라 만들어 보세요. 5에서 시작해 5씩, 30번이에요.', null, `
t.speed(0)  ## 가장 빠르게
size = 5  ## 상자에 5 넣기
for i in range(30):  ## 30번 해 줘
    t.forward(size)  ## size 만큼 앞으로
    t.left(90)  ## 왼쪽으로 돌기
    size = size + 5  ## 상자 숫자 키우기`, ['size = size - 5', 't.forward(5)'], '상자를 <b>먼저</b> 만들고 반복 안에서 키워요.'),
      boss('별 달팽이 ⭐', '<b>빨간색</b>으로, <b>144</b>도씩 돌며, <b>10</b>에서 시작해 <b>5씩</b> 커지게 <b>40번</b> 그려 보세요.', J('t.speed(0)', ''),
        J('t.speed(0)', 't.color("red")', 'size = 10', 'for i in range(40):', '    t.forward(size)', '    t.left(144)', '    size = size + 5'), '색 → 상자 → 반복(앞으로, 돌기, 키우기)'),
    ]);
  }

  // ---------- 12차시: 색깔 기차 ----------
  {
    const COLS = '["red", "orange", "gold", "green", "blue", "purple"]';
    const DOT = c => J(`    t.color(${c})`, '    t.begin_fill()', '    t.circle(28)', '    t.end_fill()', '    t.penup()', '    t.forward(80)', '    t.pendown()');
    const TRAIN = (list, n, c = 'colors[i]') => J('t.speed(0)', 't.penup()', 't.goto(-240, 0)', 't.pendown()', `colors = ${list}`, `for i in range(${n}):`, DOT(c));
    const GOOD = TRAIN(COLS, 6);
    set(12, [
      card('색깔 기차 만들기 🚂', '<b>colors = [ ... ]</b> 는 색깔 여러 개를 한 줄로 세운 <b>기차</b>예요. 대괄호와 따옴표를 잘 보고 따라 쓰세요.', `T:colors = ["red", "green", "blue"]\nprint(colors)`, '기차 한 대에 색 3개를 태웠어요!'),
      card('칸 번호로 꺼내기 1️⃣', '칸 번호는 <b>0부터</b>! <b>colors[0]</b> 은 첫 번째 칸이에요. 두 번째 칸의 색으로 동그라미를 칠해 보세요.', `colors = ["red", "green", "blue"]\nW:t.color(colors[1])  ## 두 번째 칸 색\nt.begin_fill()\nt.circle(60)\nt.end_fill()`, '두 번째 칸은 1번이에요!'),
      fix('없는 칸을 꺼내요', '파란색(세 번째 칸)으로 칠하려는데 <b>에러</b>가 나요! 😵', J('colors = ["red", "green", "blue"]', 't.color(colors[2])', 't.begin_fill()', 't.circle(60)', 't.end_fill()'), 'colors[2]', 'colors[3]', '🔢 0, 1, 2 … 세 번째 칸은 몇 번일까요?'),
      fix('모두 빨간색이에요', '무지개 기차인데 <b>빨간 동그라미만</b> 나와요! 😵', GOOD, 'colors[i]', 'colors[0]', '🎫 반복할 때마다 번호가 바뀌어야 해요. 번호표 <b>i</b>!'),
      fix('기차가 짧아요', '색이 6개인데 동그라미가 <b>덜</b> 나와요! 😵', GOOD, 'range(6)', 'range(4)', '🔁 색깔 수만큼 반복해야 해요.'),
      change('신호등 기차', '<b>빨강, 금색, 초록</b> 3칸 기차로 바꿔 보세요.', GOOD, TRAIN('["red", "gold", "green"]', 3), '기차 안의 색과 반복 횟수를 함께 바꿔요.'),
      pick('색깔 기차', '파랑·보라·분홍 기차를 골라 만들어 보세요.', J('t.speed(0)'), `
colors = ["blue", "purple", "pink"]  ## 색깔 기차 만들기
for i in range(3):  ## 3번 해 줘
    t.color(colors[i])  ## i번 칸 색 꺼내기
    t.begin_fill()  ## 색칠 시작
    t.circle(28)  ## 동그라미
    t.end_fill()  ## 색칠 끝
    t.penup()  ## 펜 들기
    t.forward(80)  ## 옆 자리로
    t.pendown()  ## 펜 내리기`, ['t.color(colors[0])', 'colors = "blue"'], '기차를 먼저 만들고, i 로 하나씩 꺼내요.'),
      boss('색깔 막대 🌈', '<b>빨강, 주황, 금색, 초록</b> 순서로 <b>길이 100</b> 선을 위로 쌓아 보세요. 선 사이는 <b>30</b>, 굵기 <b>10</b>.<br>왼쪽에서 오른쪽으로 긋고 펜을 든 채 다음 줄로 가요.', J('t.pensize(10)', ''),
        J('t.pensize(10)', 'colors = ["red", "orange", "gold", "green"]', 'for i in range(4):', '    t.color(colors[i])', '    t.forward(100)', '    t.penup()', '    t.goto(0, 30 * i + 30)', '    t.pendown()'), '반복 안: 색 → 앞으로 100 → 펜 들기 → goto(0, 30, 60, 90 …) → 펜 내리기<br>세로 자리는 <b>30 * i + 30</b>'),
    ]);
  }

  // ---------- 13차시: 돌고 도는 색깔 ----------
  {
    const RB = (list, m, n = 8) => J('t.speed(0)', 't.penup()', 't.goto(-240, 0)', 't.pendown()', `colors = ${list}`, `for i in range(${n}):`, `    t.color(colors[i % ${m}])`, '    t.begin_fill()', '    t.circle(20)', '    t.end_fill()', '    t.penup()', '    t.forward(55)', '    t.pendown()');
    const L3 = '["red", "gold", "blue"]', L2 = '["red", "blue"]', L4 = '["red", "gold", "blue", "green"]';
    set(13, [
      card('나머지 맛보기 🍬', '<b>7 % 3</b> 은 "7개를 3개씩 나누고 <b>남는 것</b>" 이에요. 결과는 아래 말풍선에 나와요.', `T:print(7 % 3)  ## 남는 것은?`, '7 을 3개씩 묶으면 1개가 남아요!'),
      card('0 1 2 0 1 2 🔄', '번호를 3으로 나눈 나머지는 <b>0, 1, 2</b> 가 계속 돌아요. 직접 써서 확인해 보세요.', `for i in range(9):\n    W:print(i % 3)  ## 나머지 말하기`, '0 1 2 가 세 번 돌았어요!'),
      card('색깔 기차와 합치기 🚂', '색이 3개뿐이어도 <b>i % 3</b> 을 쓰면 계속 돌려 쓸 수 있어요.', `colors = ["red", "gold", "blue"]\nfor i in range(6):\n    W:t.color(colors[i % 3])  ## 돌아가며 색 꺼내기\n    t.circle(20)\n    t.penup()\n    t.forward(55)\n    t.pendown()`, '색이 돌고 돌아요!'),
      fix('에러가 나요', '동그라미 8개를 3가지 색으로 그리려는데 <b>에러</b>가 나요! 😵', RB(L3, 3), 'colors[i % 3]', 'colors[i]', '🚂 칸은 0, 1, 2 뿐이에요. 번호가 <b>돌아오게</b> 만들어야 해요.'),
      fix('한 색이 안 나와요', '파란색이 <b>한 번도</b> 안 나와요! 😵', RB(L3, 3), 'i % 3', 'i % 2', '색이 3개면 몇으로 나눈 나머지를 써야 할까요?'),
      change('2색 줄무늬', '<b>빨강, 파랑</b> 두 색이 번갈아 나오게 바꿔 보세요.', RB(L3, 3), RB(L2, 2), '기차 안의 색과, % 뒤 숫자를 함께 바꿔요.'),
      change('4색 9개', '<b>초록</b>을 기차 끝에 태워 4색으로 만들고, <b>동그라미 9개</b>를 그려 보세요.', RB(L3, 3), RB(L4, 4, 9), '세 군데: 기차, % 숫자, range 숫자'),
      pick('돌아가는 색', '2가지 색이 번갈아 나오는 동그라미 6개를 골라 만들어 보세요.', 't.speed(0)', `
colors = ["green", "purple"]  ## 색 2개 기차
for i in range(6):  ## 6번 해 줘
    t.color(colors[i % 2])  ## 번갈아 색 꺼내기
    t.circle(20)  ## 동그라미
    t.penup()  ## 펜 들기
    t.forward(50)  ## 옆으로
    t.pendown()  ## 펜 내리기`, ['t.color(colors[i % 3])', 't.color(colors[i])'], '색이 2개면 2로 나눈 나머지!'),
      boss('색깔 네모 꽃 🌸', '<b>빨강·금색·파랑</b>이 돌아가며 나오는 네모 <b>12개</b> 꽃! 네모 한 변 80, 30도씩 돌아요.', J('t.speed(0)', 'colors = ["red", "gold", "blue"]', ''),
        J('t.speed(0)', 'colors = ["red", "gold", "blue"]', 'for i in range(12):', '    t.color(colors[i % 3])', '    for j in range(4):', '        t.forward(80)', '        t.left(90)', '    t.left(30)'), '바깥 반복 12번: 색 고르기 → 네모 그리기(반복 4번) → 30 돌기'),
    ]);
  }

  // ---------- 14차시: 반복 안의 반복 ----------
  {
    const FL = (n, a, c = 'green') => J('t.speed(0)', `t.color("${c}")`, `for i in range(${n}):`, '    for j in range(2):', '        t.circle(100, 90)', '        t.left(90)', `    t.left(${a})`);
    set(14, [
      card('동그라미 조각 🍕', '<b>circle(100, 90)</b> 은 동그라미를 <b>90도만큼만</b> 그려요.', `t.speed(0)\nW:t.circle(100, 90)  ## 동그라미 조각`, '둥근 선 한 조각!'),
      card('잎사귀 만들기 🍃', '조각 2개를 마주 붙이면 잎사귀! 반복 상자를 직접 써 보세요.', `t.speed(0)\nt.color("green")\nW:for j in range(2):  ## 2번 해 줘\n    W:t.circle(100, 90)  ## 조각\n    W:t.left(90)  ## 돌기`, '잎사귀 완성! 🍃'),
      fix('잎이 반쪽이에요', '잎사귀 4장인데 <b>반쪽</b>만 그려져요! 😵', FL(4, 90), 'range(2)', 'range(1)', '🍃 잎사귀 한 장은 조각 <b>몇 개</b>였죠?'),
      fix('잎이 겹쳐요', '잎 4장을 그렸는데 <b>2장처럼</b> 겹쳐 보여요! 😵', FL(4, 90), '\n    t.left(90)', '\n    t.left(180)', '🔄 4장이 한 바퀴에 고르게 놓이려면 한 장마다 <b>360 ÷ 4</b> 만큼 돌아요. 마지막 줄을 보세요.'),
      change('잎사귀 8장', '<b>분홍색</b> 잎 <b>8장</b>으로 바꿔 보세요.', FL(4, 90), FL(8, 45, 'pink'), '360 ÷ 8 = ? 바깥 반복 횟수와 마지막 도는 숫자를 바꿔요.'),
      change('잎사귀 6장', '<b>주황색</b> 잎 <b>6장</b>으로 바꿔 보세요.', FL(4, 90), FL(6, 60, 'orange'), '360 ÷ 6 = ?'),
      pick('네 잎 클로버', '바깥 반복과 안쪽 반복을 골라 만들어 보세요.', J('t.speed(0)', 't.color("green")'), `
for i in range(4):  ## 잎 4장
    for j in range(2):  ## 잎 한 장 = 조각 2개
        t.circle(100, 90)  ## 조각
        t.left(90)  ## 끝에서 돌기
    t.left(90)  ## 다음 잎 자리로 돌기`, ['for j in range(4):', 't.left(45)'], '안쪽 상자는 <b>잎 한 장</b>, 바깥 상자는 <b>몇 장</b>.'),
      boss('색칠한 꽃 🌸', '<b>빨간색</b>으로 <b>색칠한</b> 잎 <b>6장</b> 꽃을 만들어 보세요. 잎은 circle(100, 90) 2조각이에요.', J('t.speed(0)', ''),
        J('t.speed(0)', 't.color("red")', 'for i in range(6):', '    t.begin_fill()', '    for j in range(2):', '        t.circle(100, 90)', '        t.left(90)', '    t.end_fill()', '    t.left(60)'), '바깥 상자 안: 색칠 시작 → 잎 한 장(반복 2번) → 색칠 끝 → 60 돌기'),
    ]);
  }

  // ---------- 15차시: 벽에 닿으면 돌아오기 ----------
  {
    const WALL = x => J('t.speed(0)', 'w = turtle.Turtle()', 'w.hideturtle()', 'w.color("red")', 'w.pensize(4)', 'w.penup()', `w.goto(${x}, -100)`, 'w.pendown()', `w.goto(${x}, 100)`);
    const GO = (x, extra = []) => J(WALL(x), 't.color("blue")', 't.pensize(3)', 'for i in range(40):', '    t.forward(10)', `    if t.xcor() > ${x}:`, '        t.right(160)', ...extra);
    set(15, [
      card('내 가로 위치 📍', '<b>xcor()</b> 는 "지금 가로 위치가 얼마야?" 예요. 숫자가 말풍선에 나와요.', `t.forward(100)\nW:print(t.xcor())  ## 가로 위치 말하기`, '100만큼 갔으니 100!'),
      card('만약에 말하기 🤔', '<b>if</b> 는 "만약에". 조건이 맞을 때만 상자 안을 해요. <b>&gt;</b> 는 "보다 크면".', `t.forward(150)\nT:if t.xcor() > 120:  ## 만약 120보다 오른쪽이면\n    W:print("벽이다!")`, '150 은 120 보다 크니까 말했어요!'),
      fix('벽을 뚫고 가요', '거북이가 벽을 만나도 <b>그냥 지나가요!</b> 😵', GO(120), 't.xcor() > 120:', 't.xcor() > 500:', '🧱 벽의 가로 위치는 몇일까요? if 줄의 숫자를 보세요.'),
      fix('부호가 거꾸로', '시작하자마자 <b>제자리에서 빙빙</b> 돌아요! 😵', GO(120), 't.xcor() > 120:', 't.xcor() < 120:', '<b>&gt;</b> 는 크면, <b>&lt;</b> 는 작으면이에요.'),
      fix('돌아서 걷지 않아요', '벽에 닿으면 빙글빙글 도는데 <b>에러</b>가 나요! 😵', GO(120), '    if t.xcor() > 120:\n        t.right(160)', '    if t.xcor() > 120\n        t.right(160)', '✏️ if 줄 끝에 무엇이 필요했죠?'),
      change('벽을 가까이', '벽을 <b>60</b> 자리로 옮기고, if 도 그 벽에 맞게 바꿔 보세요.', GO(120), GO(60), '벽을 그리는 goto 2줄과 if 줄의 숫자를 함께 바꿔요.'),
      pick('벽에서 돌아오기', '벽은 이미 있어요. 벽에 닿으면 돌아오는 코드를 골라 보세요.', J(WALL(120), 't.color("blue")'), `
for i in range(40):  ## 40번 해 줘
    t.forward(10)  ## 조금 앞으로
    if t.xcor() > 120:  ## 만약 벽을 넘었으면
        t.right(180)  ## 뒤로 돌기`, ['if t.xcor() < 120:', 't.right(90)'], '한 걸음 갈 때마다 벽을 확인해요.'),
      boss('닿으면 도장 쾅 💥', '벽(120)을 만들어 뒀어요. 40번 걸으며 벽을 넘으면 <b>도장을 찍고</b> 뒤로 도는 코드를 써 보세요. (10씩 걸어요)', J(WALL(120), ''),
        J(WALL(120), 'for i in range(40):', '    t.forward(10)', '    if t.xcor() > 120:', '        t.stamp()', '        t.right(180)'), '반복 → 앞으로 10 → if → (상자 안) 도장, 뒤로 돌기'),
    ]);
  }

  // ---------- 16차시: 사방 벽에 튕기기 ----------
  {
    const BOXW = (x, y) => J('t.speed(0)', 'w = turtle.Turtle()', 'w.hideturtle()', 'w.color("red")', 'w.pensize(4)', 'w.penup()', `w.goto(-${x}, -${y})`, 'w.pendown()', 'for side in range(2):', `    w.forward(${x * 2})`, '    w.left(90)', `    w.forward(${y * 2})`, '    w.left(90)');
    const RULE = (x, y) => J(`    if t.xcor() > ${x}:`, '        t.setheading(180 - t.heading())', `    elif t.xcor() < -${x}:`, '        t.setheading(180 - t.heading())', `    elif t.ycor() > ${y}:`, '        t.setheading(-t.heading())', `    elif t.ycor() < -${y}:`, '        t.setheading(-t.heading())');
    const BALL = (x, y, a = 40) => J(BOXW(x, y), 't.color("blue")', `t.setheading(${a})`, 'for i in range(100):', '    t.forward(10)', RULE(x, y));
    const G = BALL(150, 90);
    set(16, [
      card('내 세로 위치 ↕️', '<b>ycor()</b> 는 세로 위치예요. 위로 갈수록 커져요.', `t.left(90)\nt.forward(100)\nW:print(t.ycor())  ## 세로 위치 말하기`, '위로 100 갔으니 100!'),
      card('아니면 만약에 🔀', '<b>elif</b> 는 "그게 아니고 만약에". 왼쪽 벽을 지키는 두 줄을 직접 써 보세요.', `t.left(180)\nt.forward(200)\nif t.xcor() > 150:\n    print("오른쪽 벽!")\nW:elif t.xcor() < -150:  ## 왼쪽 벽을 넘었으면\n    W:print("왼쪽 벽!")`, '왼쪽 벽도 알아채요!'),
      fix('왼쪽 벽을 뚫어요', '공이 <b>왼쪽 벽</b>을 뚫고 나가요! 😵', G, 't.xcor() < -150:', 't.xcor() < -950:', '왼쪽 벽의 가로 위치는 몇이죠? 오른쪽 150 의 반대!'),
      fix('위에서 이상하게 튕겨요', '위쪽 벽에 닿으면 <b>이상하게</b> 튕겨요! 😵', G, '    elif t.ycor() > 90:\n        t.setheading(-t.heading())', '    elif t.ycor() > 90:\n        t.setheading(180 - t.heading())', '🏀 왼쪽·오른쪽 벽은 <b>180 - 방향</b>, 위·아래 벽은 <b>-방향</b> 이에요.'),
      fix('아래로 빠져요', '공이 <b>아래쪽</b>으로 빠져나가요! 😵', G, J('    elif t.ycor() < -90:', '        t.setheading(-t.heading())'), '', '네 벽 중 어느 벽 검사가 빠졌나요? 위 검사를 보고 아래 검사를 써 보세요.'),
      change('좁은 상자', '상자를 <b>가로 -110~110</b>, <b>세로 -60~60</b> 으로 줄여 보세요. 벽 그리기와 검사 숫자를 모두 바꿔요.', G, BALL(110, 60), '벽: goto(-110, -60), forward(220), forward(120). 검사: 110, -110, 60, -60'),
      change('다른 방향으로 출발', '공이 <b>65도</b> 방향으로 출발하게 바꿔 보세요.', G, BALL(150, 90, 65), '처음 방향을 정하는 setheading 을 찾아요.'),
      pick('네 벽 지키기', '벽과 공은 준비됐어요. 튕기는 규칙을 골라 보세요.', J(BOXW(150, 90), 't.setheading(40)'), `
for i in range(100):  ## 100번 해 줘
    t.forward(10)  ## 조금 앞으로
    if t.xcor() > 150:  ## 오른쪽 벽
        t.setheading(180 - t.heading())  ## 좌우로 튕기기
    elif t.xcor() < -150:  ## 왼쪽 벽
        t.setheading(180 - t.heading())  ## 좌우로 튕기기
    elif t.ycor() > 90:  ## 위쪽 벽
        t.setheading(-t.heading())  ## 위아래로 튕기기
    elif t.ycor() < -90:  ## 아래쪽 벽
        t.setheading(-t.heading())  ## 위아래로 튕기기`, ['t.right(180)', 'elif t.ycor() > -90:'], '좌우 벽은 xcor, 위아래 벽은 ycor!'),
      boss('네 벽 직접 지키기 🧱', '상자 안에서 공이 튕기게 <b>if / elif 규칙 4개</b>를 직접 써 보세요. 상자는 가로 ±150, 세로 ±90.', J(BOXW(150, 90), 't.color("blue")', 't.setheading(40)', 'for i in range(100):', '    t.forward(10)', ''), G,
        '좌우: <b>t.setheading(180 - t.heading())</b><br>위아래: <b>t.setheading(-t.heading())</b>'),
    ]);
  }

  // ---------- 17차시: 재료를 넣는 명령 ----------
  {
    const STAR = J('def star(size):', '    for i in range(5):', '        t.forward(size)', '        t.left(144)');
    const MV = x => J('t.penup()', `t.goto(${x}, 0)`, 't.pendown()');
    const THREE = (a, b, c) => J('t.speed(0)', 't.pensize(3)', 't.color("gold")', STAR, MV(-200), `star(${a})`, MV(-60), `star(${b})`, MV(100), `star(${c})`);
    const G = THREE(50, 80, 110);
    set(17, [
      card('별 명령 불러 보기 ⭐', '괄호 안에 넣는 것이 <b>재료</b>예요. 별 크기를 재료로 넣어 불러 보세요.', `def star(size):\n    for i in range(5):\n        t.forward(size)\n        t.left(144)\nW:star(@)  ## 크기를 넣어 부르기`, '재료에 따라 크기가 달라져요!'),
      card('재료 받는 명령 만들기 🥣', '<b>def star(size):</b> 는 "size 라는 재료를 받는 star 명령" 이에요. 이번엔 만드는 줄부터 써요.', `W:def star(size):  ## 재료를 받는 명령\n    for i in range(5):\n        W:t.forward(size)  ## 재료만큼 앞으로\n        t.left(144)\nstar(60)\nstar(120)`, '명령 하나로 큰 별, 작은 별!'),
      fix('별 크기가 똑같아요', '크기가 다른 별 3개인데 <b>모두 똑같아요!</b> 😵', G, '        t.forward(size)', '        t.forward(80)', '명령 안에서 재료 <b>size</b> 를 써야 해요.'),
      fix('재료를 안 넣었어요', '가운데 별에서 <b>에러</b>가 나요! 😵', G, 'star(80)', 'star()', '이 명령은 재료가 꼭 필요해요.'),
      fix('재료 이름이 달라요', '별이 하나도 안 그려지고 <b>에러</b>가 나요! 😵', G, 'def star(size):', 'def star(big):', '괄호 안의 재료 이름과 상자 안에서 쓰는 이름이 같아야 해요.'),
      change('점점 작아지는 별', '별 크기가 <b>110, 80, 50</b> 순서가 되게 바꿔 보세요.', G, THREE(110, 80, 50), '부르는 줄의 숫자만 바꿔요.'),
      pick('재료 받는 네모', '크기를 재료로 받는 <b>square</b> 명령을 만들어 2개를 그려 보세요.', null, `
def square(size):  ## 재료 size 를 받는 명령
    for i in range(4):  ## 4번 해 줘
        t.forward(size)  ## size 만큼 앞으로
        t.left(90)  ## 돌기
square(50)  ## 작은 네모
square(100)  ## 큰 네모`, ['t.forward(100)', 'def square():'], '만드는 줄에 재료 이름, 부르는 줄에 숫자!'),
      boss('세모 삼 형제 🔺', '<b>triangle(size)</b> 명령을 만들어 <b>40, 80, 120</b> 세모를 같은 자리에서 그려 보세요.', J('t.pensize(3)', ''),
        J('t.pensize(3)', 'def triangle(size):', '    for i in range(3):', '        t.forward(size)', '        t.left(120)', 'triangle(40)', 'triangle(80)', 'triangle(120)'), 'def triangle(size): → 3번 반복 → 3번 부르기', { must: [['def ', '그림은 같아요! 👍 이번엔 <b>def</b> 로 재료 받는 명령을 만들어 보세요.']] }),
    ]);
  }

  // ---------- 18차시: 화면에 글씨 쓰기 ----------
  {
    const W = (x, y, text, size, color = 'black', opt = 'align="center", ') => J('t.penup()', `t.goto(${x}, ${y})`, `t.color("${color}")`, `t.write("${text}", ${opt}font=("Arial", ${size}, "bold"))`);
    const G = J('t.hideturtle()', W(0, 60, 'MY GAME', 40, 'blue'), W(0, -40, 'START', 24, 'red'));
    set(18, [
      card('글씨 쓰기 ✍️', '<b>write</b> 는 거북이 자리에 글씨를 써요. 따옴표 안은 마음대로!', `W:t.write("Hello!")  ## 글씨 쓰기`, '화면에 글씨가 나왔어요!'),
      card('크고 굵게 🔠', '<b>font=("Arial", 크기, "bold")</b> 로 글씨 모양을 정해요.', `t.penup()\nt.goto(-100, 0)\nT:t.write("BIG!", font=("Arial", 40, "bold"))`, '큼직한 글씨!'),
      fix('두 글씨가 겹쳤어요', '제목과 START 가 <b>한 자리에 겹쳤어요!</b> 😵', G, 't.goto(0, -40)', 't.goto(0, 60)', '📍 두 번째 글씨의 <b>세로 위치</b>를 바꿔야 해요. 제목보다 아래!'),
      fix('제목이 작아요', '제목이 <b>너무 작아요!</b> 😵', G, '"Arial", 40', '"Arial", 16', '글씨 크기 숫자는 font 안에 있어요.'),
      fix('가운데가 아니에요', 'START 가 <b>오른쪽으로 치우쳤어요!</b> 😵', G, 't.write("START", align="center", ', 't.write("START", ', '🎯 가운데 맞추기는 <b>align="center"</b>'),
      change('게임 끝 화면', '제목을 <b>GAME OVER</b> (빨간색), 아래를 <b>RETRY</b> (파란색) 로 바꿔 보세요.', G, J('t.hideturtle()', W(0, 60, 'GAME OVER', 40, 'red'), W(0, -40, 'RETRY', 24, 'blue')), '글씨 2개와 색 2개를 바꿔요.'),
      pick('가운데 글씨', '초록색 큰 글씨 <b>WIN</b> 을 가운데에 써 보세요.', null, `
t.hideturtle()  ## 거북이 숨기기
t.color("green")  ## 초록색
t.write("WIN", align="center", font=("Arial", 60, "bold"))  ## 크게 가운데 쓰기`, ['t.write("WIN")', 't.color("red")'], '색을 먼저 정하고 써요.'),
      boss('순위표 🥇', '<b>1st</b>(금색 gold), <b>2nd</b>(회색 gray), <b>3rd</b>(갈색 brown)을 위에서 아래로 써 보세요.<br>세로 60, 0, -60 / 크기 30 / 가운데 / bold', J('t.hideturtle()', ''),
        J('t.hideturtle()', W(0, 60, '1st', 30, 'gold'), W(0, 0, '2nd', 30, 'gray'), W(0, -60, '3rd', 30, 'brown')), '한 글씨마다: 펜 들기 → goto(0, 세로) → 색 → write'),
    ]);
  }

  // ---------- 19차시: 점수판 만들기 ----------
  {
    const WR = 't.write(f"Score: {score}", align="center", font=("Arial", 36, "bold"))';
    const LOOP = (n, add) => J('t.hideturtle()', 't.penup()', 't.color("darkgreen")', 'score = 0', `for i in range(${n}):`, `    score = score + ${add}`, '    t.clear()', '    ' + WR);
    const G = LOOP(3, 10);
    set(19, [
      card('상자 속 점수를 글씨로 🔗', '글씨 앞에 <b>f</b> 를 붙이면 <b>{score}</b> 자리에 상자 속 숫자가 들어가요.', `score = 10\nT:t.write(f"Score: {score}")`, 'Score: 10!'),
      card('점수 올리기 ⬆️', '점수를 올리고, 지우고, 다시 써요. 세 줄을 직접 써 보세요.', `score = 10\nt.write(f"Score: {score}", font=("Arial", 24, "bold"))\nW:score = score + 5  ## 5점 올리기\nW:t.clear()  ## 지우기\nt.write(f"Score: {score}", font=("Arial", 24, "bold"))`, '15점으로 바뀌었어요!'),
      fix('{score} 라고 나와요', '점수 숫자 대신 <b>{score}</b> 글자가 그대로 나와요! 😵', G, 'f"Score', '"Score', '글씨 따옴표 앞에 붙이는 글자 하나!'),
      fix('글씨가 겹쳐요', '숫자가 <b>겹쳐서 뭉개져요!</b> 😵', G, '    t.clear()\n', '', '새로 쓰기 전에 옛 글씨를 지워야 해요.'),
      fix('점수가 조금만 올라요', '30점이 되어야 하는데 <b>10점</b>에서 멈춰요! 😵', G, 'score = score + 10', 'score = 10', '지금 점수에 <b>더해야</b> 해요. score = score + …'),
      change('100점 만들기', '<b>5번</b> 동안 <b>20점씩</b> 올라 100점이 되게 바꿔 보세요.', G, LOOP(5, 20), '숫자 두 군데!'),
      pick('점수판', '점수 50점을 쓰는 점수판을 골라 만들어 보세요.', null, `
t.hideturtle()  ## 거북이 숨기기
score = 0  ## 점수 상자 만들기
score = score + 50  ## 50점 올리기
t.write(f"Score: {score}", font=("Arial", 36, "bold"))  ## 점수 쓰기`, ['t.write("Score: {score}", font=("Arial", 36, "bold"))', 'score = score + 5'], '상자를 만들고 → 올리고 → 써요.'),
      boss('왼쪽 위 점수판 📍', '점수판을 <b>(-150, 100)</b> 에 두고, <b>0</b>점에서 <b>25</b>점씩 <b>4번</b> 올려 마지막 점수만 보이게 하세요. (Arial 36 bold)', J('t.hideturtle()', 't.penup()', ''),
        J('t.hideturtle()', 't.penup()', 't.goto(-150, 100)', 'score = 0', 'for i in range(4):', '    score = score + 25', '    t.clear()', '    t.write(f"Score: {score}", font=("Arial", 36, "bold"))'), 'goto → score = 0 → 반복(올리기, 지우기, 쓰기)'),
    ]);
  }

  // ---------- 게임 차시에서 함께 쓰는 코드 ----------
  const MOVE = J('def go_up():', '    t.setheading(90)', '    t.forward(20)', 'def go_down():', '    t.setheading(270)', '    t.forward(20)', 'def go_left():', '    t.setheading(180)', '    t.forward(20)', 'def go_right():', '    t.setheading(0)', '    t.forward(20)');
  const KEYS = J('turtle.onkey(go_up, "Up")', 'turtle.onkey(go_down, "Down")', 'turtle.onkey(go_left, "Left")', 'turtle.onkey(go_right, "Right")', 'turtle.listen()');
  const MOVEC = MOVE.replace(/t\.forward\(20\)/g, 't.forward(20)\n    check()');

  // ---------- 20차시: 거북이 달리기 경주 ----------
  {
    const P = { play: {} };
    const R = (name, color, y) => J(`${name} = turtle.Turtle()`, `${name}.shape("turtle")`, `${name}.color("${color}")`, `${name}.penup()`, `${name}.goto(-150, ${y})`, `${name}.pendown()`);
    const LINE = x => J('w = turtle.Turtle()', 'w.hideturtle()', 'w.speed(0)', 'w.color("red")', 'w.pensize(4)', 'w.penup()', `w.goto(${x}, -90)`, 'w.pendown()', `w.goto(${x}, 90)`);
    const RUN3 = J('for i in range(30):', '    t.forward(random.randint(1, 12))', '    t2.forward(random.randint(1, 12))', '    t3.forward(random.randint(1, 12))');
    const G = J('import random', 't.penup()', 't.goto(-150, 50)', 't.pendown()', 't.color("red")', R('t2', 'blue', 0), R('t3', 'green', -50), LINE(150), RUN3);
    set(20, [
      card('두 번째 거북이 🐢🐢', '거북이를 하나 더 만들 수 있어요. 이름은 <b>t2</b>! 만드는 줄과 자리 옮기는 줄을 직접 써 보세요.', `W:t2 = turtle.Turtle()  ## 새 거북이\nW:t2.shape("turtle")  ## 거북이 모양\nt2.color("blue")\nt2.penup()\nW:t2.goto(0, -40)  ## 자리 옮기기`, '거북이가 두 마리!'),
      card('주사위 굴려 달리기 🎲', '<b>random.randint</b> 만큼 달려요. t2 의 줄을 직접 써 보세요.', `import random\nt2 = turtle.Turtle()\nt2.shape("turtle")\nt2.color("blue")\nt2.penup()\nt2.goto(0, -40)\nt.forward(random.randint(1, 100))\nW:t2.forward(random.randint(1, 100))  ## t2 도 달리기`, '누가 더 멀리 갔을까요?'),
      fix('초록 선수가 안 뛰어요', '초록 거북이만 <b>출발선에 그대로</b> 있어요! 😵', G, '    t3.forward(random.randint(1, 12))', '    t2.forward(random.randint(1, 12))', '반복 안의 세 줄은 누구를 달리게 하나요?', P),
      fix('출발선이 겹쳐요', '파랑과 초록이 <b>같은 줄</b>에서 출발해요! 😵', G, 't3.goto(-150, -50)', 't3.goto(-150, 0)', '초록 선수의 세로 자리는 <b>-50</b> 이에요.', P),
      fix('한 번만 뛰어요', '모두 <b>한 걸음</b>만 가고 끝나요! 😵', G, 'range(30)', 'range(1)', '🔁 30번 달려야 해요.', P),
      change('더 긴 경주', '결승선을 <b>200</b> 자리로 옮기고 <b>45번</b> 달리게 바꿔 보세요.', G, sub(sub(G, LINE(150), LINE(200)), 'range(30)', 'range(45)'), '결승선 goto 2줄과 range 숫자', P),
      pick('두 거북이 경주', '달리기 부분을 골라 만들어 보세요.', J('import random', 't.color("red")', R('t2', 'blue', -40)), `
for i in range(20):  ## 20번 해 줘
    t.forward(random.randint(1, 12))  ## 빨강 달리기
    t2.forward(random.randint(1, 12))  ## 파랑 달리기`, ['t.forward(12)', 'for i in range(2):'], '둘 다 반복 상자 안에서 주사위만큼!', P),
      boss('네 번째 선수 🐢', '<b>주황(orange)</b> 선수 <b>t4</b> 를 세로 <b>-100</b> 에 세우고 함께 달리게 해 보세요. 반복 안에서는 <b>초록 다음</b>에 달려요.', G,
        sub(sub(G, LINE(150), J(R('t4', 'orange', -100), LINE(150))), '    t3.forward(random.randint(1, 12))', '    t3.forward(random.randint(1, 12))\n    t4.forward(random.randint(1, 12))'), 't3 를 만드는 6줄을 보고 t4 를 만들고, 반복 상자에 한 줄 더!', P),
    ]);
  }

  // ---------- 21차시: 코인 먹기 ----------
  {
    const COIN = (name, x, y) => J(`${name} = turtle.Turtle()`, `${name}.shape("circle")`, `${name}.color("gold")`, `${name}.penup()`, `${name}.goto(${x}, ${y})`);
    const CHECK = J('def check():', '    if t.distance(coin) < 20:', '        coin.hideturtle()');
    const G = J('t.penup()', 't.color("blue")', COIN('coin', 100, 0), CHECK, MOVEC, KEYS);
    const P = { play: { seq: ['Right', 'Right', 'Right', 'Right', 'Right', 'Up', 'Up'], stamp: true } };
    set(21, [
      card('코인 만들기 🪙', '코인도 거북이예요! 모양만 <b>circle</b> 로. 직접 써 보세요.', `t.penup()\nW:coin = turtle.Turtle()  ## 코인 만들기\nW:coin.shape("circle")  ## 동그란 모양\ncoin.color("gold")\ncoin.penup()\nW:coin.goto(@, 0)  ## 자리 옮기기`, '코인이 생겼어요! 🪙'),
      card('거리 재서 먹기 📏', '<b>distance</b> 는 둘 사이 거리예요. 가까우면 코인을 숨겨요.', `t.penup()\ncoin = turtle.Turtle()\ncoin.shape("circle")\ncoin.color("gold")\ncoin.penup()\ncoin.goto(100, 0)\nt.forward(95)\nT:if t.distance(coin) < 20:  ## 가까우면\n    W:coin.hideturtle()  ## 코인 숨기기`, '냠! 코인을 먹었어요.'),
      fix('코인이 안 사라져요', '코인 위에 올라가도 <b>그대로</b> 있어요! 😵', G, 'distance(coin) < 20', 'distance(coin) < 0', '거리가 <b>몇보다 작으면</b> 먹은 걸로 할까요? 0보다 작은 거리는 없어요.', P),
      fix('오른쪽으로 먹으면 안 돼요', '오른쪽 키로 다가가면 코인이 <b>안 먹혀요!</b> 😵', G, J('def go_right():', '    t.setheading(0)', '    t.forward(20)', '    check()'), J('def go_right():', '    t.setheading(0)', '    t.forward(20)'), '다른 방향 명령과 비교해 보세요. 움직인 뒤에 무엇을 해야 하죠?', P),
      fix('거북이가 사라져요', '코인을 먹었더니 <b>거북이가</b> 사라져요! 😵', G, '        coin.hideturtle()', '        t.hideturtle()', '누구를 숨겨야 할까요?', P),
      change('코인을 위로', '코인을 <b>(0, 80)</b> 으로 옮겨 보세요. 거북이는 위로 걸어가 먹을 거예요.', G, sub(G, 'coin.goto(100, 0)', 'coin.goto(0, 80)'), '코인의 goto 숫자를 바꿔요.', { play: { seq: ['Up', 'Up', 'Up', 'Up', 'Right', 'Right'], stamp: true } }),
      pick('먹기 검사 만들기', '거북이와 코인은 있어요. <b>check</b> 명령을 골라 만들어 보세요.', J('t.penup()', COIN('coin', 100, 0)), `
def check():  ## 검사하는 명령
    if t.distance(coin) < 20:  ## 코인이 가까우면
        coin.hideturtle()  ## 코인 숨기기
t.forward(90)  ## 코인 쪽으로 가기
check()  ## 검사하기`, ['t.hideturtle()', 'if t.distance(coin) > 20:'], '명령을 먼저 만들고, 움직인 뒤에 불러요.', { play: { stamp: true } }),
      boss('코인 두 개 🪙🪙', '두 번째 코인 <b>coin2</b> 를 <b>(100, 60)</b> 에 만들고, check 에서 coin2 도 먹을 수 있게 해 보세요.', G,
        sub(sub(G, CHECK, J(COIN('coin2', 100, 60), CHECK, '    if t.distance(coin2) < 20:', '        coin2.hideturtle()')), 'gold', 'gold'), 'coin 만드는 5줄을 보고 coin2 를 만들고, check 안에 if 를 하나 더!', { play: { seq: ['Right', 'Right', 'Right', 'Right', 'Right', 'Up', 'Up'], stamp: true }, must: [['distance(coin2)', '코인 2개가 잘 놓였어요! 이제 <b>check</b> 안에서 <b>coin2</b> 와의 거리도 재 보세요.']] }),
    ]);
  }

  // ---------- 22차시: 코인 먹고 점수 올리기 ----------
  {
    const COIN = J('coin = turtle.Turtle()', 'coin.shape("circle")', 'coin.color("gold")', 'coin.penup()', 'coin.goto(60, 0)');
    const BOARD = J('board = turtle.Turtle()', 'board.hideturtle()', 'board.penup()', 'board.goto(-140, 105)', 'board.write("Score: 0", font=("Arial", 18, "bold"))', 'score = 0');
    const ADD = J('def add():', '    global score', '    score = score + 1', '    board.clear()', '    board.write(f"Score: {score}", font=("Arial", 18, "bold"))');
    const MC = J('def move_coin():', '    x = random.randint(-6, 6) * 20', '    y = random.randint(-4, 4) * 20', '    coin.goto(x, y)');
    const CHECK = J('def check():', '    if t.distance(coin) < 20:', '        add()', '        move_coin()');
    const G = J('import random', 't.penup()', 't.color("blue")', COIN, BOARD, ADD, MC, CHECK, MOVEC, KEYS);
    const P = { play: { seq: ['Right', 'Right', 'Right', 'Up'], stamp: true } };
    set(22, [
      card('명령 안에서 점수 올리기 🌐', '명령 밖의 상자를 바꾸려면 <b>global</b> 이라고 알려 줘야 해요.', `score = 0\ndef add():\n    W:global score  ## 밖의 score 를 쓸게\n    W:score = score + 1  ## 1점 올리기\nadd()\nadd()\nprint(score)`, '2점!'),
      card('코인 도망가기 💨', '먹은 코인은 아무 데나 옮겨요. 세로 자리 줄을 직접 써 보세요.', `import random\nt.penup()\n{\n${COIN}\n}\ndef move_coin():\n    x = random.randint(-6, 6) * 20\n    W:y = random.randint(-4, 4) * 20  ## 세로 자리\n    W:coin.goto(x, y)  ## 옮기기\nmove_coin()`, '코인이 도망갔어요!'),
      fix('먹으면 에러가 나요', '코인을 먹는 순간 <b>에러</b>가 나요! 😵', G, '    global score\n', '', '명령 안에서 밖의 score 를 바꾸려면?', P),
      fix('코인이 안 도망가요', '점수는 오르는데 코인이 <b>제자리</b>에 있어요! 😵', G, '        add()\n        move_coin()', '        add()', '코인을 옮기는 명령을 <b>불러야</b> 해요.', P),
      fix('점수가 안 올라요', '코인은 도망가는데 점수는 <b>0</b> 그대로예요! 😵', G, '        add()\n        move_coin()', '        move_coin()', '점수를 올리는 명령은 언제 불러야 할까요?', P),
      fix('점수판이 겹쳐요', '점수 숫자가 <b>겹쳐서</b> 보여요! 😵', G, '    board.clear()\n', '', '새 점수를 쓰기 전에 지워요.', P),
      change('10점짜리 코인', '코인 하나에 <b>10점</b>씩 오르게 바꿔 보세요.', G, sub(G, 'score = score + 1', 'score = score + 10'), 'add 명령 안의 숫자', Object.assign({ must: [['score + 10', '10씩 더하는 줄로 바꿔 보세요.']] }, P)),
      boss('먹었을 때 할 일 채우기 🪙', '<b>check</b> 명령이 비어 있어요. 코인이 <b>20</b>보다 가까우면 <b>점수를 올리고 코인을 옮기게</b> 만들어 보세요.', sub(G, CHECK, J('def check():', '    ')), G, 'if 거리 → add() → move_coin()', P),
    ]);
  }

  // ---------- 23차시: 나를 쫓아오는 좀비 ----------
  {
    const EN = (name, x, y, c = 'green') => J(`${name} = turtle.Turtle()`, `${name}.shape("turtle")`, `${name}.color("${c}")`, `${name}.penup()`, `${name}.goto(${x}, ${y})`, `${name}.pendown()`);
    const CH = (sp = 10) => J('def chase():', '    enemy.setheading(enemy.towards(t))', `    enemy.forward(${sp})`, '    turtle.ontimer(chase, 100)');
    const G = J('t.penup()', 't.color("blue")', EN('enemy', 140, 80), CH(), MOVE, KEYS, 'chase()');
    const P = { play: { seq: [4, 'Down', 'Down', 'Down', 4, 'Left', 'Left', 4], stamp: true } };
    set(23, [
      card('쳐다보기 👀', '<b>towards(t)</b> 는 "t 가 있는 방향" 이에요. 좀비가 나를 보게 해 보세요.', `t.penup()\n{\n${EN('enemy', 100, 60)}\n}\nW:enemy.setheading(enemy.towards(t))  ## 나를 쳐다봐\nW:enemy.forward(@)  ## 다가오기`, '좀비가 다가와요! 🧟'),
      card('계속 쫓아오기 ⏱️', '<b>ontimer(chase, 100)</b> 은 "0.1초 뒤에 chase 를 또 해!" 예요.', `t.penup()\n{\n${EN('enemy', 100, 60)}\n}\ndef chase():\n    enemy.setheading(enemy.towards(t))\n    enemy.forward(5)\n    T:turtle.ontimer(chase, 100)  ## 0.1초 뒤에 또\nW:chase()  ## 시작!`, '끝까지 쫓아와요!'),
      fix('한 번만 다가와요', '좀비가 <b>한 걸음</b> 오고 멈춰요! 😵', G, '    turtle.ontimer(chase, 100)', '', '자기 자신을 <b>또 부르는</b> 타이머 줄이 필요해요.', P),
      fix('엉뚱한 데를 봐요', '좀비가 나를 <b>안 쳐다보고</b> 곧장 가요! 😵', G, '    enemy.setheading(enemy.towards(t))\n', '', '가기 전에 방향을 정해야 해요. <b>towards</b>', P),
      fix('내가 도망 못 가요', '방향키를 눌러도 <b>내 거북이</b>가 안 움직여요! 😵', G, '\nturtle.listen()', '', '👂 키보드를 듣고 있나요?', P),
      change('빠른 좀비 ⚡', '좀비가 한 번에 <b>20</b>씩 오게 바꿔 보세요.', G, sub(G, 'enemy.forward(10)', 'enemy.forward(20)'), 'chase 명령 안의 숫자', P),
      pick('쫓아오기 만들기', '<b>chase</b> 명령을 골라 만들어 보세요.', J('t.penup()', EN('enemy', 140, 80)), `
def chase():  ## 쫓아오는 명령
    enemy.setheading(enemy.towards(t))  ## 나를 보기
    enemy.forward(10)  ## 다가오기
    turtle.ontimer(chase, 100)  ## 잠시 뒤 또 하기
chase()  ## 시작`, ['turtle.ontimer(go, 100)', 't.forward(10)'], '보고 → 가고 → 또 예약!', { play: { seq: [8], stamp: true } }),
      boss('좀비 두 마리 🧟🧟', '보라(purple) 좀비 <b>enemy2</b> 를 <b>(-140, -80)</b> 에 만들고, chase 안에서 enemy2 도 <b>10</b>씩 쫓아오게 해 보세요.', G,
        sub(sub(G, CH(), J(EN('enemy2', -140, -80, 'purple'), CH())), '    enemy.forward(10)', J('    enemy.forward(10)', '    enemy2.setheading(enemy2.towards(t))', '    enemy2.forward(10)')), 'enemy 만드는 줄을 보고 enemy2 를 만들고, chase 안에 두 줄 더!', P),
    ]);
  }

  // ---------- 24차시: 잡히면 게임 오버 ----------
  {
    const EN = J('enemy = turtle.Turtle()', 'enemy.shape("turtle")', 'enemy.color("green")', 'enemy.penup()', 'enemy.goto(100, 60)', 'enemy.pendown()');
    const BOARD = J('board = turtle.Turtle()', 'board.hideturtle()', 'board.penup()', 'board.goto(-140, 105)', 'score = 0');
    const CH = J('def chase():', '    global score', '    if enemy.distance(t) < 20:', '        t.write("GAME OVER", align="center", font=("Arial", 28, "bold"))', '    else:', '        score = score + 1', '        board.clear()', '        board.write(f"Score: {score}", font=("Arial", 18, "bold"))', '        enemy.setheading(enemy.towards(t))', '        enemy.forward(10)', '        turtle.ontimer(chase, 100)');
    const G = J('t.penup()', 't.color("blue")', EN, BOARD, CH, MOVE, KEYS, 'chase()');
    const P = { play: { seq: [5, 'Left', 'Left', 20], stamp: true } };
    set(24, [
      card('잡혔는지 확인하기 🤔', '좀비와 나의 거리가 가까우면 "잡혔다!" 직접 써 보세요.', `t.penup()\n{\n${EN}\n}\nenemy.goto(15, 0)\nW:if enemy.distance(t) < 20:  ## 가까우면\n    W:print("잡혔다!")`, '잡혔어요! 😱'),
      card('아니면 (else) 🙅', '<b>else:</b> 는 "그렇지 않으면" 이에요.', `score = 5\nif score > 10:\n    print("큰 점수")\nT:else:\n    W:print("작은 점수")`, '5는 10보다 크지 않으니 "작은 점수"!'),
      fix('시작하자마자 게임 오버', '시작하자마자 <b>GAME OVER</b> 가 나와요! 😵', G, 'distance(t) < 20', 'distance(t) > 20', '<b>&lt;</b> 와 <b>&gt;</b> 를 확인해 보세요. 잡힌 것은 거리가 <b>작을 때</b>!', P),
      fix('좀비가 한 번만 와요', '좀비가 <b>한 걸음</b>만 오고 멈춰요! 😵', G, '        turtle.ontimer(chase, 100)', '', '안 잡혔으면 <b>또</b> 쫓아오게 예약해야 해요.', P),
      fix('에러가 나요', '실행하면 <b>에러</b>가 나요! 😵', G, '    global score\n', '', '명령 안에서 밖의 score 를 바꿔요.', P),
      change('더 넓게 잡는 좀비', '거리가 <b>40</b>보다 가까우면 잡히게 바꿔 보세요.', G, sub(G, 'distance(t) < 20', 'distance(t) < 40'), 'if 줄의 숫자', P),
      pick('잡히면 끝', '<b>chase</b> 명령의 갈림길을 골라 만들어 보세요.', J('t.penup()', EN), `
def chase():  ## 쫓아오는 명령
    if enemy.distance(t) < 20:  ## 잡혔으면
        t.write("GAME OVER", align="center", font=("Arial", 28, "bold"))  ## 끝 글씨
    else:  ## 안 잡혔으면
        enemy.setheading(enemy.towards(t))  ## 나를 보기
        enemy.forward(10)  ## 다가오기
        turtle.ontimer(chase, 100)  ## 또 하기
chase()  ## 시작`, ['if:', 'enemy.distance(t) > 20:'], '잡혔으면 글씨, 아니면 계속!', { play: { seq: [20], stamp: true } }),
      boss('갈림길 직접 쓰기 🎮', '<b>chase</b> 명령 안이 비어 있어요. 거리가 <b>20</b>보다 가까우면 GAME OVER (Arial 28 bold, 가운데), 아니면 <b>10</b>씩 쫓아오게 만들어 보세요.',
        J('t.penup()', 't.color("blue")', EN, 'def chase():', '    ', MOVE, KEYS, 'chase()'),
        J('t.penup()', 't.color("blue")', EN, 'def chase():', '    if enemy.distance(t) < 20:', '        t.write("GAME OVER", align="center", font=("Arial", 28, "bold"))', '    else:', '        enemy.setheading(enemy.towards(t))', '        enemy.forward(10)', '        turtle.ontimer(chase, 100)', MOVE, KEYS, 'chase()'), 'if → write / else: → 보기, 가기, ontimer', P),
    ]);
  }

  // ---------- 뱀 게임에서 함께 쓰는 코드 (25~29차시) ----------
  const BODY = (n, gap = 20, head = 'darkgreen') => J('turtle.tracer(0)', 'snakes = []', `for i in range(${n}):`, '    body = turtle.Turtle()', '    body.shape("circle")', '    body.color("green")', '    body.penup()', '    body.speed(0)', `    body.goto(-60 - ${gap} * i, 0)`, '    snakes.append(body)', `snakes[0].color("${head}")`, 'turtle.update()', 'turtle.tracer(1)');
  const FOLLOW = J('    for i in range(len(snakes) - 1, 0, -1):', '        snakes[i].goto(snakes[i-1].xcor(), snakes[i-1].ycor())', '    snakes[0].forward(20)');
  const TURN = (name, no, deg) => J(`def ${name}():`, `    if snakes[0].heading() != ${no}:`, `        snakes[0].setheading(${deg})`);
  const STEER = J(TURN('go_up', 270, 90), TURN('go_down', 90, 270), TURN('go_left', 0, 180), TURN('go_right', 180, 0));

  // ---------- 25차시: 뱀 몸통 만들기 ----------
  {
    const P = { play: { stamp: true } };
    const G = BODY(5);
    set(25, [
      card('몸통 한 칸 만들기 🟢', '뱀 몸통 한 칸도 거북이예요. 직접 써 보세요.', `W:body = turtle.Turtle()  ## 새 거북이\nW:body.shape("circle")  ## 동그라미 모양\nbody.color("green")\nbody.penup()\nW:body.goto(@, 0)  ## 자리`, '몸통 한 칸! 🟢'),
      card('기차에 칸 붙이기 🚂', '<b>append</b> 는 기차 맨 뒤에 한 칸 붙이기예요.', `snakes = []\nbody = turtle.Turtle()\nbody.shape("circle")\nT:snakes.append(body)  ## 맨 뒤에 붙이기\nprint(len(snakes))  ## 몇 칸?`, '기차에 1칸이 탔어요!'),
      fix('머리 색을 못 칠해요', '몸통 5칸을 만들었는데 마지막에 <b>에러</b>가 나요! 😵', G, '    snakes.append(body)', '', '만든 칸을 기차에 <b>붙여야</b> 해요.', P),
      fix('한 점에 뭉쳤어요', '5칸인데 <b>한 칸</b>처럼 보여요! 😵', G, '-60 - 20 * i', '-60', '칸마다 자리가 달라야 해요. 번호표 <b>i</b> 를 써서 20씩 뒤로!', P),
      fix('꼬리가 빨개요', '<b>머리</b>를 빨갛게 하려는데 <b>꼬리</b>가 빨개요! 😵', BODY(5, 20, 'red'), 'snakes[0].color', 'snakes[4].color', '머리는 기차의 <b>몇 번</b> 칸일까요?', P),
      change('긴 뱀', '<b>8칸</b>짜리 뱀으로 바꿔 보세요.', G, BODY(8), '반복 횟수', P),
      change('파란 머리 뱀', '머리를 <b>파란색</b>으로, 칸 사이를 <b>25</b>로 벌려 보세요.', G, BODY(5, 25, 'blue'), '색 이름과 goto 안의 숫자', P),
      pick('뱀 3칸', '몸통 3칸을 만드는 코드를 골라 보세요.', 'turtle.tracer(0)', `
snakes = []  ## 빈 기차
for i in range(3):  ## 3번 해 줘
    body = turtle.Turtle()  ## 새 칸
    body.shape("circle")  ## 동그라미
    body.color("green")  ## 초록
    body.penup()  ## 펜 들기
    body.goto(-20 * i, 0)  ## 20씩 뒤에
    snakes.append(body)  ## 기차에 붙이기
turtle.update()  ## 화면에 보여 주기`, ['snakes = body', 'body.goto(0, 0)'], '빈 기차를 먼저 만들고, 칸을 만들 때마다 붙여요.', P),
      boss('얼룩 뱀 🐍', '<b>6칸</b> 뱀의 색이 <b>초록, 노랑(gold)</b> 번갈아 나오게 해 보세요. 머리는 따로 칠하지 않아요. 자리는 그대로!', sub(sub(G, 'range(5)', 'range(6)'), 'snakes[0].color("darkgreen")\n', ''),
        sub(sub(sub(G, 'range(5)', 'range(6)'), 'snakes[0].color("darkgreen")\n', ''), '    body.color("green")', J('    colors = ["green", "gold"]', '    body.color(colors[i % 2])')), '색 2개 기차를 만들고 <b>i % 2</b> 로 꺼내요.', P),
    ]);
  }

  // ---------- 26차시: 졸졸 따라오는 뱀 ----------
  {
    const P = { play: { seq: [6], stamp: true } };
    const MV = J('def move():', FOLLOW, '    if snakes[0].xcor() < 80:', '        turtle.ontimer(move, 150)');
    const G = J(BODY(5), MV, 'move()');
    set(26, [
      card('몸통이 머리 자리로 🎯', '뒤 칸은 <b>앞 칸이 있던 자리</b>로 가요. 1번 칸을 머리 자리로 옮겨 보세요.', `{\n${BODY(3)}\n}\nW:snakes[1].goto(snakes[0].xcor(), snakes[0].ycor())  ## 머리 자리로\nsnakes[0].forward(20)`, '따라왔어요!'),
      card('꼬리부터 한꺼번에 🔁', '<b>range(4, 0, -1)</b> 은 4, 3, 2, 1 로 <b>거꾸로</b> 세요. 꼬리부터 옮겨야 해요.', `T:for i in range(4, 0, -1):  ## 거꾸로 세기\n    W:print(i)`, '4 3 2 1!'),
      fix('뱀이 뭉쳐요', '기어가다 보면 몸통이 <b>한 점에 뭉쳐요!</b> 😵', G, 'range(len(snakes) - 1, 0, -1)', 'range(1, len(snakes))', '<b>꼬리부터</b> 옮겨야 해요. 거꾸로 세는 range!', P),
      fix('머리가 안 가요', '뱀이 <b>움직이지 않아요!</b> 😵', G, '    snakes[0].forward(20)', '', '몸통이 따라가려면 <b>머리</b>가 먼저 앞으로 가야 해요.', P),
      fix('한 번만 기어가요', '한 칸 가고 <b>멈춰요!</b> 😵', G, '        turtle.ontimer(move, 150)', '        pass', '다시 move 를 예약해야 해요.', P),
      change('더 멀리 가기', '가로 위치가 <b>160</b>이 될 때까지 가게 바꿔 보세요.', G, sub(G, '< 80', '< 160'), 'if 줄의 숫자', { play: { seq: [15], stamp: true } }),
      pick('기어가는 명령', '<b>move</b> 명령을 골라 만들어 보세요.', BODY(5), `
def move():  ## 기어가는 명령
    for i in range(len(snakes) - 1, 0, -1):  ## 꼬리부터
        snakes[i].goto(snakes[i-1].xcor(), snakes[i-1].ycor())  ## 앞 칸 자리로
    snakes[0].forward(20)  ## 머리는 앞으로
    turtle.ontimer(move, 150)  ## 또 하기
move()  ## 시작`, ['for i in range(len(snakes)):', 'snakes[i].forward(20)'], '몸통 먼저(꼬리부터), 머리는 그다음!', P),
      boss('move 직접 쓰기 🐍', '몸통은 준비됐어요. <b>move</b> 명령을 직접 만들어 <b>위쪽</b>으로 기어가게 해 보세요. (머리를 위로 돌리고, 계속 ontimer 150)', J(BODY(5), 'snakes[0].setheading(90)', 'def move():', '    ', 'move()'),
        J(BODY(5), 'snakes[0].setheading(90)', 'def move():', FOLLOW, '    turtle.ontimer(move, 150)', 'move()'), '① 꼬리부터 앞 칸 자리로 → ② 머리 forward(20) → ③ ontimer', P),
    ]);
  }

  // ---------- 27차시: 방향키로 뱀 조종하기 ----------
  {
    const MV = J('def move():', FOLLOW, '    turtle.ontimer(move, 200)');
    const G = J(BODY(5), MV, STEER, KEYS, 'move()');
    const P = { play: { seq: [2, 'Up', 3, 'Left', 3, 'Down', 2, 'Right', 2], stamp: true } };
    set(27, [
      card('위쪽으로 돌기 ⬆️', '↑ 키를 누르면 머리가 위를 봐요. 명령을 직접 써 보세요.', `{\n${BODY(5)}\n}\nW:def go_up():  ## 위로 돌기\n    W:snakes[0].setheading(90)  ## 머리만 위를 보기\nW:turtle.onkey(go_up, "Up")  ## 키 연결\nturtle.listen()`, '머리가 위를 봐요!'),
      card('반대 방향 막기 🙅', '아래로 가다가 바로 위로 가면 몸통을 물어요. <b>!=</b> 는 "같지 않으면" 이에요.', `def go_up():\n    T:if snakes[0].heading() != 270:  ## 아래를 보고 있지 않으면\n        W:snakes[0].setheading(90)\n{\n${BODY(5)}\n}\ngo_up()`, '아래를 볼 때는 위로 못 돌아요!'),
      fix('위 키가 아래로 가요', '↑ 를 누르면 <b>아래</b>로 가요! 😵', G, TURN('go_up', 270, 90), TURN('go_up', 270, 270), '위쪽은 몇 도?', P),
      fix('왼쪽 키가 안 먹어요', '← 키만 <b>말을 안 들어요!</b> 😵', G, 'turtle.onkey(go_left, "Left")', 'turtle.onkey(go_left, "left")', '키 이름의 첫 글자를 보세요.', P),
      fix('뒤로 돌아가요', '오른쪽으로 가다가 ← 를 누르면 <b>거꾸로 돌아요!</b> 😵', G, TURN('go_left', 0, 180), TURN('go_left', 90, 180), '← 를 막아야 할 때는 지금 방향이 <b>몇 도</b>일 때일까요?', { play: { seq: [3, 'Left', 3, 'Up', 2], stamp: true } }),
      change('더 긴 뱀 조종', '<b>8칸</b> 뱀으로 바꿔 보세요.', G, sub(G, 'range(5)', 'range(8)'), '몸통 만드는 반복 횟수', P),
      pick('오른쪽 키 만들기', '→ 키를 골라 만들어 보세요. 왼쪽으로 가는 중에는 돌면 안 돼요.', J(BODY(5), 'snakes[0].setheading(90)', MV), `
def go_right():  ## 오른쪽 명령
    if snakes[0].heading() != 180:  ## 왼쪽을 보고 있지 않으면
        snakes[0].setheading(0)  ## 오른쪽 보기
turtle.onkey(go_right, "Right")  ## → 키 연결
turtle.listen()  ## 귀 열기
move()  ## 시작`, ['if snakes[0].heading() != 0:', 'snakes[0].setheading(180)'], '오른쪽은 0, 반대는 180', { play: { seq: [3, 'Right', 3], stamp: true } }),
      boss('네 방향 중 두 개 ⬇️⬅️', '↑ → 는 있어요. <b>go_down</b> 과 <b>go_left</b> 를 만들고 키에 연결해 보세요. 반대 방향은 막아요!', J(BODY(5), MV, TURN('go_up', 270, 90), TURN('go_right', 180, 0), 'turtle.onkey(go_up, "Up")', 'turtle.onkey(go_right, "Right")', 'turtle.listen()', 'move()'),
        G, '아래(270)는 90일 때 막고, 왼쪽(180)은 0일 때 막아요.', P),
    ]);
  }

  // ---------- 28차시: 사과 먹고 길어지기 ----------
  {
    const APPLE = J('food = turtle.Turtle()', 'food.shape("circle")', 'food.color("red")', 'food.penup()', 'food.goto(40, 0)');
    const GROW = J('def grow():', '    body = turtle.Turtle()', '    body.shape("circle")', '    body.color("green")', '    body.penup()', '    body.speed(0)', '    body.goto(snakes[-1].xcor(), snakes[-1].ycor())', '    snakes.append(body)');
    const EAT = J('def eat():', '    if snakes[0].distance(food) < 15:', '        x = random.randint(-6, 6) * 20', '        y = random.randint(-4, 4) * 20', '        food.goto(x, y)', '        grow()');
    const MV = J('def move():', FOLLOW, '    eat()', '    turtle.ontimer(move, 200)');
    const G = J('import random', BODY(3), APPLE, GROW, EAT, MV, STEER, KEYS, 'move()');
    const P = { play: { seq: [8, 'Up', 4], stamp: true } };
    set(28, [
      card('사과 만들기 🍎', '사과도 거북이! 직접 써 보세요.', `W:food = turtle.Turtle()  ## 사과 만들기\nW:food.shape("circle")  ## 동그라미\nW:food.color("red")  ## 빨간색\nfood.penup()\nW:food.goto(@, 0)  ## 자리`, '사과가 생겼어요! 🍎'),
      card('몸통 늘리기 🆕', '새 칸을 만들어 <b>꼬리 자리</b>에 두고 기차에 붙여요. <b>snakes[-1]</b> 은 맨 뒤 칸이에요.', `{\n${BODY(3)}\n}\nbody = turtle.Turtle()\nbody.shape("circle")\nbody.color("green")\nbody.penup()\nW:body.goto(snakes[-1].xcor(), snakes[-1].ycor())  ## 꼬리 자리로\nW:snakes.append(body)  ## 붙이기\nprint(len(snakes))`, '4칸이 됐어요!'),
      fix('먹어도 안 길어져요', '사과는 도망가는데 뱀이 <b>그대로</b>예요! 😵', G, '        grow()', '', '먹었을 때 <b>길어지는 명령</b>을 불러야 해요.', P),
      fix('사과를 못 먹어요', '머리가 사과를 지나가는데 <b>아무 일도 없어요!</b> 😵', G, '    eat()\n', '', '움직일 때마다 먹었는지 확인해야 해요.', P),
      fix('사과가 안 도망가요', '먹은 자리에 사과가 <b>계속</b> 있어요! 😵', G, '        food.goto(x, y)', '        pass', '고른 자리로 사과를 옮겨요.', P),
      change('사과 위치 바꾸기', '사과를 <b>(100, 0)</b> 에 두어 보세요.', G, sub(G, 'food.goto(40, 0)', 'food.goto(100, 0)'), '처음 사과 자리의 숫자', { play: { seq: [1], stamp: true } }),
      pick('먹으면 길어지기', '<b>eat</b> 명령을 골라 만들어 보세요.', J('import random', BODY(3), APPLE, GROW), `
def eat():  ## 먹기 명령
    if snakes[0].distance(food) < 15:  ## 사과가 가까우면
        x = random.randint(-6, 6) * 20  ## 새 가로 자리
        y = random.randint(-4, 4) * 20  ## 새 세로 자리
        food.goto(x, y)  ## 사과 옮기기
        grow()  ## 몸통 늘리기
snakes[0].goto(40, 0)  ## 사과 자리로 가 보기
eat()  ## 먹기`, ['if snakes[0].distance(food) > 15:', 'body()'], '가까우면 → 자리 고르기 → 옮기기 → 길어지기', P),
      boss('eat 직접 쓰기 🍎', '<b>eat</b> 명령 안이 비어 있어요. 머리와 사과가 <b>15</b>보다 가까우면 사과를 아무 데나(가로 -6~6, 세로 -4~4 칸 × 20) 옮기고 길어지게 해 보세요.', sub(G, EAT, J('def eat():', '    ')), G, 'if distance < 15 → x → y → food.goto → grow()', P),
    ]);
  }

  // ---------- 29차시: 벽·꼬리에 닿으면 끝 ----------
  {
    const END = J('    x = snakes[0].xcor()', '    y = snakes[0].ycor()', '    dead = False', '    if x > 140 or x < -140 or y > 90 or y < -90:', '        dead = True', '    for body in snakes[1:]:', '        if snakes[0].distance(body) < 10:', '            dead = True', '    if dead:', '        snakes[0].write("GAME OVER", align="center", font=("Arial", 24, "bold"))', '    else:', '        turtle.ontimer(move, 200)');
    const MV = J('def move():', FOLLOW, END);
    const G = J(BODY(5), MV, STEER, KEYS, 'move()');
    const P = { play: { seq: [4, 'Up', 12], stamp: true } };
    set(29, [
      card('또는(or) 🧱', '<b>or</b> 는 "둘 중 하나라도". 네 벽을 한 줄에 검사해요.', `x = 200\ny = 0\nW:if x > 140 or x < -140:  ## 오른쪽 또는 왼쪽 벽\n    print("벽!")`, '200 은 벽 밖!'),
      card('죽었나? 맞다/아니다 💀', '<b>dead</b> 상자에 <b>True</b>(맞다) 나 <b>False</b>(아니다) 를 넣어요. 첫 글자는 큰 글자!', `x = 200\nW:dead = False  ## 아직 안 죽음\nif x > 140:\n    W:dead = True  ## 죽음\nprint(dead)`, 'True! 벽에 닿았어요.'),
      fix('위쪽 벽을 뚫어요', '위로 계속 올라가도 <b>안 끝나요!</b> 😵', G, ' or y > 90', '', '네 벽 중 어느 것이 빠졌나요?', P),
      fix('시작하자마자 끝', '시작하자마자 <b>GAME OVER!</b> 😵', G, 'snakes[1:]', 'snakes', '머리(0번)가 <b>자기 자신</b>과 닿았다고 생각해요. 1번 칸부터!', P),
      fix('한 칸 가고 멈춰요', '한 칸만 가고 <b>멈춰요!</b> 😵', G, '        turtle.ontimer(move, 200)', '        pass', '안 죽었으면 또 움직이게 예약해요.', P),
      change('넓은 경기장', '벽을 <b>가로 ±160</b> 으로 넓혀 보세요.', G, sub(G, 'x > 140 or x < -140', 'x > 160 or x < -160'), 'if 줄의 가로 숫자 2개', { play: { seq: [20], stamp: true } }),
      pick('게임 오버 검사', '<b>move</b> 의 검사 부분을 골라 만들어 보세요.', J(BODY(5), 'def move():', FOLLOW, '    x = snakes[0].xcor()'), `
    if x > 140:  ## 오른쪽 벽에 닿았으면
        snakes[0].write("GAME OVER", align="center", font=("Arial", 24, "bold"))  ## 끝 글씨
    else:  ## 아니면
        turtle.ontimer(move, 200)  ## 계속 가기
move()  ## 시작`, ['if x < 140:', 'turtle.ontimer(move)'], '닿았으면 끝, 아니면 계속!', { play: { seq: [12], stamp: true } }),
      boss('벽 검사 직접 쓰기 🧱', '검사 부분이 비어 있어요. 머리가 가로 ±140 또는 세로 ±90 을 넘으면 GAME OVER (Arial 24 bold, 가운데), 아니면 계속 가게 해 보세요.',
        J(BODY(5), 'def move():', FOLLOW, '    x = snakes[0].xcor()', '    y = snakes[0].ycor()', '    ', STEER, KEYS, 'move()'),
        J(BODY(5), 'def move():', FOLLOW, '    x = snakes[0].xcor()', '    y = snakes[0].ycor()', '    if x > 140 or x < -140 or y > 90 or y < -90:', '        snakes[0].write("GAME OVER", align="center", font=("Arial", 24, "bold"))', '    else:', '        turtle.ontimer(move, 200)', STEER, KEYS, 'move()'), 'if 조건 4개를 or 로 → write / else: → ontimer', P),
    ]);
  }

  // ---------- 30차시: 나만의 그림판 ----------
  {
    const F = (name, line) => J(`def ${name}():`, `    ${line}`);
    const KEY = (f, k) => `turtle.onkey(${f}, "${k}")`;
    const FUNS = J(F('erase', 't.clear()'), F('red', 't.color("red")'), F('blue', 't.color("blue")'), F('thick', 't.pensize(12)'));
    const G = J('t.pensize(4)', 't.color("green")', FUNS, 'turtle.onscreenclick(t.goto)', KEY('erase', 'c'), KEY('red', 'r'), KEY('blue', 'b'), KEY('thick', 't'), 'turtle.listen()');
    const P = { play: { seq: [[100, 0], 'r', [100, 80], 'b', [0, 80], 't', [-100, 0]] } };
    set(30, [
      card('끌고 다니며 그리기 🖱️', '<b>ondrag</b> 는 "거북이를 잡고 끌면" 이에요. 따라 쓰고 실행한 뒤 <b>거북이를 잡고 끌어</b> 보세요.', `t.speed(0)\nT:t.ondrag(t.goto)  ## 끌면 따라가기`, '손으로 그리는 그림판! 🖌️'),
      card('지우개와 색깔 키 🧽', 'c 는 지우개, r 은 빨강! 명령과 연결 줄을 직접 써 보세요.', `t.ondrag(t.goto)\nW:def erase():\n    W:t.clear()\ndef red():\n    W:t.color("red")\nW:turtle.onkey(erase, "c")\nturtle.onkey(red, "r")\nturtle.listen()`, '그림판에 도구가 생겼어요!'),
      fix('파란색 대신 빨간색', '<b>b</b> 를 눌렀는데 <b>빨간색</b>이 돼요! 😵', G, F('blue', 't.color("blue")'), F('blue', 't.color("red")'), 'blue 명령 안의 색을 보세요.', P),
      fix('굵기 키가 안 돼요', '<b>t</b> 키를 눌러도 선이 <b>안 굵어져요!</b> 😵', G, KEY('thick', 't'), KEY('thick', 'w'), 'onkey 줄의 키 이름을 확인해요.', P),
      fix('클릭해도 안 그려져요', '눌러도 거북이가 <b>꼼짝도 안 해요!</b> 😵', G, 'turtle.onscreenclick(t.goto)', '', '"화면을 누르면 거기로 가" 줄이 필요해요.', P),
      change('초록 키 달기', '<b>g</b> 키를 누르면 초록이 되게, blue 명령과 키를 <b>green</b> 으로 바꿔 보세요.', G, sub(sub(G, F('blue', 't.color("blue")'), F('green', 't.color("green")')), KEY('blue', 'b'), KEY('green', 'g')), '명령 이름, 색, onkey 의 이름과 키', { play: { seq: [[100, 0], 'r', [100, 80], 'g', [0, 80]] } }),
      pick('나의 그림판', '클릭으로 그리고 지우는 그림판을 골라 만들어 보세요.', null, `
t.pensize(6)  ## 굵은 펜
def erase():  ## 지우개 명령
    t.clear()  ## 모두 지우기
turtle.onscreenclick(t.goto)  ## 누른 곳으로 선 긋기
turtle.onkey(erase, "c")  ## c 키에 지우개
turtle.listen()  ## 귀 열기`, ['t.ondrag(t.erase)', 'turtle.onkey(t.goto, "c")'], '명령을 만들고 → 클릭과 키에 연결해요.', { play: { seq: [[100, 0], [100, 80], 'c', [-80, 40], [-80, -60]] } }),
      boss('금색 펜과 얇은 펜 ✨', '<b>g</b> 키 = 금색(gold), <b>s</b> 키 = 굵기 <b>2</b>. 명령 <b>gold</b> 와 <b>small</b> 을 만들고 연결해 보세요.', G,
        sub(G, 'turtle.listen()', J(F('gold', 't.color("gold")'), F('small', 't.pensize(2)'), KEY('gold', 'g'), KEY('small', 's'), 'turtle.listen()')), '명령 2개 + onkey 2줄. listen 위에 써요.', { play: { seq: [[100, 0], 'g', [100, 80], 's', [-100, 80]] } }),
    ]);
  }
})();
