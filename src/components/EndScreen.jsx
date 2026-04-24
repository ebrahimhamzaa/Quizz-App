import React, { useEffect } from 'react'
import { useData } from '../context/GameContext'
import { Questions } from '../helpers/QuestionsBank';

export default function EndScreen() {
  const { score, setGameState, setScore, restartGame } = useData();
  useEffect(() => { }, [score])
  return (
    <div className='flex items-center justify-center h-full flex-col gap-4 text-white'>
      <h1 className='font-bold text-2xl'>Congratulation</h1>
      <p>Your score is: {score} / {Questions.length}</p>
      <button
        className='text-white bg-red-500 px-3 py-2 rounded-md cursor-pointer '
        onClick={restartGame}>restart Quiz</button>
    </div>
  )
}
