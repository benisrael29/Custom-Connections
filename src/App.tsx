import { HashRouter, Navigate, Route, Routes } from 'react-router-dom'
import { Home } from './pages/Home'
import { Create } from './pages/Create'
import { Play } from './pages/Play'

export default function App() {
  return (
    <HashRouter>
      <div className="app-shell">
        <div className="app-frame">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/create" element={<Create />} />
            <Route path="/play/:code" element={<Play />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </div>
    </HashRouter>
  )
}
