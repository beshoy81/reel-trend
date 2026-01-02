import React from 'react'
import { useNavigate } from 'react-router-dom'

export default function Logaut(props) {
  let x =useNavigate()
  x('/login')
  return (
    <div>
      <h1 >logaut</h1>
     {props.handleLogout()}
    </div>
  )
}
