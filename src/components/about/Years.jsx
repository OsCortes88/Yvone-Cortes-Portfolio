/** "2024" or "2016–2020", as <time> elements so the years are machine-readable. */
export default function Years({ start, end }) {
  if (!end) return <time dateTime={String(start)}>{start}</time>;
  return (
    <>
      <time dateTime={String(start)}>{start}</time>–
      <time dateTime={String(end)}>{end}</time>
    </>
  );
}
