import React from 'react';
import { NavLink } from 'react-router-dom';
import logo from '../../imges/logo-dark.webp';
import $ from'jquery';
//import { click } from '@testing-library/user-event/dist/click';



// let demo1 =$("scr1").o0set().top;

$(window).scroll(function(){
  let scrollt =$(window).scrollTop(); 
  console.log(scrollt)
  if (scrollt > 400){
      
   $("#scr11").css(  'background-color' ,' rgba(0,0,0,0.7)' )
   $('#ptnup').fadeIn(500);
 }
 else{
  $("#scr11").css(  'background-color' ,'transparent' )
  $('#ptnup').fadeOut(500);
 }
})


function click() {
  $('#ptnup').click(function(){

    $('body,html').animate({scrollTop:0}, 10)
  })
  
}

$(document).ready(function(){

$('#looding-screen').fadeOut(1500)
$('body').css('overflow-y','auto')


})

// function opshan(){
//   $('#opshan').click(function(){

//     $('body,html').css(  'background-color' ,' #495882'  )
//     $('body,html').css(  'color' ,' #131722 '  )

//   })
// }
  
function opshan() {
  $('#opshan').click(function() {
    let currentColor = $('body,html').css('background-color');

    if (currentColor === 'rgb(250, 250, 250)') { // اللون الأزرق الفاتح (#e0f7fa) في صيغة rgb
      $('body,html').css('background-color', '#131722'); // لون الخلفية الأصلي
      $('body,html').css('color', '#FFFFFF'); // لون النص الأصلي

       //$('#moon').css('overflow','auto')
    } else {
      $('body,html').css('background-color', ' rgb(250, 250, 250)  '); // اللون الفاتح
      $('body,html').css('color', '#131722'); // لون النص
     // $('#moon').css('overflow','auto')
     $('black').css('color','#131722')
    }
  });
}





export default function Navbar(props) {
  return (

    <div >

    <section onClick={opshan} id='opshan' className=''>
    

      <div>
       
      </div>
      {/* <i className='fa-spin  fa-solid fa-gear '></i> */}
      <i  class="fa-solid fa-moon"></i>
  
          </section>

      <div id='looding-screen' className=' looding-screen   justify-content-center align-items-center'> 

      <div class="sk-chase">
  <div class="sk-chase-dot"></div>
  <div class="sk-chase-dot"></div>
  <div class="sk-chase-dot"></div>
  <div class="sk-chase-dot"></div>
  <div class="sk-chase-dot"></div>
  <div class="sk-chase-dot"></div>
</div>
        {/* <i className='fas fa-spinner text-white  fa-spin fa-3x'></i> */}
      </div>
      <nav  id='scr11' className=' d-flex justify-content-between p-3 align-items-center w-100 position-fixed nav '>
        <ul  className='list-unstyled d-flex align-items-lg-center justify-content-center '>
          <li className='px-2'>
            <NavLink to={'./app'}>
              <img className='logo' src={logo} alt="" />
            </NavLink>
          </li>

          {props.login && (
            <  >
              <li className='  nav-item active px-2'><NavLink  className={'nav-link'}  to={'./Home'}>Home</NavLink></li>
              <li className='  nav-item active px-2'><NavLink className={'nav-link'} to={'./tv'}>Tv</NavLink></li>
              <li className='  nav-item active px-2'><NavLink   className={'nav-link'} to={'./movies'}>Movies</NavLink></li>
              <li className='  nav-item active px-2'><NavLink    className={'nav-link'} to={'./Gallary'}>Gallary</NavLink></li>
            </>
          )}
        </ul>
        
        <ul className='list-unstyled d-flex align-items-lg-center justify-content-center  '>
          <li className='p-2'><a href="http://google.com/"><i className='fab fa-instagram '></i></a></li>
          <li className='p-2'><a href="http://google.com/"><i className='fab fa-facebook '></i></a></li>
          <li className='p-2'><a href="http://google.com/"><i className='fab fa-spotify '></i></a></li>
          <li className='p-2'><a href="http://google.com/"><i className='fab fa-x '></i></a></li>

          {/* <li className='px-2'><NavLink to={'./Regester'}>Register</NavLink></li> */}
          {!props.login && <> <li className=' log px-2'><NavLink className={'lon'} to={'./Regester'}>Register</NavLink></li>
          <li className=' log px-2'><NavLink className={'lon'} to={'./login'}>Login</NavLink></li></>}
          {props.login && <li  className=' logout px-2'><NavLink className={'lon'} to={'./Logaut'}> Logout  </NavLink> <i class="fa-solid fa-right-to-bracket"></i>
          </li>}
        </ul>
      </nav>

<button id='ptnup'  onClick={click} className='  btn text-white rounded-circle p-2'> 
  {
   <i class=' fas fa-arrow-up'></i>
  }
</button>

    </div>
  );
}









