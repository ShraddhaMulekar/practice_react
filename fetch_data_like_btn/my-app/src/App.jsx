import './App.css'
import {Route, BrowserRouter as Router, Routes} from "react-router-dom"
import { FetchData } from './components/FetchData'
import { ProductDetails } from './components/ProductDetails'

function App() {

  return (
    <Router>
      <Routes>
        <Route path='/' element={<FetchData />} />
        <Route path='/product/{id}' element={<ProductDetails />} />
      </Routes>
    </Router>
  )
}

export default App
