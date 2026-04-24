import React from 'react'
import { useData } from '../context/GameContext'

export default function MainMenu() {
  const {setGameState} = useData();
  return (
    <div className='flex justify-center items-center h-full'>
        <button 
        onClick={()=> setGameState("quiz")}
        className='outline-none border-none bg-gray-600 w-80 py-2 cursor-pointer rounded-md text-white text-md font-bold bg'>Start Quiz</button>
      
    </div>
  )
}
