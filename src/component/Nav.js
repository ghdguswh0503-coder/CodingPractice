import React from 'react'
import {Link} from 'react-router'

function Nav() {
  return (
    <div>
      <nav>
        Navigation
        <ul>
          <li><Link to='/addjob'>ADD JOB</Link></li>
          <li><Link to='/login'>LOGIN</Link></li>
          <li><Link to='/userlogin'>userlogin</Link></li>
          <li><Link to='/main'>MAIN</Link></li>
          <li><Link to='/maincalendar'>main calendar</Link></li>
          <li><Link to='/alljobs'>ALL JOBS</Link></li>
          <li><Link to='/profile'>PROFILE</Link></li>
        </ul>
      </nav>
    </div>
  )
}

export default Nav