
import './App.css'
import Header from './components/Header'
import Footer from './components/Footer'

import { Outlet } from 'react-router-dom'
function App() {

  let [todos, setTodos] = useState([

  ])


  return (
    <div className="app-shell">
      <Header />
      <main className="main-content">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

export default App
