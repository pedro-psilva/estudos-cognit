import { useCallback, useEffect, useMemo, useState } from "react";
import { BookForm } from "./components/BookForm";
import { BookList } from "./components/BookList";
import { Card } from "./components/Card";
import { Filters } from "./components/Filters";
import { Header } from "./components/Header";
import { StatsPanel } from "./components/StatsPanel";
import { initialBooks } from "./data/initialBooks";

const STORAGE_KEY = "react-vite-books";

export function App() {
  // 'state' local da aplicação: muda com interação e gera re-render.
  const [books, setBooks] = useState(initialBooks);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Todos");
  const [onlyUnread, setOnlyUnread] = useState(false);

  // 'useEffect': sincroniza estado inicial com localStorage ao montar.
  useEffect(() => {
    const storedBooks = localStorage.getItem(STORAGE_KEY);

    if (!storedBooks) return;

    try {
      setBooks(JSON.parse(storedBooks));
    } catch (error) {
      console.error("Falha ao carregar livros salvos:", error);
    }
  }, []);

  // 'useEffect': persiste livros e atualiza título da página quando a lista muda.
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(books));
    document.title = `Biblioteca (${books.length})`;

    return () => {
      document.title = "Biblioteca React";
    };
  }, [books]);

  // 'useMemo': calcula categorias apenas quando 'books' mudar.
  const categories = useMemo(() => {
    const uniqueCategories = new Set(books.map((book) => book.category));
    return ["Todos", ...uniqueCategories];
  }, [books]);

  // 'useMemo': evita recalcular filtros em renders sem mudanças relevantes.
  const filteredBooks = useMemo(() => {
    return books.filter((book) => {
      const normalizedSearch = searchTerm.trim().toLowerCase();
      const matchesSearch =
        normalizedSearch.length === 0 ||
        book.title.toLowerCase().includes(normalizedSearch) ||
        book.author.toLowerCase().includes(normalizedSearch);
      const matchesCategory =
        selectedCategory === "Todos" || book.category === selectedCategory;
      const matchesUnread = !onlyUnread || !book.read;

      return matchesSearch && matchesCategory && matchesUnread;
    });
  }, [books, onlyUnread, searchTerm, selectedCategory]);

  // 'useMemo': estatísticas derivadas da lista (dados calculados).
  const stats = useMemo(() => {
    const readCount = books.filter((book) => book.read).length;

    return {
      total: books.length,
      read: readCount,
      unread: books.length - readCount,
      visible: filteredBooks.length,
    };
  }, [books, filteredBooks.length]);

  // 'useCallback': handlers estáveis para serem passados por props.
  const handleAddBook = useCallback((newBook) => {
    setBooks((currentBooks) => [
      ...currentBooks,
      { ...newBook, id: Date.now(), read: false },
    ]);
  }, []);

  const handleToggleRead = useCallback((bookId) => {
    setBooks((currentBooks) =>
      currentBooks.map((book) =>
        book.id === bookId ? { ...book, read: !book.read } : book
      )
    );
  }, []);

  const handleRemoveBook = useCallback((bookId) => {
    setBooks((currentBooks) => currentBooks.filter((book) => book.id !== bookId));
  }, []);

  const handleResetFilters = useCallback(() => {
    setSearchTerm("");
    setSelectedCategory("Todos");
    setOnlyUnread(false);
  }, []);

  return (
    <div className="app-shell">
      <Header />

      <main className="layout">
        <Card title="Cadastro de livros">
          {/*
            Lifting state:
            - O estado principal da lista está no App.
            - O filho ('BookForm') envia dados por callback ('onAddBook').
          */}
          <BookForm onAddBook={handleAddBook} />
        </Card>

        <Card title="Filtros e estatísticas">
          <Filters
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
            categories={categories}
            onlyUnread={onlyUnread}
            onOnlyUnreadChange={setOnlyUnread}
            onReset={handleResetFilters}
          />
          <StatsPanel stats={stats} />
        </Card>

        <Card title="Listagem">
          <BookList
            books={filteredBooks}
            onToggleRead={handleToggleRead}
            onRemove={handleRemoveBook}
          />
        </Card>
      </main>
    </div>
  );
}
