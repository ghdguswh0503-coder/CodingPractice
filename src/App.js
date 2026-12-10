import './assets/css/Common.css';
import Footer from './component/Footer';
import Header from './component/Header';
import Addjob from './pages/Addjob';
import Login from './pages/Login';
import Main from './pages/Main';
import { BrowserRouter, Route, Routes } from 'react-router'
import UserLogin from './pages/UserLogin';
import BusinessLogin from './pages/BusinessLogin';

function App() {
  return (
    <div className='app'>
      <BrowserRouter>
      <Header/>
        <Routes>
          <Route path='/main' element={<Main/>}/>
          <Route path='/login' element={<Login/>}/>
          <Route path='/addjob' element={<Addjob/>}/>
          <Route path='/userlogin' element={<UserLogin/>}/>
          <Route path='/businesslogin' element={<BusinessLogin/>}/>
        </Routes>  
      <Footer/>
      </BrowserRouter>
    </div>
  );
}

export default App;
