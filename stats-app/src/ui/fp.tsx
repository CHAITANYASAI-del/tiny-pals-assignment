import { cx } from "@/utils/cx";

/** Decorative background for the dashboard: light drifting behind fluted glass strips. Pure CSS. */
export function Bands({ n = 14, className }: { n?: number; className?: string }) {
  return (
    <div className={cx("bands", className)} aria-hidden>
      <div className="bands-light">
        <i />
        <i />
        <i />
        <i />
        <b className="bands-sweep" />
        <b className="bands-sweep bands-sweep--2" />
      </div>
      <div className="bands-glass">
        {Array.from({ length: n }, (_, i) => (
          <span key={i} />
        ))}
      </div>
    </div>
  );
}
