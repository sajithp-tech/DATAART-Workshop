import { useState } from 'react'

const categories = [
  { name: 'UI', icon: '▣' },
  { name: 'Performance', icon: 'ϟ' },
  { name: 'Feature Request', icon: '☆' },
  { name: 'Bug', icon: '♟' }
]

function FeedbackForm({ onSubmit }) {
  const [feedback, setFeedback] = useState('')
  const [category, setCategory] = useState('UI')

  function handleSubmit(e) {
    e.preventDefault()

    if (!feedback.trim()) return

    onSubmit(feedback.trim(), category)
    setFeedback('')
  }

  return (
    <div className="form-area">
      <form onSubmit={handleSubmit}>
        <span className="section-label">Category</span>

        <div className="category-buttons">
          {categories.map(item => (
            <button
              type="button"
              key={item.name}
              className={`pill ${category === item.name ? 'active' : ''}`}
              onClick={() => setCategory(item.name)}
            >
              <span>{item.icon}</span>
              {item.name}
            </button>
          ))}
        </div>

        <label className="section-label feedback-label">
          Your Feedback <span className="required">*</span>
        </label>

        <textarea
          className="feedback-input"
          placeholder="Tell us what you think..."
          value={feedback}
          maxLength={500}
          onChange={e => setFeedback(e.target.value)}
          required
        />

        <div className="form-bottom">
          <button className="submit-btn" type="submit">
            ➤ &nbsp; Submit Feedback
          </button>

          <span className="char-count">
            {feedback.length} / 500
          </span>
        </div>
      </form>
    </div>
  )
}

export default FeedbackForm
