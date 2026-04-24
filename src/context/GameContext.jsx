import { createContext, useContext, useState } from "react";


const GameContext = createContext();

export const GameProvider = ({children})=> {
  const [gameState , setGameState] = useState("menu");
  const [score , setScore] = useState(0)
   






  const restartGame = ()=> {
    setScore(0);
    setGameState("menu");
  }

    return (<GameContext.Provider value={{gameState, setGameState, score, setScore, restartGame}}>
        {children}
    </GameContext.Provider>)

}

export const useData = ()=> {
    return useContext(GameContext)
}