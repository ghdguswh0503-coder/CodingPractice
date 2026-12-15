import './assets/css/Common.css';
import Footer from './component/Footer';
import Header from './component/Header';
import Addjob from './pages/Addjob';
import Login from './pages/Login';
import Main from './pages/Main';
import { BrowserRouter, Route, Routes } from 'react-router'
import UserLogin from './pages/UserLogin';
import BusinessLogin from './pages/BusinessLogin';
import MainCalendar from './pages/MainCalendar';
// import JobOutput from './pages/JobOutput';
import Alljobs from './pages/Alljobs';
import Profile from './pages/Profile';

function App() {
  return (
    <div className='app'>
      <BrowserRouter>
      <Header/>

      <main>
        <Routes>
          <Route path='/main' element={<Main/>}/>
          <Route path='/login' element={<Login/>}/>
          <Route path='/addjob' element={<Addjob/>}/>
          <Route path='/userlogin' element={<UserLogin/>}/>
          <Route path='/businesslogin' element={<BusinessLogin/>}/>
          <Route path='/maincalendar' element={<MainCalendar/>}/>
          <Route path='/alljobs' element={<Alljobs/>}/>
          <Route path='/profile' element={<Profile/>}/>
        </Routes>  
      </main>
      <Footer/>
      </BrowserRouter>
    </div>
  );
}

export default App;
