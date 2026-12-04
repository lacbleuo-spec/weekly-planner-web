import { useDict } from '../../i18n';

interface InlineConfirmProps {
  title: string;
  message: string;
  confirmLabel: string;
  // 선택지가 둘일 때(예: 이 요일만 / 전체) 확인 버튼 앞에 놓는 버튼.
  secondaryLabel?: string;
  onSecondary?: () => void;
  onConfirm: () => void;
  onCancel: () => void;
}

// 위젯 아래쪽에서 바로 묻는 확인 칸. 버튼은 "+ 추가"처럼 배경 없이 글자만 둔다.
export function InlineConfirm({
  title,
  message,
  confirmLabel,
  secondaryLabel,
  onSecondary,
  onConfirm,
  onCancel,
}: InlineConfirmProps) {
  const dict = useDict();
  return (
    <div role="alertdialog" aria-label={title} className="mt-2 shrink-0 border-t border-line pt-2.5 text-center">
      <p className="break-words text-[13px] font-semibold text-ink">{title}</p>
      <p className="mb-2.5 mt-1 whitespace-pre-line text-[12.5px] leading-5 text-subink">{message}</p>
      <div className="flex gap-1.5">
        <button
          onClick={onCancel}
          className="flex-1 py-1 text-[12.5px] font-medium text-subink transition hover:text-ink"
        >
          {dict.common.cancel}
        </button>
        {secondaryLabel && (
          <button
            onClick={onSecondary}
            className="flex-1 py-1 text-[12.5px] font-medium text-accent transition hover:text-accent-strong"
          >
            {secondaryLabel}
          </button>
        )}
        <button
          onClick={onConfirm}
          className="flex-1 py-1 text-[12.5px] font-semibold text-accent transition hover:text-accent-strong"
        >
          {confirmLabel}
        </button>
      </div>
    </div>
  );
}
