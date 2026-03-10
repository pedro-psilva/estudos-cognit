import { useEffect, useRef, useState } from "react";

export function BookForm({ onAddBook }) {
  // 'state' local do formulário (independente do estado global da lista).
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [category, setCategory] = useState("");

  // 'useRef': referência direta ao input para foco imperativo.
  const titleInputRef = useRef(null);

  // Foca no campo de título ao montar o componente.
  useEffect(() => {
    titleInputRef.current?.focus();
  }, []);

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!title.trim() || !author.trim() || !category.trim()) {
      return;
    }

    // 'props': dados/funções recebidas do componente pai.
    onAddBook({
      title: title.trim(),
      author: author.trim(),
      category: category.trim(),
    });

    setTitle("");
    setAuthor("");
    setCategory("");

    // Reaplica foco para acelerar o cadastro de novos itens.
    titleInputRef.current?.focus();
  };

  return (
    <form className="stack" onSubmit={handleSubmit}>
      <label>
        Título
        <input
          ref={titleInputRef}
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="Ex.: JavaScript: The Good Parts"
        />
      </label>

      <label>
        Autor
        <input
          value={author}
          onChange={(event) => setAuthor(event.target.value)}
          placeholder="Ex.: Douglas Crockford"
        />
      </label>

      <label>
        Categoria
        <input
          value={category}
          onChange={(event) => setCategory(event.target.value)}
          placeholder="Ex.: Programação"
        />
      </label>

      <button type="submit">Adicionar</button>
    </form>
  );
}
