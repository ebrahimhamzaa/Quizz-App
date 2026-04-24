import React, { useState } from 'react'
import { Questions } from '../helpers/QuestionsBank'
import { useData } from '../context/GameContext';

export default function Quiz() {
  const { setScore ,score , setGameState } = useData();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selected, setSelected] = useState(null);
  console.log(score);
  
 

  const handleOptions = (option) => {
     setSelected(option);
  }

  const nextQ = () => {

    if(!selected) return;
    if (Questions[currentQuestion].answer === selected) {
       setScore(prev => prev + 1);
    }
      if(currentQuestion == Questions.length - 1) {
        setGameState("endScreen")

      } else{
        setCurrentQuestion(prev => prev + 1);
        setSelected(null);
      }

  }
  

  return (
    <div className='flex flex-col justify-between items-center h-full py-5'>
      <h1 className='text-white text-xl font-bold mb-4'>{Questions[currentQuestion].prompt}</h1>
      <div className="options flex gap-3">
        <button
          onClick={() => handleOptions("A")}
          className={`${selected === "A" ? "bg-green-500 " : "bg-blue-500 "}  text-white px-4 py-2 rounded-md` }> {Questions[currentQuestion].optionA}</button>
        <button
          onClick={() => handleOptions("B")}
          className={`${selected === "B" ? "bg-green-500 " : "bg-blue-500 "}  text-white px-4 py-2 rounded-md` }> {Questions[currentQuestion].optionB}</button>
        <button
          onClick={() => handleOptions("C")}
          className={`${selected === "C" ? "bg-green-500 " : "bg-blue-500 "}  text-white px-4 py-2 rounded-md` }> {Questions[currentQuestion].optionC}</button>
        <button
          onClick={() => handleOptions("D")}
          className={`${selected === "D" ? "bg-green-500 " : "bg-blue-500 "}  text-white px-4 py-2 rounded-md` }> {Questions[currentQuestion].optionD}</button>
      </div>
      <div className='flex flex-col justify-between items-center w-full gap-4 '>

            <button
          onClick={nextQ}
          className={`text-white px-2 py-2 rounded-md:
        ${selected ? "bg-red-500 cursor-pointer" : "bg-gray-500/50 cursor-not-allowed "}
        `}>{currentQuestion == Questions.length - 1 ? "Finish Quiz" : "Next Question"}</button>
  

      </div>


    </div>
  )
}
