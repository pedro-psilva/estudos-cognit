import { BookItem } from "./BookItem";

export function BookList({ books, onToggleRead, onRemove }) {
  // Rendering condicional: feedback quando a lista filtrada está vazia.
  if (books.length === 0) {
    return (
      <p className="empty-message">
        Nenhum livro encontrado com os filtros atuais.
      </p>
    );
  }

  return (
    <ul className="book-list">
      {books.map((book) => (
        <BookItem
          key={book.id}
          book={book}
          onToggleRead={onToggleRead}
          onRemove={onRemove}
        />
      ))}
    </ul>
  );
}

