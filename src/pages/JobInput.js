import React from 'react'

function JobInput() {
  return (
    <div className='JobInput'>
      <p>
        <label htmlFor='JobTitle'>
          소개명 : 
        </label>
        <input type="text" id='JobTitle' name='JobTitle' placeholder='근무 간단 제목 작성하시오 예) 롯데 백화점 팝업스토어'/>
      </p>
      <p>
        <label htmlFor="JobDate">
          근무 날짜 :
        </label>
        <input type="text" name="JobDate" id="JobDate" placeholder='근무 날짜를 입력 하시오 예) 27-12-02' />
      </p>
      <p>
        <label htmlFor="Jobtime">
          근무 시간 :
        </label>
        <input type="text" id='JobTime' placeholder='근무시간을 입력하시오 예) 1800-2100' />
      </p>
      <p>
        <label htmlFor="datetest">
          datetest :
        </label>
        <input type="date" name="test" id="datetest" value='2027-12-02'/>
      </p>
      <input type="button" className='SubmitButton' value='공고 올리기' />
    </div>
  )
}

export default JobInput