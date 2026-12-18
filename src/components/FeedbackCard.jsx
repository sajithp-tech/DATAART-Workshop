const categoryIcons = {
  UI: '▣',
  Performance: 'ϟ',
  'Feature Request': '★',
  Bug: '♟'
}

function FeedbackCard({ item, onDelete }) {
  return (
    <article className="feedback-card">
      <div className="card-top">
        <span className={`tag ${item.category.replace(' ', '-')}`}>
          {categoryIcons[item.category]} {item.category}
        </span>

        <button
          className="delete-btn"
          onClick={() => onDelete(item.id)}
        >
          ▤ &nbsp; Delete
        </button>
      </div>

      <p className="card-text">{item.text}</p>

      <div className="card-date">
        ▦ &nbsp; {item.date} · {item.time}
      </div>
    </article>
  )
}

export default FeedbackCard