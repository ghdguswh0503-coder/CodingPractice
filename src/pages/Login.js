import React from 'react'
import '../assets/css/Login.css'
import { Link } from 'react-router'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faBuilding, faUser } from '@fortawesome/free-solid-svg-icons'
function Login() {
  return (
    <div>
      <main className='Login'>
        <div className="LoginIntro">
          <h2>회원 유형을 선택하세요</h2>
          <p>어떤 유형의 서비스를 원하시나요?</p>
          <div className="UserLoginWrap">
            <Link to='/userlogin'>
              <div className="BasicUser UserLogin">
                <FontAwesomeIcon icon={faUser} className='faUser'/>
                <div className="Txtbox">
                  <h3>일반회원</h3>
                  <p>일 찾고있어요!</p>
                </div>
              </div>
            </Link>
            <Link to='/businesslogin'>
              <div className="BusinessUser UserLogin">
                <FontAwesomeIcon icon={faBuilding} className='faBuilding' />
                <div className="Txtbox">
                  <h3>기업 회원</h3>
                  <p>사람 찾고있어요!</p>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </main>
    </div>
  )
}

export default Login