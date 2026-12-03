import type { Locale } from '../i18n/locale';

// 위크보드 플래닝 구조:
// 인생 한 줄 -> 최상위 목표 -> 아웃라이너 -> 오늘 할 일 -> 루틴 -> 일정

export type WidgetType =
  | 'lifeLine'
  | 'topGoal'
  | 'roadmap'
  | 'dailyGoal'
  | 'timetable'
  | 'weeklyTimeline';

export interface LifeLineItem {
  id: string;
  title: string;
  createdAt: number;
  updatedAt?: number; // 파일 병합용: 마지막으로 바꾼 시각
}

export interface TopGoal {
  id: string;
  title: string; // 목표
  // 목표에 이르게 된 이유. 필수는 아니고, 예전 파일에는 없다.
  belief?: string; // 사회적 통념
  thought?: string; // 나의 사유
  wish?: string; // 이루고자 하는 마음
  createdAt: number;
  updatedAt?: number; // 파일 병합용: 마지막으로 바꾼 시각
}

export interface RoadmapNode {
  id: string;
  topGoalId: string;
  parentId: string | null;
  title: string;
  createdAt: number;
  updatedAt?: number; // 파일 병합용: 마지막으로 바꾼 시각
}

export interface DailyGoalItem {
  id: string;
  date: string; // YYYY-MM-DD
  roadmapNodeId: string | null;
  title: string;
  done: boolean;
  createdAt: number;
  updatedAt?: number; // 파일 병합용: 마지막으로 바꾼 시각
}

// 아이폰 캘린더처럼 실제 날짜/시각을 갖는 일정. 여러 날에 걸칠 수도 있다.
export interface CalendarEvent {
  id: string;
  title: string;
  startAt: number; // epoch ms
  endAt: number; // epoch ms
  allDay: boolean;
  alarmMinutesBefore: number | null; // null = 알림 없음, 0 = 이벤트 시간에, 그 외 = 시작 전 분(分)
  color: string;
  updatedAt?: number;
}

// 대학교 시간표처럼 특정 날짜가 아니라 요일마다 매주 반복되는 루틴.
export interface RoutineBlock {
  id: string;
  dayOfWeek: number; // 0 = Mon ... 6 = Sun
  startHour: number; // 0-24, 30분 단위는 소수점(.5)로 표현
  endHour: number;
  title: string;
  color: string;
  updatedAt?: number;
}

// 자유배치 캔버스 위의 위젯 인스턴스.
// config는 위젯별로 다른 참조값을 담는다 (예: roadmap의 topGoalId).
export interface CanvasWidget {
  id: string;
  type: WidgetType;
  x: number;
  y: number;
  width: number;
  height: number;
  zIndex: number;
  config?: Record<string, string>;
  // 위젯 헤더의 눈 아이콘으로 가이드 말풍선을 따로 껐다 켤 수 있게 한다. 기본값(undefined)은 켜짐이다.
  guideVisible?: boolean;
  updatedAt?: number;
}

export interface PlanningSnapshot {
  lifeLines: LifeLineItem[];
  topGoals: TopGoal[];
  roadmapNodes: RoadmapNode[];
  dailyGoals: DailyGoalItem[];
  events: CalendarEvent[];
  routineBlocks: RoutineBlock[];
  widgets: CanvasWidget[];
  // 저장한 시점의 화면 언어. 예전 파일에는 없을 수 있다.
  locale?: Locale;
  // 지운 항목의 기록('컬렉션:id' -> 지운 시각). 여러 기기가 같은 파일을 쓸 때 지운 항목이 되살아나지 않게 한다.
  tombstones?: Record<string, number>;
  updatedAt: number;
}
