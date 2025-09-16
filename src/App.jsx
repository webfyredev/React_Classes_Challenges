import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import MainComponents from './components/main.jsx'
import NavComponents from './components/nav.jsx'

function App() {
  return (
    <>
      <NavComponents />
      <MainComponents />
    </>
  );
}

export default App
