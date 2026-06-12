import React, {useMemo, useState} from 'react'
import generateLessons from './data/lessons'
import LessonCard from './components/LessonCard'
import ChessBoard from './components/ChessBoard'

export default function App(){
  const lessons = useMemo(() => generateLessons(), [])
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState(null)

  const filtered = lessons.filter(l => l.title.toLowerCase().includes(query.toLowerCase()) || l.overview.toLowerCase().includes(query.toLowerCase()))

  return (
    <div className="app">
      <header className="hero">
        <div className="hero-inner">
          <h1>Chess Lessons</h1>
          <p>300 lessons to take you from beginner to masterful thinking.</p>
          <div className="search">
            <input placeholder="Search lessons or topics..." value={query} onChange={e=>setQuery(e.target.value)} />
          </div>
        </div>
      </header>

      <main className="content">
        <aside className="sidebar">
          <h3>Progress</h3>
          <p>{selected ? `Viewing: ${selected.title}` : 'Select a lesson to start learning.'}</p>
        </aside>

        <section className="grid">
          {filtered.map(l => (
            <LessonCard key={l.id} lesson={l} onOpen={setSelected} />
          ))}
        </section>
      </main>

      {selected && (
        <div className="modal" onClick={() => setSelected(null)}>
          <div className="modal-body" onClick={e=>e.stopPropagation()}>
            <div className="modal-left">
              <h2>{selected.title}</h2>
              <p className="level">{selected.level}</p>
              {selected.content.map((ct,idx) => <p key={idx}>{ct}</p>)}
            </div>
            <div className="modal-right">
              <ChessBoard />
            </div>
          </div>
        </div>
      )}

      <footer className="footer">
        <p>Built with style — explore lessons and practice.</p>
      </footer>
    </div>
  )
}
