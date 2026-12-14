import React from 'react'
import { Link } from 'react-router'
import '../assets/css/Login.css'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCommentSms, faPhone, faPaperPlane, faFontAwesome } from '@fortawesome/free-solid-svg-icons'

function UserLogin() {
  return (
    <div className='UserLoginPage'>
      <div className="loginIntroBox">
        <div className="logo">
          <h1>
            <img src="" alt="" />
            <FontAwesomeIcon icon={faFontAwesome} />
          </h1>
        <p>로그인 하기전에 간단한 문구</p>
        </div>
      </div>

      <div className="loginType">
        <div className="phoneNumLogin">
          <p>
            <FontAwesomeIcon icon={faFontAwesome} />
            계정으로 계속하기
          </p>
          <span className='divider'>또는</span>
          <p>
            <FontAwesomeIcon icon={faPhone} />
            전화번호로 계속하기
          </p>
          <p>
            <FontAwesomeIcon icon={faPaperPlane} />
            이메일로 계속하기
          </p>
          <p>
            <FontAwesomeIcon icon={faCommentSms} />
            카카오로 계속하기
          </p>
        </div>
      </div>
      <Link to='/login'><button className='Testbackbutton'>뒤로가기</button></Link>
    </div>
  )
}

export default UserLogin