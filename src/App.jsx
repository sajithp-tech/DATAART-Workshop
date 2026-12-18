
import { useState } from 'react'

import Header from './components/Header'
import FeedbackForm from './components/FeedbackForm'
import FeedbackList from './components/FeedbackList'
import CategoryFilter from './components/CategoryFilter'
import SearchBar from './components/SearchBar'

const initialFeedback = [
  { id: 1, category: 'Bug', text: 'The export button doesn’t work on Safari.', date: 'Apr 23, 2025', time: '10:24 AM' },
  { id: 2, category: 'Performance', text: 'The app feels slow when loading large datasets.', date: 'Apr 22, 2025', time: '09:30 AM' },
  { id: 3, category: 'UI', text: 'The new dashboard looks amazing!', date: 'Apr 23, 2025', time: '04:15 PM' },
  { id: 4, category: 'Feature Request', text: 'Can we add dark mode?', date: 'Apr 21, 2025', time: '01:20 PM' }
]

function App() {
  const [items, setItems] = useState(initialFeedback)
  const [filter, setFilter] = useState('All')
  const [search, setSearch] = useState('')

  const filtered = items.filter(item =>
    (filter === 'All' || item.category === filter) &&
    item.text.toLowerCase().includes(search.toLowerCase())
  )

  function addFeedback(feedback, category) {
    const now = new Date()

    const newFeedback = {
      id: Date.now(),
      category,
      text: feedback,
      date: now.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
      }),
      time: now.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit'
      })
    }

    setItems(previous => [newFeedback, ...previous])
  }

  function deleteFeedback(id) {
    setItems(previous => previous.filter(item => item.id !== id))
  }

  function clearFilters() {
    setFilter('All')
    setSearch('')
  }

  return (
    <div className="app">
      <style>{`
        * { box-sizing: border-box; }
        body { margin: 0; font-family: Arial, Helvetica, sans-serif; background: #f3f1ff; color: #171344; }
        button, input, textarea { font: inherit; }
        button { cursor: pointer; }

        .topbar {
          height: 80px; padding: 0 3.2%; display: flex;
          align-items: center; justify-content: space-between;
          background: #f0eeff;
        }
        .brand { display: flex; align-items: center; gap: 27px; }
        .brand-icon { font-size: 38px; color: #6650e9; }
        .brand-divider { height: 38px; width: 2px; background: #bdb7e6; }
        .brand h2 { font-size: 23px; margin: 0; letter-spacing: -.7px; }
        .top-right { display: flex; align-items: center; gap: 35px; }
        .tagline { color: #4c3acb; font-weight: 600; font-style: italic; }
        .avatar {
          width: 47px; height: 47px; border-radius: 50%;
          background: #4d39d4; color: white; display: grid;
          place-items: center; font-weight: bold; font-size: 17px;
          box-shadow: 0 4px 12px #4d39d444;
        }

        .page { padding: 0 2.1% 35px; max-width: 1700px; margin: auto; }

        .hero {
          min-height: 310px; display: grid; grid-template-columns: 34% 66%;
          background: #fff; border: 1px solid #e4e0f7;
          border-radius: 25px; overflow: hidden;
          box-shadow: 0 5px 16px #4437a00b;
        }
        .hero-left {
          position: relative; display: flex; align-items: center;
          padding: 35px 30px; overflow: hidden;
          border-right: 2px solid #e0dcf3;
          background: linear-gradient(120deg, #f7f5ff, #fff);
        }
        .hero-left:before {
          content: ''; position: absolute; width: 240px; height: 280px;
          left: -100px; bottom: -130px; background: #ded9ff;
          border-radius: 48% 52% 30% 70%;
        }
        .hero-left:after {
          content: ''; position: absolute; width: 140px; height: 180px;
          left: -45px; top: 20px; background: #e6e2ff;
          border-radius: 60% 40% 55% 45%;
        }
        .hero-copy { position: relative; z-index: 1; margin-left: 35%; }
        .hero-copy h1 { font-size: clamp(23px, 2.2vw, 35px); line-height: 1.12; margin: 0 0 18px; letter-spacing: -1px; }
        .hero-copy p { line-height: 1.55; font-size: 16px; margin: 0; }
        .megaphone {
          position: absolute; z-index: 2; left: 8%; bottom: 12px;
          font-size: clamp(65px, 8vw, 115px); transform: rotate(-15deg);
          filter: drop-shadow(0 8px 5px #3521a044);
        }

        .form-area { padding: 25px 30px 18px 40px; }
        .section-label { font-size: 16px; font-weight: 700; margin-bottom: 10px; display: block; }
        .category-buttons { display: flex; flex-wrap: wrap; gap: 14px; margin-bottom: 22px; }
        .pill {
          padding: 11px 20px; border: 1px solid #dcd8ef;
          border-radius: 30px; background: white; color: #171344;
          display: flex; align-items: center; gap: 12px;
          font-size: 15px; box-shadow: 0 2px 4px #21164b08;
        }
        .pill span { font-size: 21px; font-weight: bold; }
        .pill.active { background: #5943df; color: white; border-color: #5943df; box-shadow: 0 4px 10px #5943df35; }
        .feedback-label { margin-bottom: 8px; }
        .required { color: #e33d5b; }
        .feedback-input {
          width: 100%; height: 83px; resize: vertical;
          padding: 15px 17px; border: 1px solid #d8d3eb;
          border-radius: 12px; background: #faf9ff; outline: none;
          font-size: 16px; color: #171344;
        }
        .feedback-input:focus { border-color: #6550e8; }
        .form-bottom { display: flex; justify-content: space-between; align-items: center; margin-top: 13px; }
        .char-count { color: #716b93; font-size: 14px; }
        .submit-btn {
          background: #5943df; color: white; border: none;
          border-radius: 30px; padding: 13px 30px;
          font-weight: 600; box-shadow: 0 4px 10px #5943df30;
        }
        .submit-btn:hover { background: #4530c4; }

        .toolbar {
          display: flex; align-items: center; gap: 13px;
          margin: 26px 0 20px; flex-wrap: wrap;
        }
        .search-box {
          height: 53px; width: min(430px, 100%); border: 1px solid #ddd8f0;
          border-radius: 30px; background: white; display: flex;
          align-items: center; padding: 0 17px; gap: 12px;
        }
        .search-icon { font-size: 26px; }
        .search-box input { width: 100%; border: none; outline: none; font-size: 16px; color: #171344; background: transparent; }
        .toolbar-divider { width: 2px; height: 42px; background: #c9c3e8; margin: 0 15px 0 10px; }
        .filter-pill { padding: 11px 20px; border-radius: 30px; border: 1px solid #ded9ef; background: white; color: #171344; display: flex; gap: 10px; align-items: center; font-size: 15px; }
        .filter-pill.active { background: #5943df; color: white; border-color: #5943df; }
        .total { margin-left: auto; font-size: 18px; color: #4435a7; font-weight: 600; }

        .feedback-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 13px; }
        .feedback-card {
          min-height: 115px; padding: 15px 20px;
          background: white; border: 1px solid #e5e1f4;
          border-radius: 16px; box-shadow: 0 4px 12px #3b2e8b0b;
        }
        .card-top { display: flex; justify-content: space-between; align-items: center; gap: 10px; }
        .tag { display: inline-flex; align-items: center; gap: 8px; padding: 7px 13px; border-radius: 25px; font-size: 14px; font-weight: 700; }
        .tag.UI { color: #5540d7; background: #eeebff; }
        .tag.Performance { color: #1475df; background: #e4f0ff; }
        .tag.Bug { color: #d62e46; background: #ffe6eb; }
        .tag.Feature-Request { color: #dc8500; background: #fff0d6; }
        .delete-btn { background: #ffe8ee; color: #d52f4c; border: none; border-radius: 22px; padding: 9px 15px; font-size: 13px; }
        .delete-btn:hover { background: #ffd5df; }
        .card-text { margin: 7px 0 9px; font-size: 17px; line-height: 1.4; }
        .card-date { color: #777194; font-size: 13px; }

        .empty-state {
          margin-top: 27px; min-height: 195px; border-radius: 23px;
          border: 1px solid #e4e0f7; background: white;
          display: flex; align-items: center; justify-content: center;
          gap: 40px; text-align: left; overflow: hidden; position: relative;
        }
        .empty-state:before, .empty-state:after {
          content: ''; position: absolute; width: 180px; height: 100px;
          background: #eeebff; border-radius: 50%;
        }
        .empty-state:before { left: -70px; bottom: -55px; }
        .empty-state:after { right: -65px; top: -55px; }
        .empty-art { font-size: 75px; position: relative; z-index: 1; }
        .empty-copy { position: relative; z-index: 1; }
        .empty-copy h2 { font-size: 24px; margin: 0 0 10px; }
        .empty-copy p { margin: 0 0 18px; }
        .clear-btn { padding: 11px 22px; border-radius: 25px; border: 1px solid #5943df; color: #5943df; background: white; font-weight: 600; }
        .clear-btn:hover { background: #f1efff; }

        @media(max-width: 900px) {
          .hero { grid-template-columns: 1fr; }
          .hero-left { min-height: 190px; border-right: none; border-bottom: 1px solid #e0dcf3; }
          .hero-copy { margin-left: 30%; }
          .megaphone { font-size: 75px; }
          .form-area { padding: 25px; }
          .toolbar-divider { display: none; }
          .total { width: 100%; margin-left: 0; }
        }
        @media(max-width: 650px) {
          .topbar { padding: 0 15px; height: 68px; }
          .brand { gap: 10px; }
          .brand h2 { font-size: 16px; }
          .brand-divider, .tagline { display: none; }
          .avatar { width: 38px; height: 38px; }
          .page { padding: 0 12px 25px; }
          .hero-left { padding: 25px 15px; }
          .hero-copy h1 { font-size: 23px; }
          .hero-copy p { font-size: 13px; }
          .form-area { padding: 20px 15px; }
          .category-buttons { gap: 8px; }
          .pill, .filter-pill { padding: 9px 12px; font-size: 13px; }
          .toolbar { gap: 8px; }
          .search-box { width: 100%; }
          .feedback-grid { grid-template-columns: 1fr; }
          .empty-state { padding: 25px 15px; gap: 15px; }
          .empty-art { font-size: 48px; }
          .empty-copy h2 { font-size: 19px; }
          .empty-copy p { font-size: 13px; }
        }
      `}</style>

      <Header />

      <main className="page">
        <section className="hero">
          <div className="hero-left">
            <div className="megaphone">📣</div>
            <div className="hero-copy">
              <h1>Your Feedback<br />Helps Us Improve!</h1>
              <p>Share your thoughts about the workshop — we’d love to hear from you.</p>
            </div>
          </div>

          <FeedbackForm onSubmit={addFeedback} />
        </section>

        <section className="toolbar">
          <SearchBar
            search={search}
            onSearchChange={setSearch}
          />

          <span className="toolbar-divider"></span>

          <CategoryFilter
            selectedCategory={filter}
            onCategoryChange={setFilter}
          />

          <span className="total">Total: {items.length}</span>
        </section>

        {filtered.length > 0 ? (
          <FeedbackList
            feedback={filtered}
            onDelete={deleteFeedback}
          />
        ) : (
          <section className="empty-state">
            <div className="empty-art">📝 🔍</div>
            <div className="empty-copy">
              <h2>No feedback found</h2>
              <p>Try adjusting your search or filter, or be the first to share your thoughts!</p>
              <button className="clear-btn" onClick={clearFilters}>
                ⟳ &nbsp; Clear Filters
              </button>
            </div>
          </section>
        )}
      </main>
    </div>
  )
}

export default App
