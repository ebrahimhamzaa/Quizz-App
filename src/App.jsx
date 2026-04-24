import Quiz from "./components/Quiz"
import EndScreen from "./components/EndScreen"
import { useData } from "./context/GameContext"
import MainMenu from "./components/MainMenu";
import MainLaayout from "./components/MainLayout";

function App() {
  return (
    <div className="flex items-center justify-center gap-4 flex-col">
    <h1 className="mt-8 text-2xl font-bold">Quiz App</h1>
    <MainLaayout />

     
    </div>
  )
}

export default App
