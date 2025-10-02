import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import Header from './components/Home/Header';
import About from './components/Home/About';
import Skills from './components/Home/Skills';
import Portfolio from './components/Home/Portfolio';
import Footer from './components/Home/Footer';

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Header />
      <About />
      <Skills />
      <Portfolio />
      <Footer />
    </>
  )
}

export default App
