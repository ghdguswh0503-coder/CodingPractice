import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faClock, faPiggyBank, faLocationDot } from '@fortawesome/free-solid-svg-icons'

function JobOutput() {
  return (
    <div className='JobOutput'>
      <h3 className='jobTitle'>제목제목 제목 제목 제목 제목제목제목</h3>
      <p className='date'><FontAwesomeIcon icon={faClock} /> 날짜 날짜 날짜</p>
      <p className='time'>(시계) 시간시간시간</p>
      <p className='location'><FontAwesomeIcon icon={faLocationDot} /> 위치 위치 위치</p>
      <p className='pay'><FontAwesomeIcon icon={faPiggyBank} /> 급여</p>
      <span className='duedate'>마감일</span>
      <span className='bookmark'>(북마크)저장</span>
    </div>
  )
}

export default JobOutput