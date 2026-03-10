export function Card({ title, children }) {
  return (
    <section className="card">
      <h2>{title}</h2>
      {/*
        Composição:
        'children' permite montar blocos reutilizáveis com conteúdo variável.
      */}
      <div className="card-content">{children}</div>
    </section>
  );
}
