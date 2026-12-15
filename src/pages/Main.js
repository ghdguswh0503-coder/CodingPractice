import React from 'react'
import MainCalendar from './MainCalendar'
import JobOutput from './JobOutput'

function Main() {
  return (
      <main className='mainbox'>
        <div className="introbox">
          <div className="ITopBox">
          <h1>logo</h1>
          <p>bell</p>
          <p>=</p>
          </div>
          <p>#id 누구님 환영합니다.</p>
          <p>#id 누구님 환영합니다.</p>
        </div>
          <MainCalendar/>
          <div className='jobHolder'>
            <JobOutput/>
            <JobOutput/>
            <JobOutput/>
          </div>
        
      </main>
  )
}

export default Main