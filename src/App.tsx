import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Nav from './components/layout/Nav'
import Home from './pages/Home'

import styles from './App.module.scss'

function App() {
  return (
    <BrowserRouter>
      <div className={styles.app}>
        <Nav />
        <main className={styles.main}>
          <Routes>
            <Route path="/" element={<Home />} />
           
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}

export default App