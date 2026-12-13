import { Route, Routes } from 'react-router-dom'
import AppLayout from './AppLayout'
import StudentListPage from '../pages/StudentListPage'
import FavouriteStudentsPage from '../pages/FavouriteStudentsPage'
import NotFoundPage from '../pages/NotFoundPage'

function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<StudentListPage />} />
        <Route path="/favourites" element={<FavouriteStudentsPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}

export default App
