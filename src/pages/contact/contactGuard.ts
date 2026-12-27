/** 사람 눈에는 보이지 않는 입력칸 이름. 값이 들어 있으면 보내지 않는다. */
export const TRAP_FIELD_NAME = "inquiry_ref_2";

const LAST_SENT_KEY = "tw-contact-last-sent";
export const COOL_DOWN_MS = 30 * 1000;

type SimpleStorage = Pick<Storage, "getItem" | "setItem" | "removeItem">;

const getStorage = (): SimpleStorage | null => {
  try {
    return window.localStorage;
  } catch {
    // 저장소를 막아 둔 브라우저에서도 문의는 보낼 수 있어야 한다
    return null;
  }
};

export const isTrapFilled = (form: FormData): boolean =>
  Boolean(form.get(TRAP_FIELD_NAME));

/** 직전 문의를 보낸 지 얼마 지나지 않았는지 */
export const isCoolingDown = (
  now: number = Date.now(),
  storage: SimpleStorage | null = getStorage()
): boolean => {
  const lastSent = Number(storage?.getItem(LAST_SENT_KEY));
  if (!lastSent) return false;
  const elapsed = now - lastSent;
  // 기기 시계가 뒤로 바뀐 경우(음수)에는 막지 않는다
  return elapsed >= 0 && elapsed < COOL_DOWN_MS;
};

export const markSent = (
  now: number = Date.now(),
  storage: SimpleStorage | null = getStorage()
): void => {
  try {
    storage?.setItem(LAST_SENT_KEY, String(now));
  } catch {
    // 저장 공간이 없으면 간격 제한만 건너뛴다
  }
};
