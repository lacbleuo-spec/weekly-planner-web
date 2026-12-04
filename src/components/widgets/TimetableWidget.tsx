import { Pencil, Plus, X } from 'lucide-react';
import { useMemo, useState } from 'react';

import { useDict } from '../../i18n';
import { hasRoutineOverlap, ROUTINE_COLOR_BRAND, routineColorMap } from '../../lib/routine';
import { usePlanningStore } from '../../store/usePlanningStore';
import type { RoutineBlock } from '../../types/planning';
import { InlineConfirm } from '../ui/InlineConfirm';
import { hourToTimeString, TimeRangeDial } from '../ui/TimeRangeDial';

// 요일별 보기 화면의 정적인(드래그 불가) 원형 개요 — TimeRangeDial과 같은 크기로 맞춘다.
const SIZE = 280;
const CENTER = SIZE / 2;
const RADIUS = 96;
const STROKE = 16;
const TICK_R = RADIUS + 18;
const LABEL_R = TICK_R + 12;

function hourToPoint(hour: number, radius: number): { x: number; y: number } {
  const rad = (hour / 24) * Math.PI * 2;
  return { x: CENTER + radius * Math.sin(rad), y: CENTER - radius * Math.cos(rad) };
}

function describeArc(startHour: number, endHour: number, radius: number): string {
  const start = hourToPoint(startHour, radius);
  const end = hourToPoint(endHour, radius);
  let sweep = endHour - startHour;
  if (sweep <= 0) sweep += 24;
  const largeArc = sweep > 12 ? 1 : 0;
  return `M ${start.x} ${start.y} A ${radius} ${radius} 0 ${largeArc} 1 ${end.x} ${end.y}`;
}

function DialTicks() {
  return (
    <>
      {Array.from({ length: 24 }).map((_, h) => {
        const p = hourToPoint(h, TICK_R);
        const major = h % 6 === 0;
        return <circle key={h} cx={p.x} cy={p.y} r={major ? 1.6 : 1} className={major ? 'fill-subink' : 'fill-faint'} />;
      })}
      {[0, 6, 12, 18].map((h) => {
        const p = hourToPoint(h, LABEL_R);
        return (
          <text
            key={h}
            x={p.x}
            y={p.y}
            textAnchor="middle"
            dominantBaseline="middle"
            className="fill-faint text-[10px] font-medium"
          >
            {h === 0 ? 24 : h}
          </text>
        );
      })}
    </>
  );
}

export function TimetableWidget() {
  const dict = useDict();
  const t = dict.widgets.timetable;
  const days = dict.date.weekdaysMonFirst; // 월화수목금토일, RoutineBlock.dayOfWeek(0=월)과 순서 일치

  const routineBlocks = usePlanningStore((s) => s.routineBlocks);
  const addRoutineBlock = usePlanningStore((s) => s.addRoutineBlock);
  const updateRoutineBlock = usePlanningStore((s) => s.updateRoutineBlock);
  const deleteRoutineBlock = usePlanningStore((s) => s.deleteRoutineBlock);

  const todayIndex = (new Date().getDay() + 6) % 7; // JS: 0=일 → 0=월 기준으로 보정
  const [viewDay, setViewDay] = useState(todayIndex);

  const [showForm, setShowForm] = useState(false);
  // 목록에서 고른 루틴을 고치는 중이면 그 루틴과 "같은 루틴"(이름과 시간이 같은, 요일만 다른 것들)의 id. 새로 추가하는 중이면 빈 배열.
  const [editingIds, setEditingIds] = useState<string[]>([]);
  const editing = editingIds.length > 0;
  const [title, setTitle] = useState('');
  const [selectedDays, setSelectedDays] = useState<Set<number>>(new Set());
  const [startHour, setStartHour] = useState(9);
  const [endHour, setEndHour] = useState(10);
  const [overlapDays, setOverlapDays] = useState<number[]>([]);
  // 색은 저장하지 않고 그릴 때 계산한다: 요일마다 0시부터 시계 방향으로 진한 파랑 → 연한 파랑.
  const colorOf = useMemo(() => routineColorMap(routineBlocks), [routineBlocks]);

  // 삭제를 누른 루틴. 여러 요일에 등록된 루틴이면 어디까지 지울지 묻는 동안 담아 둔다.
  const [deleting, setDeleting] = useState<RoutineBlock | null>(null);

  // "같은 루틴" = 이름과 시간이 같고 요일만 다른 것들. 수정과 삭제가 같은 기준을 쓴다.
  const sameRoutine = (b: RoutineBlock) =>
    routineBlocks.filter((x) => x.title === b.title && x.startHour === b.startHour && x.endHour === b.endHour);

  // 한 요일에만 있는 루틴은 고를 것이 없으므로 바로 지운다.
  const requestDelete = (b: RoutineBlock) => {
    if (sameRoutine(b).length > 1) setDeleting(b);
    else deleteRoutineBlock(b.id);
  };

  const deletingDays = deleting
    ? sameRoutine(deleting)
        .map((x) => x.dayOfWeek)
        .sort((a, b) => a - b)
        .map((i) => days[i])
        .join(', ')
    : '';

  const deleteThisDay = () => {
    if (deleting) deleteRoutineBlock(deleting.id);
    setDeleting(null);
  };

  const deleteAllDays = () => {
    if (deleting) sameRoutine(deleting).forEach((x) => deleteRoutineBlock(x.id));
    setDeleting(null);
  };

  // 묻는 중에 다른 요일을 보거나 추가/수정 화면을 열면 질문은 닫는다.
  const showDay = (i: number) => {
    setDeleting(null);
    setViewDay(i);
  };

  const openForm = () => {
    setDeleting(null);
    setEditingIds([]);
    setTitle('');
    setSelectedDays(new Set([viewDay]));
    setStartHour(9);
    setEndHour(10);
    setOverlapDays([]);
    setShowForm(true);
  };

  const openEdit = (b: RoutineBlock) => {
    // 여러 요일에 한꺼번에 넣은 루틴은 고칠 때도 그 요일들이 그대로 선택된 채로 열린다.
    const same = sameRoutine(b);
    setDeleting(null);
    setEditingIds(same.map((x) => x.id));
    setTitle(b.title);
    setSelectedDays(new Set(same.map((x) => x.dayOfWeek)));
    setStartHour(b.startHour);
    setEndHour(b.endHour);
    setOverlapDays([]);
    setShowForm(true);
  };

  // 고치는 중인 루틴 자신들은 겹침 검사와 미리보기에서 뺀다(자기 자리를 옮길 때 충돌로 보이면 안 된다).
  const others = routineBlocks.filter((b) => !editingIds.includes(b.id));

  const toggleDay = (i: number) => {
    setSelectedDays((prev) => {
      const next = new Set(prev);
      if (next.has(i)) {
        if (next.size > 1) next.delete(i); // 최소 하나는 선택돼 있어야 한다.
      } else {
        next.add(i);
      }
      return next;
    });
    setOverlapDays([]);
  };

  // 같은 요일에 시간이 겹치는 루틴이 이미 있는지 확인한다(자정을 넘는 시간대도 포함 — lib/routine.ts).
  const overlaps = (day: number, s: number, e: number) => hasRoutineOverlap(others, day, s, e);

  const save = () => {
    const trimmed = title.trim();
    if (!trimmed || selectedDays.size === 0) return;
    const conflicts = Array.from(selectedDays).filter((day) => overlaps(day, startHour, endHour));
    if (conflicts.length > 0) {
      setOverlapDays(conflicts);
      return;
    }
    if (editing) {
      // 고른 요일에 이미 있는 루틴은 그 자리에서 고치고, 새로 고른 요일에는 만들고, 고르지 않은 요일의 것은 지운다.
      const group = routineBlocks.filter((b) => editingIds.includes(b.id));
      group.forEach((b) => {
        if (selectedDays.has(b.dayOfWeek)) updateRoutineBlock(b.id, { title: trimmed, startHour, endHour });
        else deleteRoutineBlock(b.id);
      });
      selectedDays.forEach((dayOfWeek) => {
        if (group.some((b) => b.dayOfWeek === dayOfWeek)) return;
        addRoutineBlock({ title: trimmed, dayOfWeek, startHour, endHour, color: ROUTINE_COLOR_BRAND });
      });
      if (!selectedDays.has(viewDay)) setViewDay(Array.from(selectedDays)[0]);
      setShowForm(false);
      return;
    }
    // 저장하는 color는 기본값일 뿐이고, 화면에 보이는 색은 colorOf가 순서대로 정한다.
    selectedDays.forEach((dayOfWeek) => {
      addRoutineBlock({ title: trimmed, dayOfWeek, startHour, endHour, color: ROUTINE_COLOR_BRAND });
    });
    setShowForm(false);
  };

  if (showForm) {
    const previewBlocks = others.filter((b) => selectedDays.has(b.dayOfWeek));

    return (
      <div className="flex h-full flex-col">
        <div className="min-h-0 flex-1 space-y-2 overflow-y-auto">
          <input
            autoFocus
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder={t.titlePlaceholder}
            className="w-full rounded-control border border-line bg-canvas px-2.5 py-1.5 text-[13px] text-ink placeholder:text-faint focus:border-accent focus:outline-none"
          />
          <div className="flex justify-between">
            {days.map((d, i) => (
              <button
                key={i}
                onClick={() => toggleDay(i)}
                className={`mx-0.5 h-7 flex-1 rounded-control text-[11px] font-medium transition ${
                  overlapDays.includes(i)
                    ? 'bg-danger/10 text-danger ring-1 ring-inset ring-danger'
                    : selectedDays.has(i)
                      ? 'bg-accent text-on-accent'
                      : 'bg-canvas text-subink hover:bg-line'
                }`}
              >
                {d}
              </button>
            ))}
          </div>

          <p className="text-center text-[10.5px] text-faint">{t.dragHint}</p>

          <TimeRangeDial
            startHour={startHour}
            endHour={endHour}
            onChangeStart={(h) => {
              setStartHour(h);
              setOverlapDays([]);
            }}
            onChangeEnd={(h) => {
              setEndHour(h);
              setOverlapDays([]);
            }}
            previewArcs={previewBlocks.map((b) => ({ id: b.id, startHour: b.startHour, endHour: b.endHour, color: colorOf.get(b.id) ?? b.color }))}
            caption={`${t.startsLabel} · ${t.endsLabel}`}
          />

          {overlapDays.length > 0 && (
            <p className="text-[11.5px] text-danger">
              {t.overlapError} ({overlapDays.map((d) => days[d]).join(', ')})
            </p>
          )}
        </div>
        <div className="flex shrink-0 gap-1.5 border-t border-line pt-2">
          <button
            onClick={() => setShowForm(false)}
            className="flex-1 py-1 text-[12.5px] font-medium text-subink transition hover:text-ink"
          >
            {t.cancel}
          </button>
          <button
            onClick={save}
            className="flex-1 py-1 text-[12.5px] font-semibold text-accent transition hover:text-accent-strong"
          >
            {t.save}
          </button>
        </div>
      </div>
    );
  }

  const blocksForView = routineBlocks.filter((b) => b.dayOfWeek === viewDay).sort((a, b) => a.startHour - b.startHour);

  return (
    <div className="flex h-full flex-col">
      <div className="flex shrink-0 justify-between">
        {days.map((d, i) => (
          <button
            key={i}
            onClick={() => showDay(i)}
            className={`mx-0.5 h-7 flex-1 rounded-control text-[11px] font-medium transition ${
              viewDay === i ? 'bg-accent text-on-accent' : 'bg-canvas text-subink hover:bg-line'
            }`}
          >
            {d}
          </button>
        ))}
      </div>

      <div className="flex shrink-0 justify-center py-1">
        <svg width={SIZE} height={SIZE} className="max-w-full">
          <circle cx={CENTER} cy={CENTER} r={RADIUS} strokeWidth={STROKE} className="fill-none stroke-line" />
          <DialTicks />
          {blocksForView.map((b) => (
            <path
              key={b.id}
              d={describeArc(b.startHour, b.endHour, RADIUS)}
              strokeWidth={STROKE}
              strokeLinecap="butt"
              stroke={colorOf.get(b.id) ?? b.color}
              className="fill-none"
            >
              <title>{`${b.title} · ${hourToTimeString(b.startHour)}-${hourToTimeString(b.endHour)}`}</title>
            </path>
          ))}
        </svg>
      </div>

      {/* 원 위 라벨 위치가 시간마다 제각각이라 읽기 어려워, 목록으로 순서대로 보여준다. */}
      <div className="min-h-0 flex-1 space-y-0.5 overflow-y-auto">
        {blocksForView.length === 0 ? (
          <p className="px-1 py-2 text-center text-[11.5px] text-faint">{t.empty}</p>
        ) : (
          blocksForView.map((b) => (
            <div key={b.id} className="group flex items-center gap-2 rounded-control px-1.5 py-1">
              <span className="h-2 w-2 shrink-0 rounded-full" style={{ backgroundColor: colorOf.get(b.id) ?? b.color }} />
              {/* 글자를 눌렀을 때만 수정 창이 열린다. */}
              <button
                onClick={() => openEdit(b)}
                className="min-w-0 truncate text-left text-[12.5px] text-ink hover:text-accent"
              >
                {b.title}
              </button>
              <span className="flex-1" />
              <button onClick={() => openEdit(b)} className="shrink-0 text-[11px] text-subink hover:text-accent">
                {hourToTimeString(b.startHour)}-{hourToTimeString(b.endHour)}
              </button>
              <button
                onClick={() => openEdit(b)}
                aria-label={dict.common.edit}
                className="shrink-0 text-faint opacity-0 transition hover:text-accent group-hover:opacity-100"
              >
                <Pencil size={12} />
              </button>
              <button
                onClick={() => requestDelete(b)}
                aria-label={dict.common.delete}
                className="shrink-0 text-faint opacity-0 transition hover:text-danger group-hover:opacity-100"
              >
                <X size={12} />
              </button>
            </div>
          ))
        )}
      </div>

      {deleting ? (
        <InlineConfirm
          title={deleting.title}
          message={t.deleteMessage.replace('{days}', deletingDays)}
          secondaryLabel={t.deleteThisDay}
          onSecondary={deleteThisDay}
          confirmLabel={t.deleteAll}
          onConfirm={deleteAllDays}
          onCancel={() => setDeleting(null)}
        />
      ) : (
        <button
          onClick={openForm}
          className="mt-2 flex shrink-0 items-center justify-center gap-1 border-t border-line pt-2 text-[12.5px] font-medium text-accent transition hover:text-accent-strong"
        >
          <Plus size={13} />
          {t.addRoutine}
        </button>
      )}
    </div>
  );
}
