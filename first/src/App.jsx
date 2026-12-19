import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './components/Home'
import About from './components/About'

function App() {
  let [name, setName] = useState('JAtin')


  let objec = {
    age: 243,
    status: 'SINGLE',
    email: 'jatin@gmail.com'
  }

  let { email, age, status } = objec

  return (
    <>
      <Header />
      <Home name={name} email={email} />
      <About age={age} />
      <Footer />
    </>
  )
}

export default App
