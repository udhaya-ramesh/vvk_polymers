import { useScroll } from '@/hooks/useScroll';

export function ProgressBar() {
  const { progress } = useScroll(10);

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 z-[60] h-[3px] bg-transparent pointer-events-none"
    >
      <div
        className="h-full bg-gradient-to-r from-sky-400 via-[var(--color-primary)] to-amber-400 transition-[width] duration-100 ease-out"
        style={{ width: `${progress * 100}%` }}
      />
    </div>
  );
}
