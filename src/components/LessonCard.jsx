import React from 'react'

export default function LessonCard({lesson, onOpen}){
  return (
    <div className="card" onClick={() => onOpen(lesson)}>
      <div className="card-header">
        <h3>{lesson.title}</h3>
        <span className="level">{lesson.level}</span>
      </div>
      <p className="overview">{lesson.overview}</p>
    </div>
  )
}
