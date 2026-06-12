const TOPICS = [
  'Pawn Play', 'Tactics', 'Openings', 'Endgames', 'Strategy', 'King Safety', 'Space & Structure', 'Middlegame Plans', 'Piece Activity', 'Positional Play', 'Calculation', 'Visualization', 'Attacking', 'Defending', 'Pawn Endgames'
]

export function generateLessons(count = 1000) {
  const lessons = []
  for (let i = 1; i <= count; i++) {
    const topic = TOPICS[i % TOPICS.length]
    lessons.push({
      id: i,
      title: `Lesson ${i}: ${topic} ${i}`,
      level: ['Beginner','Intermediate','Advanced'][i % 3],
      overview: `Short overview for Lesson ${i} about ${topic}.`,
      content: generateContent(i, topic)
    })
  }
  return lessons
}

function generateContent(i, topic){
  return [
    `Objective: Learn the core ideas behind ${topic.toLowerCase()} in practical play.`,
    `Explanation: This lesson ${i} covers typical motifs, plans, and common mistakes.`,
    `Practice: Solve 3 mini puzzles based on the ideas described here.`,
    `Drill: Play 10 training positions focusing on the main themes.`
  ]
}

export default generateLessons
