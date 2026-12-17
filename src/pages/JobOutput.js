import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faClock, faPiggyBank, faLocationDot, faCalendar, faBookmark } from '@fortawesome/free-solid-svg-icons'
function JobOutput({jobTitle, days, time, location, pay, companyName, bookmark}) {
  return (
    <div className='JobOutput'>
      <h3 className='jobTitle'>{jobTitle}</h3>
      {/* <p className='date'><FontAwesomeIcon icon={faCalendar} /> 
        <span>
        </span>
      </p> */}
      <p className='time'><FontAwesomeIcon icon={faClock} /> 
        <span>
          {days}일 &middot;&nbsp;
           {time}
        </span>
      </p>
      <p className='location'><FontAwesomeIcon icon={faLocationDot} /> 
        <span>
          {location}
        </span>
      </p>
      <p className='pay'><FontAwesomeIcon icon={faPiggyBank} /> 
        <span>
          {pay}
        </span>
      </p>
      <span className='companyName'>{companyName}</span>
      <span className='bookmark'><FontAwesomeIcon icon={faBookmark} />{bookmark}</span>
    </div>
  )
}

export default JobOutput