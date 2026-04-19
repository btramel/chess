export default function GameStatus({ status }) {
  if (!status) return null;

  return (
    <div className="text-red-400 font-medium">
      {status}
    </div>
  );
}