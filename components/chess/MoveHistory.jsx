export default function MoveHistory({ history }) {
  return (
    <div className="text-sm font-mono text-neutral-300 space-y-1 max-h-64 overflow-auto">
      {history.map((m, i) => (
        <div key={i}>
          {i % 2 === 0 ? `${Math.floor(i / 2) + 1}. ` : ""}
          {m}
        </div>
      ))}
    </div>
  );
}