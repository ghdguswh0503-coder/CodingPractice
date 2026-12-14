import React, { useState } from 'react'
import '../assets/css/Main.css'
function MainCalendar() {

  const [open, setOpen] = useState(true)


  return (
    <div className='MainCalendar'>
      <div className={`calendarSlide ${open ? 'open' : 'close'}`}>
        <table className="calendar">
          <thead>
            <tr className='YandM'>
              <th>year</th>
              <th></th>
              <th>left arrow</th>
              <th>month</th>
              <th>right arrow</th>
              <th></th>
              <th>I(nfo)</th>
            </tr>
            <tr>
              <th>일</th>
              <th>월</th>
              <th>화</th>
              <th>수</th>
              <th>목</th>
              <th>금</th>
              <th>토</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>#</td>
              <td>#</td>
              <td>#</td>
              <td>#</td>
              <td>#</td>
              <td>#</td>
              <td>#</td>
            </tr>
            <tr>
              <td>#</td>
              <td>#</td>
              <td>#</td>
              <td>#</td>
              <td>#</td>
              <td>#</td>
              <td>#</td>
            </tr>
            <tr>
              <td>#</td>
              <td>#</td>
              <td>#</td>
              <td>#</td>
              <td>#</td>
              <td>#</td>
              <td>#</td>
            </tr>
            <tr>
              <td>#</td>
              <td>#</td>
              <td>#</td>
              <td>#</td>
              <td>#</td>
              <td>#</td>
              <td>#</td>
            </tr>
            <tr>
              <td>#</td>
              <td>#</td>
              <td>#</td>
              <td>#</td>
              <td>#</td>
              <td>#</td>
              <td>#</td>
            </tr>
          </tbody>
        </table>
      </div>
      <button type="button" className="calendarScroll"
        aria-expanded={open}
        onClick={()=>setOpen(prev => !prev)}
      >{open ? '^' : 'v'}</button>
    </div>
  )
}

export default MainCalendar