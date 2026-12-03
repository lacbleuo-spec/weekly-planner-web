import { ChevronDown, ChevronUp, Pencil, Plus, X } from 'lucide-react';
import { Fragment, useState, type KeyboardEvent } from 'react';

import { useDict } from '../../i18n';
import { usePlanningStore } from '../../store/usePlanningStore';
import type { TopGoal } from '../../types/planning';

export function TopGoalWidget() {
  const dict = useDict();
  const t = dict.widgets.topGoal;
  const topGoals = usePlanningStore((s) => s.topGoals);
  const addTopGoal = usePlanningStore((s) => s.addTopGoal);
  const updateTopGoal = usePlanningStore((s) => s.updateTopGoal);
  const moveTopGoal = usePlanningStore((s) => s.moveTopGoal);
  const deleteTopGoal = usePlanningStore((s) => s.deleteTopGoal);

  const [showForm, setShowForm] = useState(false);
  // 고치는 중인 항목의 id. 새로 추가하는 중이면 null.
  const [editingId, setEditingId] = useState<string | null>(null);
  const [belief, setBelief] = useState('');
  const [thought, setThought] = useState('');
  const [wish, setWish] = useState('');
  const [title, setTitle] = useState('');

  const openForm = (goal?: TopGoal) => {
    setEditingId(goal?.id ?? null);
    setBelief(goal?.belief ?? '');
    setThought(goal?.thought ?? '');
    setWish(goal?.wish ?? '');
    setTitle(goal?.title ?? '');
    setShowForm(true);
  };

  // 필수로 정해진 칸은 없지만, 네 칸 중 하나는 적어야 저장된다.
  const save = () => {
    const fields = { title: title.trim(), belief: belief.trim(), thought: thought.trim(), wish: wish.trim() };
    if (Object.values(fields).every((value) => !value)) return;
    if (editingId) updateTopGoal(editingId, fields);
    else addTopGoal(fields);
    setShowForm(false);
  };

  if (showForm) {
    const inputs = [
      { label: t.beliefLabel, placeholder: t.beliefPlaceholder, value: belief, onChange: setBelief },
      { label: t.thoughtLabel, placeholder: t.thoughtPlaceholder, value: thought, onChange: setThought },
      { label: t.wishLabel, placeholder: t.wishPlaceholder, value: wish, onChange: setWish },
      { label: t.goalLabel, placeholder: t.goalPlaceholder, value: title, onChange: setTitle },
    ];
    const onKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
      if (e.key === 'Escape') setShowForm(false);
    };

    return (
      <div className="flex h-full flex-col">
        <div className="min-h-0 flex-1 space-y-3 overflow-y-auto">
          {inputs.map((input, i) => (
            <label key={input.label} className="block">
              <span
                className={`mb-1 block text-[11px] ${i === inputs.length - 1 ? 'font-semibold text-accent' : 'text-subink'}`}
              >
                {input.label}
              </span>
              <textarea
                autoFocus={i === 0}
                rows={2}
                value={input.value}
                onChange={(e) => input.onChange(e.target.value)}
                onKeyDown={onKeyDown}
                placeholder={input.placeholder}
                className="block w-full resize-none rounded-control border border-line bg-canvas px-2.5 py-1.5 text-[13px] text-ink placeholder:text-faint focus:border-accent focus:outline-none"
              />
            </label>
          ))}
        </div>
        <div className="mt-2 flex gap-2">
          <button
            onClick={() => setShowForm(false)}
            className="flex-1 rounded-control bg-canvas py-1.5 text-[12.5px] font-medium text-subink transition hover:bg-line"
          >
            {dict.common.cancel}
          </button>
          <button
            onClick={save}
            className="flex-1 rounded-control bg-accent py-1.5 text-[12.5px] font-semibold text-on-accent transition hover:bg-accent-strong"
          >
            {t.save}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col">
      <div className="min-h-0 flex-1 overflow-y-auto">
        {topGoals.length === 0 && <p className="text-[13px] text-faint">{t.empty}</p>}
        {topGoals.map((g, index) => (
          <div key={g.id} className="group relative border-b border-line py-2.5 first:pt-0.5 last:border-b-0">
            <div className="grid grid-cols-[6rem_1fr] items-baseline gap-x-2 gap-y-1">
              {[
                { label: t.beliefLabel, text: g.belief, goal: false },
                { label: t.thoughtLabel, text: g.thought, goal: false },
                { label: t.wishLabel, text: g.wish, goal: false },
                { label: t.goalLabel, text: g.title, goal: true },
              ].map((row) => (
                <Fragment key={row.label}>
                  <span className={`text-[11px] ${row.goal ? 'font-semibold text-accent' : 'text-faint'}`}>
                    {row.label}
                  </span>
                  {/* 적지 않은 칸은 항목 이름만 두고 비워 둔다. */}
                  <span
                    className={`whitespace-pre-line break-words ${
                      row.goal ? 'text-[14px] font-semibold text-ink' : 'text-[12px] text-subink'
                    }`}
                  >
                    {row.text}
                  </span>
                </Fragment>
              ))}
            </div>
            {/* 마우스가 있으면 올렸을 때 오른쪽 위에, 터치 화면에서는 항목 아래에 늘 보인다. */}
            <div className="absolute right-0 top-1 flex items-center gap-2 rounded-full bg-surface pl-2 opacity-0 transition focus-within:opacity-100 group-hover:opacity-100 [@media(hover:none)]:static [@media(hover:none)]:mt-1.5 [@media(hover:none)]:justify-end [@media(hover:none)]:gap-4 [@media(hover:none)]:opacity-100">
              <button
                onClick={() => moveTopGoal(g.id, 'up')}
                disabled={index === 0}
                aria-label={dict.common.moveUp}
                className="text-faint hover:text-accent disabled:pointer-events-none disabled:opacity-30"
              >
                <ChevronUp size={14} />
              </button>
              <button
                onClick={() => moveTopGoal(g.id, 'down')}
                disabled={index === topGoals.length - 1}
                aria-label={dict.common.moveDown}
                className="text-faint hover:text-accent disabled:pointer-events-none disabled:opacity-30"
              >
                <ChevronDown size={14} />
              </button>
              <button
                onClick={() => openForm(g)}
                aria-label={dict.common.edit}
                className="text-faint hover:text-accent"
              >
                <Pencil size={14} />
              </button>
              <button
                onClick={() => deleteTopGoal(g.id)}
                aria-label={dict.common.delete}
                className="text-faint hover:text-danger"
              >
                <X size={14} />
              </button>
            </div>
          </div>
        ))}
      </div>
      <button
        onClick={() => openForm()}
        className="mt-2 flex shrink-0 items-center justify-center gap-1 border-t border-line pt-2 text-[12.5px] font-medium text-accent transition hover:text-accent-strong"
      >
        <Plus size={14} />
        {t.addGoal}
      </button>
    </div>
  );
}
