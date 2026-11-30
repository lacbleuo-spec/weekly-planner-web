import type { KeyboardEvent } from 'react';

// 한글처럼 글자를 조합하는 입력(밑줄이 그어진 상태)에서 엔터를 누르면, 브라우저가 조합을 끝내는 엔터와
// 진짜 엔터를 두 번 보낸다. 조합 중에 온 엔터를 무시해야 항목이 두 번 추가되지 않는다.
// (Safari는 조합을 끝내는 엔터에 isComposing을 붙이지 않고 keyCode 229만 주므로 둘 다 본다.)
export function isEnterKey(e: KeyboardEvent): boolean {
  return e.key === 'Enter' && !e.nativeEvent.isComposing && e.keyCode !== 229;
}
