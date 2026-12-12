
import './App.css'
import { Header } from './components/Header'
import type {HeaderInfo} from './components/Header'
import { BrowserRouter, Routes, Route } from 'react-router';
import { QuizPage } from './views/QuizPage';
import { HomePage } from './views/HomePage';
const headerLinks : HeaderInfo[] = [
  {name:"Home", link:""},
  {name:"LOL", link:"quiz"}
]


function App() {

  return (
    <main>
      <BrowserRouter>
        <Header title={"Quizzie"} linkList={headerLinks}/>
      

        <Routes>
          <Route index element={<HomePage />}></Route>
          <Route path='/quiz' element={<QuizPage />}></Route>
        </Routes>
      
      </BrowserRouter>
      


      
    </main>
  )
}

export default App
