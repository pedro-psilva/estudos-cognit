export function BookItem({ book, onToggleRead, onRemove }) {
  return (
    <li className="book-item">
      <div>
        <strong>{book.title}</strong>
        <p>{book.author}</p>
        <small>{book.category}</small>
      </div>

      <div className="book-actions">
        <button
          type="button"
          className="button-secondary"
          onClick={() => onToggleRead(book.id)}
        >
          {book.read ? "Marcar como não lido" : "Marcar como lido"}
        </button>
        <button type="button" className="button-danger" onClick={() => onRemove(book.id)}>
          Remover
        </button>
      </div>
    </li>
  );
}

