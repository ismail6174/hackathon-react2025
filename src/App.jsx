import './App.css'
import { Route, Routes, Navigate } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import { useAuthListener } from './hooks/useAuthListener'
import { useSelector } from 'react-redux'

import Dashboard from './Screens/Dashboard'
import ProtectedRoute from './Components/routes/ProtectedRoute'
import Login from './Screens/Login'
import Signup from './Screens/Signup'
import Footer from './Components/Footer/Footer'
import AdminDash from './Screens/AdminDash/AdminDash'
import CustomAppBar from './Components/Navbar/UserNav'
import About from './Screens/UserDash/About'
import Branches from './Screens/UserDash/Branches'
import Herotwo from './Screens/UserDash/Herotwo'
import Menu from './Screens/UserDash/Menu'
import AddProduct from './Screens/AdminDash/Products/ProductAdd'
import ProductList from './Screens/AdminDash/Products/ProductList'
import AddBranch from './Screens/AdminDash/Branch/BranchAdd'
import BranchList from './Screens/AdminDash/Branch/BranchList'

function App() {
  useAuthListener();
  const { isAuthenticated } = useSelector((state) => state.auth);

  return (
    <>
      <Routes>
        {/* -------- Landing Page -------- */}
        <Route
          path="/"
          element={
            <>
              <CustomAppBar />
              <Herotwo />
              <Menu />
              <About />
              <Branches />
              <Footer />
            </>
          }
        />

        {/* -------- Admin Auth Routes -------- */}
        <Route
          path="/login"
          element={!isAuthenticated ? <Login /> : <Navigate to="/admin" replace />}
        />
        <Route
          path="/signup"
          element={!isAuthenticated ? <Signup /> : <Navigate to="/admin" replace />}
        />

        {/* -------- Protected Admin Dashboard -------- */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <AdminDash />
            </ProtectedRoute>
          }
          
        />
              <Route path='/menu/add' element={<AddProduct/>}/>
              <Route path='/menu/list' element={<ProductList/>}/>
              <Route path='/branches/add' element={<AddBranch/>}/>
              <Route path='/branches/list' element={<BranchList/>}/>




      </Routes>

      <ToastContainer position="bottom-right" autoClose={3000} theme="colored" />
    </>
  )
}

export default App
