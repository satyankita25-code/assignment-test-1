import { useState } from 'react'
import './App.css'
import Header from './assets/components/Header'
import Opening from './assets/components/Opening'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <header>
      <Header/>
    </header>
    <main>
      <div className="intro">
            <h3>Alex Rivera</h3>
            <span>Frontend developer</span>
            <p>
                A frontend developer passionate about building responsive and user-friendly web applications.
                I focus on writing clean and maintainable code while continuously learning new technologies.
            </p>
             <span className='hiring'>Hiring Me</span>
        </div>
        <h3>Current Openings</h3>
      <Opening/>
    </main>  
    <footer>
      <p>© 2024 Nexus Developer Dashboard. All rights reserved.</p>
    </footer>   
    
    </>
  )
}

export default App
