export function StatsPanel({ stats }) {
  return (
    <div className="stats">
      <p>Total: {stats.total}</p>
      <p>Lidos: {stats.read}</p>
      <p>Não lidos: {stats.unread}</p>
      <p>Visíveis no filtro: {stats.visible}</p>
    </div>
  );
}

