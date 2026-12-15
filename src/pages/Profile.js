import React from 'react'
import '../assets/css/Profile.css'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faMars, faToggleOff, faToggleOn  } from '@fortawesome/free-solid-svg-icons'

function Profile() {
  return (
    <div className='Profile'>
      <div className="TopBox">

        <div className='line1'>
          <h4>내 프로필</h4>
          <FontAwesomeIcon icon={faToggleOff} />
        </div>

        <div className='line2'>
          <div className="profileImage">
          </div>
          <p>홍길동<FontAwesomeIcon icon={faMars} /></p>
          <p>만 27세</p>
          <span className='profileMore'>&gt;</span>
        </div>

        <div className="ratingGrid">
          <p>1</p>
          <p>2</p>
          <p>3</p>
          <p>4</p>
        </div>
      </div>

      <div className="MiddleBox">
        <div className="middleInnerbox">
         <span className='title'>
          <h4>급여(정산)관리</h4>
          <p>전체보기 &gt;</p>
         </span>
         
            
          <span>
          <p>예정 급여</p>
          <p>10,000원</p>
          </span>
          <span>
          <p>이번달 총 수익</p>
          <p>10,000원</p>
          </span>
        </div>
      </div>
      <div className="profileEtc">
        <span>icon</span>
        <p>근무내역</p>
        <p>## &gt;</p>
      </div>
      <div className="profileEtc">
        <span>icon</span>
        <p>리뷰 남기기</p>
        <p>## &gt;</p>
      </div>
      <div className="profileEtc">
        <span>icon</span>
        <p>추천 공고</p>
        <p>## &gt;</p>
      </div>
      <div className="profileEtc">
        <span>icon</span>
        <p>text</p>
        <p>## &gt;</p>
      </div>
    </div>
  )
}

export default Profile