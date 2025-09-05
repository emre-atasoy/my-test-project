import './App.css'
import { ToastContainer } from 'react-toastify'
import Form from './components/Form'
import useDarkMode from './useDarkMode'
import {Route, Routes } from 'react-router-dom';
import Profile from './components/Profile';
import darkBg from "./assets/dark.png";
import lightBg from "./assets/light.png";

//* İsmi istediğin gibi gir
//* email : eve.holt@reqres.in
//* şifre : cityslicka


function App() {
const [isDarkMode,setIsDarkMode] =useDarkMode();
const bgImage = isDarkMode ? darkBg : lightBg;
 return (
   <div
      className="min-h-screen w-full bg-cover bg-center"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
        <ToastContainer />
      <Routes>
        <Route path='/' element={<Form isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} />} />
        <Route path='/profile' element={<Profile isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} />} />
      </Routes>
    </div>
  )
}


export default App
