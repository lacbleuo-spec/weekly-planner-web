import { create } from 'zustand';

// 위젯 제목 줄의 돋보기로 검색을 열고 닫으므로, 어느 일정 위젯이 검색 중인지 틀과 내용이 같이 본다.
interface EventSearchState {
  searching: Record<string, boolean>;
  setSearching: (widgetId: string, searching: boolean) => void;
}

export const useEventSearchStore = create<EventSearchState>((set) => ({
  searching: {},
  setSearching: (widgetId, searching) => set((s) => ({ searching: { ...s.searching, [widgetId]: searching } })),
}));
