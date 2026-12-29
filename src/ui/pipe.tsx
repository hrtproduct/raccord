/** Le tuyau qui se remplit : la barre de progression de l'application. */
export function Pipe({ value, max, label }: { value: number; max: number; label: string }) {
  return (
    <div class="pipe-bar" role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={max} aria-valuenow={value} aria-valuetext={label}>
      <i style={{ width: `${max ? (100 * value) / max : 0}%` }} />
    </div>
  );
}
