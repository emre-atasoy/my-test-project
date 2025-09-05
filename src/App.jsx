import './App.css'
import { ToastContainer } from 'react-toastify'
import Form from './components/Form'
import useDarkMode from './useDarkMode'
import { Route, Router, Routes } from 'react-router-dom';

//* İsmi istediğin gibi gir
//* email : eve.holt@reqres.in
//* şifre : cityslicka


function App() {
const [isDarkMode,setIsDarkMode] =useDarkMode();
 return (
    <Router>
      <ToastContainer />
      <Routes>
        <Route 
          path='/' 
          element={<Form isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} />} 
        />
        <Route 
          path='/profile' 
          element={<Profile />} 
        />
      </Routes>
    </Router>
  )
}

export default App
