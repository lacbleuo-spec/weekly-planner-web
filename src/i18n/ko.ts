// 번역의 기준(소스) 언어. en.ts 같은 다른 언어는 이 모양(Dictionary)을 그대로 따른다.
//
// 문구 안의 {이름}은 코드에서 값으로 채워진다.
// - 위젯 이름: {lifeLine} {topGoal} {roadmap} {dailyGoal} {timetable} {weeklyTimeline}
// - 날짜/시간: {year} {month} {monthName} {day} {weekday} {period} {hour} {minute}
interface AboutParagraph {
  text: string;
  emphasized?: boolean;
}

const aboutParagraphs: AboutParagraph[] = [
  {
    text: '완벽해 보였던 계획도 삶 속으로 들어오면 금방 흔들립니다.\n예상보다 일이 바빠지기도 하고, 몸이 생각보다 따라 주지 않기도 하고, 처음에는 중요해 보였던 일이 막상 해 보면 내 방향과 맞지 않을 수도 있습니다.',
  },
  { text: '그래서 계획은 현실과 만나면서 반드시 수정될 수밖에 없습니다.' },
  {
    text: '계획이 너무 복잡하게 연결되어 있으면, 작은 수정 하나가 전체를 흔드는 큰 사건처럼 느껴집니다. 오늘의 계획을 조금 바꾸고 싶을 뿐인데, 월 목표를 고쳐야 하고, 분기 목표를 다시 계산해야 하고 연간 목표의 흐름까지 손봐야 합니다.',
  },
  {
    text: '그러다 보면 계획을 고치는 일 자체가 또 하나의 일이 됩니다.\n이 지점에서 많은 사람들이 지칩니다.',
  },
  { text: '좋은 계획은 나를 자주 다시 시작하게 해 주어야 합니다.', emphasized: true },
  {
    text: '만약 전체 흐름을 미리 그려 보고 싶다면, 월 목표나 분기 목표를 세우기보다 {roadmap}으로 방향과 아이디어를 자유롭게 펼쳐 보는 편이 훨씬 도움이 됩니다.',
  },
];

const ko = {
  app: {
    title: 'Planner Toolkit', // 앱 이름은 번역하지 않고 영어로 고정한다.
  },
  file: {
    defaultName: '무제',
    typeDescription: '플래너 툴킷 파일',
  },
  about: {
    open: '소개',
    title: '플래너 툴킷에는 왜 연간 목표, 분기 목표, 월 목표, 주간 목표가 없을까요?',
    paragraphs: aboutParagraphs,
  },
  topbar: {
    file: '파일',
    new: '새로 만들기',
    open: '열기',
    save: '저장',
    saveAs: '다른 이름으로 저장',
    language: '언어',
  },
  canvas: {
    emptyIntro: '플래너 툴킷은 목적, 목표, 루틴, 일정을 한 번에 관리하는 플래닝 도구입니다.',
    emptyHint: '오른쪽 아래 + 버튼으로 위젯을 추가하고 원하는 위치로 옮겨보세요.',
  },
  zoom: {
    zoomIn: '확대',
    zoomOut: '축소',
    reset: '보기 초기화',
  },
  widgetMenu: {
    heading: '캔버스에 추가할 위젯',
    open: '위젯 추가',
  },
  widgets: {
    lifeLine: {
      title: '태도를 이끄는 문장',
      empty: '아직 태도를 이끄는 문장이 없어요.',
      addPlaceholder: '태도를 이끄는 문장 추가',
    },
    topGoal: {
      title: '이루고 싶은 목표',
      empty: '아직 이루고 싶은 목표가 없어요.',
      addGoal: '목표 추가',
      save: '저장',
      beliefLabel: '사회적 통념',
      thoughtLabel: '나의 사유',
      wishLabel: '이루고자 하는 마음',
      goalLabel: '목표',
      beliefPlaceholder: '사람들이 당연하게 여기는 생각',
      thoughtPlaceholder: '그 생각을 나는 어떻게 보는지',
      wishPlaceholder: '내가 바라는 현실',
      goalPlaceholder: '그래서 이루고 싶은 것',
      noGoal: '목표 없음',
    },
    roadmap: {
      title: '마인드맵',
      needTopGoal: '먼저 이루고 싶은 목표를 추가해주세요.',
      empty: '이 목표를 위해 떠오르는 생각을 추가해보세요.',
      addPlaceholder: '새 항목',
      addChildPlaceholder: '하위 항목',
      addChild: '하위 추가',
    },
    dailyGoal: {
      title: '한 주간 할 일',
      addPlaceholder: '할 일 추가',
    },
    timetable: {
      title: '루틴',
      addRoutine: '루틴 추가',
      titlePlaceholder: '제목',
      startsLabel: '시작',
      endsLabel: '종료',
      overlapError: '이미 같은 시간대에 다른 루틴이 있어요.',
      empty: '아직 추가된 루틴이 없어요.',
      dragHint: '핸들을 드래그해서 시간을 정해보세요.',
      save: '저장',
      cancel: '취소',
      delete: '삭제',
    },
    weeklyTimeline: {
      title: '일정',
      allDay: '하루종일',
      noEvents: '이 날은 일정이 없어요.',
      addEvent: '이벤트 추가',
      eventTitlePlaceholder: '제목',
      allDayLabel: '하루종일',
      startsLabel: '시작',
      endsLabel: '종료',
      rangeError: '종료 시각이 시작 시각보다 빠를 수 없어요.',
      alarmLabel: '알림',
      alarmNone: '없음',
      alarmAtTime: '이벤트 시간에',
      alarmMin5: '5분 전',
      alarmMin10: '10분 전',
      alarmMin15: '15분 전',
      alarmMin30: '30분 전',
      alarmHour1: '1시간 전',
      alarmHour2: '2시간 전',
      alarmDay1: '1일 전',
      alarmDay2: '2일 전',
      alarmWeek1: '1주 전',
      save: '저장',
      cancel: '취소',
      delete: '삭제',
    },
  },
  common: {
    add: '추가',
    edit: '수정',
    delete: '삭제',
    cancel: '취소',
    confirm: '확인',
    moveUp: '위로 이동',
    moveDown: '아래로 이동',
    close: '닫기',
  },
  confirm: {
    openTitle: '파일 열기',
    openMessage: '선택한 파일의 내용으로 지금 캔버스를 덮어씁니다. 저장하지 않은 내용은 사라져요. 계속할까요?',
    openConfirm: '열기',
    newTitle: '새로 만들기',
    newMessage: '지금 캔버스를 비웁니다. 저장하지 않은 내용은 사라져요. 계속할까요?',
    newConfirm: '새로 만들기',
  },
  saveAsPrompt: {
    title: '파일 이름',
    confirm: '저장',
  },
  autoSave: {
    label: '자동 저장',
    needFile: '파일을 저장하거나 열면 켤 수 있어요.',
    saving: '저장 중…',
    saved: '저장됨',
    error: '파일 오류',
  },
  alerts: {
    autoSaveFailMessage: '자동 저장에 실패해서 껐어요. 저장 메뉴로 직접 저장해 주세요.',
    saveDoneMessage: '저장했어요.',
    saveFailTitle: '저장에 실패했어요.',
    openDoneMessage: '파일을 열었어요.',
    openReadOnlyMessage: '파일을 열었어요. 쓰기를 허용하지 않아 자동 저장은 꺼 둘게요.',
    openInvalidFileMessage: '플래너 툴킷 파일이 아니에요.',
  },
  date: {
    // 요일 배열은 JS의 getDay()(0=일요일) 기준이다.
    weekdaysShort: ['일', '월', '화', '수', '목', '금', '토'],
    // 위크보드의 한 주는 언어와 상관없이 월요일에 시작한다.
    weekdaysMonFirst: ['월', '화', '수', '목', '금', '토', '일'],
    monthsShort: ['1월', '2월', '3월', '4월', '5월', '6월', '7월', '8월', '9월', '10월', '11월', '12월'],
    dateLabel: '{month}월 {day}일 ({weekday})',
    monthLabel: '{year}년 {month}월',
    datePill: '{year}. {month}. {day}.',
    time12: '{period} {hour}:{minute}',
    am: '오전',
    pm: '오후',
    prevDay: '이전 날',
    nextDay: '다음 날',
    prevWeek: '이전 주',
    nextWeek: '다음 주',
    prevMonth: '이전 달',
    nextMonth: '다음 달',
    hourField: '시',
    minuteField: '분',
    periodField: '오전/오후',
  },
  widgetGuide: {
    perWidgetToggleLabel: '이 위젯 가이드 표시',
    exampleLabel: '예시',
    lifeLine: {
      title: '태도를 이끄는 문장을 적어보세요.',
      body: '어떤 태도로 살아가고 싶은지 생각해 보세요.\n\n직접 만든 문장도 좋고, 그 의미에 공감하는 이미 알려진 문장도 좋아요. 여러 개여도 괜찮아요.',
      example: '어떤 이는 근심하는 듯하나 항상 기뻐하고, 가난한 듯하나 많은 이를 풍요롭게 하며, 아무것도 없는 듯하나 모든 것을 지니고 있다.',
    },
    topGoal: {
      title: '무엇을 할 수 있는가에서 무엇을 바라는가로',
      body: 'AI 시대에는 자신의 능력과 노력의 의미에 대해 무력감을 느낄 수 있어요. 우리가 오랫동안 개인의 능력과 삶의 의미를 연결해 왔기 때문이에요.\n\n하지만 내가 바라는 현실을 구현하는 능력과 그러한 현실을 바라는 마음은 서로 다른 문제예요. 능력이 대체될 수 있다는 사실만으로 그 마음까지 사라지는 것은 아니에요.\n\n이룰 수 있는 능력보다 이루고자 하는 마음을 우위에 두고 목표를 세워보는 건 어떨까요?\n\n다만 내가 원하는 것이라고 믿어온 것이 정말 내가 원하는 것인지 생각해 볼 필요가 있어요. 사회가 중요하다고 말해 온 것을 무비판적으로 받아들이고, 그것을 자신의 바람이라고 여기고 있을 수도 있으니까요.\n\n사회적 통념에 대한 개인의 사유를 통해 내가 무엇을 중요하게 여기고, 어떠한 현실을 바라는지 살펴보세요.\n\n반드시 기존의 통념을 부정하거나 독창적인 생각을 할 필요는 없어요. 중요한 것은 자신의 사유를 통해 무엇을 바라는지 이해하고, 그 바람을 바탕으로 목표를 세우는 것이에요.',
      example: '사회적 통념 → 꽃은 비싸고 특별한 날에 구매하는 것이다.\n나의 사유 → 꽃을 저렴하고 쉽게 구매할 수 있다면 평범한 일상도 특별해질 수 있지 않을까?\n이루고자 하는 마음 → 사람들이 평범한 일상에서도 부담 없이 꽃을 즐길 수 있었으면 좋겠다.\n목표 → 퇴근길에 부담 없이 꽃 한 송이를 구매할 수 있는 꽃집 창업.',
    },
    roadmap: {
      title: '목표를 이루는 데 도움이 될 방법을 자유롭게 적어보세요.',
      body: '',
      example: '꽃집 창업 → 꽃 유통 구조 조사, 퇴근길 유동 인구 조사, 한 송이 판매 방식 구상, 매장 디자인 구상',
    },
    dailyGoal: {
      title: '한 주간 할 수 있는 만큼 계획해 보세요.',
      body: '작은 만족은 생각보다 중요해요.',
      example: '꽃 도매시장 조사하기, 주변 꽃집 3곳 방문하기, 한 송이 포장 방식 스케치하기',
    },
    timetable: {
      title: '잠, 출퇴근, 식사, 집안일처럼 매일 반복하는 루틴을 적어보세요.',
      body: '적어 두면 내가 실제로 쓸 수 있는 시간이 얼마인지 한눈에 보여요.',
      example: '',
    },
    weeklyTimeline: {
      title: '약속, 예약, 회의 같은 일정을 적어보세요.',
      body: '적어 두면 내가 실제로 쓸 수 있는 시간이 얼마인지 한눈에 보여요.',
      example: '',
    },
  },
};

export default ko;
export type Dictionary = typeof ko;
