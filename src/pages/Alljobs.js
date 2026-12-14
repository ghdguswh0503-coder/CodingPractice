import React from 'react'
import JobOutput from './JobOutput'
import '../assets/css/Alljobs.css'
import jobs from '../data/jobs.json'
function Alljobs() {
  return (
    <main>
      {jobs.slice(0,4).map((job) => (
        <JobOutput 
        key={job.id}
        jobTitle={job.jobTitle}
        date={job.date}
        time={job.time}
        location={job.location}
        pay={job.pay}
        duedate={job.duedate}
        bookmark={job.bookmark}
        />
      ))}
    </main>
  )
}

export default Alljobs