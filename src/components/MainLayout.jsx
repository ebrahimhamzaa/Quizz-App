import React from 'react'
import MainMenu from './MainMenu'
import Quiz from './Quiz'
import EndScreen from './EndScreen'
import { useData } from '../context/GameContext';

export default function MainLayout() {
     const  {gameState} = useData();

  return (
    <div className=' bg-green w-full max-w-2xl h-150 sm:h-100 rounded-md'>
        {gameState ==="menu" && <MainMenu />}
        {gameState ==="quiz" && <Quiz />}
        {gameState ==="endScreen" && <EndScreen />}

      
    </div>
  )
}
