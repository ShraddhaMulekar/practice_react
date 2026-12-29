import './App.css'
import {Route, BrowserRouter as Router, Routes} from "react-router-dom"
import { Home } from './pages/Home'
import { FetchData } from './components/FetchData'

function App() {

  return (
    <Router>
      <Routes>
        {/* <Route path='/' element={<Home />} /> */}
        <Route path='/' element={<FetchData />} />
      </Routes>
    </Router>
  )
}

export default App
