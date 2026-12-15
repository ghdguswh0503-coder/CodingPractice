import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faClock, faPiggyBank, faLocationDot, faCalendar, faBookmark } from '@fortawesome/free-solid-svg-icons'
function JobOutput({jobTitle, date, time, location, pay, duedate, bookmark}) {
  return (
    <div className='JobOutput'>
      <h3 className='jobTitle'>{jobTitle}</h3>
      <p className='date'><FontAwesomeIcon icon={faCalendar} /> {date}</p>
      <p className='time'><FontAwesomeIcon icon={faClock} /> {time}</p>
      <p className='location'><FontAwesomeIcon icon={faLocationDot} /> {location}</p>
      <p className='pay'><FontAwesomeIcon icon={faPiggyBank} /> {pay}</p>
      <span className='duedate'>{duedate}</span>
      <span className='bookmark'><FontAwesomeIcon icon={faBookmark} />{bookmark}</span>
    </div>
  )
}

export default JobOutput