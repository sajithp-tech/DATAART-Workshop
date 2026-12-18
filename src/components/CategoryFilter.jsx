
const categories = [
  { name: 'All', icon: '' },
  { name: 'UI', icon: '▣' },
  { name: 'Performance', icon: 'ϟ' },
  { name: 'Feature Request', icon: '☆' },
  { name: 'Bug', icon: '♟' }
]

function CategoryFilter({ selectedCategory, onCategoryChange }) {
  return (
    <>
      {categories.map(item => (
        <button
          key={item.name}
          className={`filter-pill ${selectedCategory === item.name ? 'active' : ''}`}
          onClick={() => onCategoryChange(item.name)}
        >
          {item.icon && <span>{item.icon}</span>}
          {item.name}
        </button>
      ))}
    </>
  )
}

export default CategoryFilter
