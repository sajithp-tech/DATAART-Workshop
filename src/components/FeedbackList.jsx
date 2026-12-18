import FeedbackCard from './FeedbackCard'

function FeedbackList({ feedback, onDelete }) {
  if (feedback.length === 0) {
    return (
      <div className="empty-state">
        <h3>No feedback found</h3>
        <p>Try another search or submit your first feedback.</p>
      </div>
    )
  }

  return (
    <div className="feedback-grid">
      {feedback.map(item => (
        <FeedbackCard
          key={item.id}
          item={item}
          onDelete={onDelete}
        />
      ))}
    </div>
  )
}

export default FeedbackList