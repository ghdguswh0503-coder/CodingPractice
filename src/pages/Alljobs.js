import React from 'react'
import JobOutput from './JobOutput'
import '../assets/css/Alljobs.css'
import jobs from '../data/jobs.json'
function Alljobs() {
  return (
    <main>
      <div className="Alljobs">
        <p>
        전체 공고
        </p>
        <select name="filter" id="filter">
          <option value="recent">최신순</option>
          <option value="date">날짜순</option>
          <option value="pay">급여순</option>
          <option value="location">지역순</option>
        </select>
      </div>
      {jobs.slice(0,4).map((job) => (
        <JobOutput 
        key={job.id}
        jobTitle={job.jobTitle}
        days={job.days}
        time={job.time}
        location={job.location}
        pay={job.pay}
        companyName={job.companyName}
        bookmark={job.bookmark}
        />
      ))}
    </main>
  )
}

export default Alljobs