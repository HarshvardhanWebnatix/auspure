import React, { useEffect, useRef, useState, Suspense } from 'react';

interface DeferredViewportSectionProps {
  children: React.ReactNode;
  minHeight?: number;
  rootMargin?: string;
}

export const DeferredViewportSection: React.FC<DeferredViewportSectionProps> = ({
  children,
  minHeight = 420,
  rootMargin = '360px 0px',
}) => {
  const hostRef = useRef<HTMLDivElement>(null);
  const [shouldMount, setShouldMount] = useState(false);

  useEffect(() => {
    if (shouldMount) return;
    const node = hostRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setShouldMount(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldMount(true);
          observer.disconnect();
        }
      },
      { rootMargin }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [shouldMount, rootMargin]);

  return (
    <div ref={hostRef} style={!shouldMount ? { minHeight } : undefined}>
      {shouldMount ? (
        <Suspense
          fallback={
            <div
              style={{ minHeight }}
              className="w-full bg-[#FAF7F0] flex items-center justify-center border-y border-[#C9A46B]/20"
            >
              <div className="flex items-center gap-3 text-xs font-mono uppercase tracking-widest text-[#006B38]/75">
                <span className="w-2.5 h-2.5 rounded-full bg-[#C9A46B] animate-pulse" />
                Loading section...
              </div>
            </div>
          }
        >
          {children}
        </Suspense>
      ) : null}
    </div>
  );
};
