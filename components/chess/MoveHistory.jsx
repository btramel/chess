export default function MoveHistory({ history }) {
  return (
    <div className="text-sm grid grid-cols-2 gap-2 w-max mx-auto text-left justify-start items-start font-mono text-neutral-300 space-y-1 max-h-64 overflow-auto">
      {history.map((m, i) => (
        <div key={i}>
          {i % 2 === 0 ? `${Math.floor(i / 2) + 1}. ` : " | " }
          {m}
        </div>
      ))}
    </div>
  );
}