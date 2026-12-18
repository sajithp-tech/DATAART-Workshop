
function SearchBar({ search, onSearchChange }) {
  return (
    <div className="search-box">
      <span className="search-icon">⌕</span>

      <input
        placeholder="Search feedback..."
        value={search}
        onChange={e => onSearchChange(e.target.value)}
      />
    </div>
  )
}

export default SearchBar
