import React from 'react'
import { Link } from 'react-router'
import '../assets/css/Login.css'

function UserLogin() {
  return (
    <div>
      UserLogin
      <Link to='/login'><button className='Testbackbutton'>뒤로가기</button></Link>
    </div>
  )
}

export default UserLogin