interface DebounceContext {
  readonly $firestore: typeof import('firebase/firestore');
  readonly $i18n: typeof import('vue-i18n');
  readonly $router: typeof import('vue-router');
}

export default function debounce<T extends unknown[]>(
  this: DebounceContext,
  func: (...args: T) => void,
  timeout = 300
): (...args: T) => void {
  let timer: string | number | NodeJS.Timeout | undefined;

  return (...args: T) => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      func.apply(this, args);
    }, timeout);
  };
}
