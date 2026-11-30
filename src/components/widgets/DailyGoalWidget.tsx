import { Check, ChevronDown, ChevronLeft, ChevronRight, ChevronUp, Pencil, Plus, X } from 'lucide-react';
import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react';

import { useDict } from '../../i18n';
import { addDays, addWeeks, formatDate, formatDateLabel, formatWeekRange, startOfWeek } from '../../lib/date';
import { usePlanningStore } from '../../store/usePlanningStore';
import { isEnterKey } from '../../lib/keyboard';

// 한 주간 할 일: 월요일부터 일요일까지 날마다 할 일을 적는다.
// 항목은 예전처럼 날짜(date)별로 저장되므로, 위젯은 한 주의 7일을 한꺼번에 보여 줄 뿐이다.
export function DailyGoalWidget() {
  const dict = useDict();
  const [weekOffset, setWeekOffset] = useState(0);
  const today = formatDate(new Date());
  const monday = useMemo(() => addWeeks(startOfWeek(new Date()), weekOffset), [weekOffset]);
  const days = useMemo(() => Array.from({ length: 7 }, (_, i) => addDays(monday, i)), [monday]);

  const dailyGoals = usePlanningStore((s) => s.dailyGoals);
  const addDailyGoal = usePlanningStore((s) => s.addDailyGoal);
  const updateDailyGoal = usePlanningStore((s) => s.updateDailyGoal);
  const moveDailyGoal = usePlanningStore((s) => s.moveDailyGoal);
  const toggleDailyGoalDone = usePlanningStore((s) => s.toggleDailyGoalDone);
  const deleteDailyGoal = usePlanningStore((s) => s.deleteDailyGoal);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editValue, setEditValue] = useState('');

  // 이번 주를 열면 오늘이 맨 위에 오도록 스크롤한다.
  const listRef = useRef<HTMLDivElement>(null);
  const todayRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    list.scrollTop = weekOffset === 0 && todayRef.current ? todayRef.current.offsetTop - list.offsetTop : 0;
  }, [weekOffset]);

  const startEdit = (id: string, title: string) => {
    setEditingId(id);
    setEditValue(title);
  };

  const commitEdit = () => {
    const trimmed = editValue.trim();
    if (editingId && trimmed) updateDailyGoal(editingId, trimmed);
    setEditingId(null);
  };

  const onEditKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (isEnterKey(e)) commitEdit();
    if (e.key === 'Escape') setEditingId(null);
  };

  return (
    <div className="flex h-full flex-col">
      <div className="mb-1.5 flex items-center justify-between text-subink">
        <button
          onClick={() => setWeekOffset((o) => o - 1)}
          aria-label={dict.date.prevWeek}
          className="hover:text-accent"
        >
          <ChevronLeft size={16} />
        </button>
        <span className="text-[12px] font-medium">{formatWeekRange(monday)}</span>
        <button
          onClick={() => setWeekOffset((o) => o + 1)}
          aria-label={dict.date.nextWeek}
          className="hover:text-accent"
        >
          <ChevronRight size={16} />
        </button>
      </div>
      <div ref={listRef} className="relative min-h-0 flex-1 overflow-y-auto">
        {days.map((day) => {
          const date = formatDate(day);
          const isToday = date === today;
          const items = dailyGoals.filter((g) => g.date === date);
          return (
            <div key={date} ref={isToday ? todayRef : undefined} className="border-b border-line pb-1.5 pt-2 last:border-b-0">
              <p className={`text-[12px] font-medium ${isToday ? 'text-accent' : 'text-subink'}`}>
                {formatDateLabel(day, dict.date)}
              </p>
              {items.map((g, index) => (
                <div key={g.id} className="group flex items-center justify-between gap-2 py-1">
                  {editingId === g.id ? (
                    <input
                      value={editValue}
                      onChange={(e) => setEditValue(e.target.value)}
                      onKeyDown={onEditKeyDown}
                      onBlur={commitEdit}
                      autoFocus
                      onFocus={(e) => e.target.select()}
                      className="min-w-0 flex-1 bg-transparent text-[14px] text-ink focus:outline-none"
                    />
                  ) : (
                    <button
                      onClick={() => toggleDailyGoalDone(g.id)}
                      className="flex flex-1 items-center gap-2 text-left"
                    >
                      <span
                        className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
                          g.done ? 'border-accent bg-accent text-on-accent' : 'border-line text-transparent'
                        }`}
                      >
                        <Check size={11} strokeWidth={3} />
                      </span>
                      <span
                        className={`flex-1 text-[14px] ${g.done ? 'text-faint line-through' : 'text-ink'}`}
                      >
                        {g.title}
                      </span>
                    </button>
                  )}
                  <div className="flex items-center gap-2 opacity-0 transition group-hover:opacity-100">
                    <button
                      onClick={() => moveDailyGoal(g.id, 'up')}
                      disabled={index === 0}
                      aria-label={dict.common.moveUp}
                      className="text-faint hover:text-accent disabled:pointer-events-none disabled:opacity-30"
                    >
                      <ChevronUp size={14} />
                    </button>
                    <button
                      onClick={() => moveDailyGoal(g.id, 'down')}
                      disabled={index === items.length - 1}
                      aria-label={dict.common.moveDown}
                      className="text-faint hover:text-accent disabled:pointer-events-none disabled:opacity-30"
                    >
                      <ChevronDown size={14} />
                    </button>
                    <button
                      onClick={() => startEdit(g.id, g.title)}
                      aria-label={dict.common.edit}
                      className="text-faint hover:text-accent"
                    >
                      <Pencil size={14} />
                    </button>
                    <button
                      onClick={() => deleteDailyGoal(g.id)}
                      aria-label={dict.common.delete}
                      className="text-faint hover:text-danger"
                    >
                      <X size={14} />
                    </button>
                  </div>
                </div>
              ))}
              <DayAddRow
                placeholder={dict.widgets.dailyGoal.addPlaceholder}
                onSubmit={(title) => addDailyGoal(date, title)}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}

// 날마다 붙는 짧은 입력 줄. 위젯 아래의 AddRow와 같은 모양에서 위쪽 선만 뺐다.
function DayAddRow({ placeholder, onSubmit }: { placeholder: string; onSubmit: (value: string) => void }) {
  const [value, setValue] = useState('');

  const submit = () => {
    const trimmed = value.trim();
    if (!trimmed) return;
    onSubmit(trimmed);
    setValue('');
  };

  return (
    <div className="flex items-center gap-1.5 py-1">
      <input
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={(e) => isEnterKey(e) && submit()}
        placeholder={placeholder}
        className="min-w-0 flex-1 bg-transparent text-[13px] text-ink placeholder:text-faint focus:outline-none"
      />
      <button
        onClick={submit}
        className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent transition hover:bg-accent hover:text-on-accent"
        aria-label={placeholder}
      >
        <Plus size={12} strokeWidth={2.5} />
      </button>
    </div>
  );
}
