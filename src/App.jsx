import Dashboard from './pages/Dashboard'
import Operations from './pages/Operations'
import Products from './pages/Products'
import Sidebar from './components/Sidebar'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

function App() {
  return (

    <BrowserRouter>
      <div className='layout'>
        <Sidebar> </Sidebar>
     <main className='content'>
       <Routes>
        <Route path="/" element={< Dashboard />} />
        < Route path="/products" element={< Products />} />
        < Route path="/operations" element={< Operations />} />
      </Routes>
     </main>
      </div>


    </BrowserRouter>




  )
}
export default App