export function Filters({
  searchTerm,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  categories,
  onlyUnread,
  onOnlyUnreadChange,
  onReset,
}) {
  const hasActiveFilters =
    searchTerm.length > 0 || selectedCategory !== "Todos" || onlyUnread;

  return (
    <div className="stack">
      <label>
        Buscar por título/autor
        <input
          value={searchTerm}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Digite para filtrar"
        />
      </label>

      <label>
        Categoria
        <select
          value={selectedCategory}
          onChange={(event) => onCategoryChange(event.target.value)}
        >
          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </label>

      <label className="checkbox-row">
        <input
          type="checkbox"
          checked={onlyUnread}
          onChange={(event) => onOnlyUnreadChange(event.target.checked)}
        />
        Mostrar apenas não lidos
      </label>

      {/* Rendering condicional de botão de limpeza dos filtros. */}
      {hasActiveFilters && (
        <button type="button" className="button-secondary" onClick={onReset}>
          Limpar filtros
        </button>
      )}
    </div>
  );
}

