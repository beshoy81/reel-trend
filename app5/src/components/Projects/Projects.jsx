import React from 'react'
import { useNavigate , Route } from 'react-router-dom'



export default function Projects(props) {
  let navigate = useNavigate();
  
 // let isLoggedIn = localStorage.getItem('isLoggedIn');
    if (localStorage.getItem('true')){

 

      return (  <Route path={props.path}  > <props.element/> </Route>)

    }
    else{
      // <Router to='/login'/>
     
      navigate('/login')  
    }
  
}
