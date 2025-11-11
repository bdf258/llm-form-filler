import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import UserView from './app/page'
import AdminView from './app/admin/page'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<UserView />} />
        <Route path="/admin" element={<AdminView />} />
      </Routes>
    </Router>
  )
}

export default App
