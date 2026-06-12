import React, {useState} from 'react'

const initial = [
  ['r','n','b','q','k','b','n','r'],
  ['p','p','p','p','p','p','p','p'],
  ['','','','','','','',''],
  ['','','','','','','',''],
  ['','','','','','','',''],
  ['','','','','','','',''],
  ['P','P','P','P','P','P','P','P'],
  ['R','N','B','Q','K','B','N','R']
]

const symbols = {
  k: '♚', q: '♛', r: '♜', b: '♝', n: '♞', p: '♟',
  K: '♔', Q: '♕', R: '♖', B: '♗', N: '♘', P: '♙'
}

export default function ChessBoard({fen, interactive=true}){
  const [board, setBoard] = useState(initial)
  const [selected, setSelected] = useState(null)

  function onSquare(r,c){
    if(selected){
      const [sr,sc] = selected
      const copy = board.map(row => row.slice())
      copy[r][c] = copy[sr][sc]
      copy[sr][sc] = ''
      setBoard(copy)
      setSelected(null)
    } else if(board[r][c]){
      setSelected([r,c])
    }
  }

  return (
    <div className="board">
      {board.map((row, r) => (
        <div key={r} className="board-row">
          {row.map((cell, c) => {
            const dark = (r + c) % 2 === 1
            const isSel = selected && selected[0]===r && selected[1]===c
            return (
              <div key={c} className={`square ${dark? 'dark':''} ${isSel? 'sel':''}`} onClick={() => interactive && onSquare(r,c)}>
                <div className="piece">{symbols[cell] || ''}</div>
                <div className="coord">{String.fromCharCode(97+c)}{8-r}</div>
              </div>
            )
          })}
        </div>
      ))}
    </div>
  )
}
