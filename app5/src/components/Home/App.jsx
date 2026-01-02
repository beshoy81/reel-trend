import React, { useState, useEffect } from 'react';
import Navbar from '../Navbar/Navbar';
import Regester from '../Regester/Regester';
import Tv from '../Tv/Tv';
import Gallary from '../Gallary/Gallary';
import Movies from '../Movies/Movies';
import Login from '../Login/Login';
import Logaut from '../Logout/Logaut';
import Home from './Home';
// import Projects from '../Projects/Projects';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

// مكون لحماية المسارات
function ProtectedRoute({ login, children }) {
  return login ? children : <Navigate to="/login" />;
}

export default function App() {
  // جلب حالة تسجيل الدخول من localStorage مباشرة عند التهيئة
  let [login, setlogin] = useState(() => {
    return localStorage.getItem('isLoggedIn') === 'true';
  });

  useEffect(() => {
    let isLoggedIn = localStorage.getItem('isLoggedIn');
    if (isLoggedIn === 'true') {
      setlogin(true);
    }
  }, []);

  function handleLogin() {
    setlogin(true);
    localStorage.setItem('isLoggedIn', 'true');
  }

  function handleLogout() {
    setlogin(false);
    localStorage.removeItem('isLoggedIn');
  }

  return (
    <Router>
      <Navbar login={login} />
      <div className='container'>
        <Routes>
          {/* المسارات المحمية */}
          <Route path="/home" element={<ProtectedRoute login={login}><Home /></ProtectedRoute>} />
          <Route path="/movies" element={<ProtectedRoute login={login}><Movies /></ProtectedRoute>} />
          <Route path="/tv" element={<ProtectedRoute login={login}><Tv /></ProtectedRoute>} />
          <Route path="/gallary" element={<ProtectedRoute login={login}><Gallary /></ProtectedRoute>} />
          
          {/* مسارات عامة */}
          <Route path="/login" element={<Login handleLogin={handleLogin} />} />
          <Route path="/regester" element={<Regester />} />
          <Route path="/logaut" element={<Logaut handleLogout={handleLogout} />} />
          <Route path="*" element={<Navigate to={login ? "/home" : "/login"} />} /> {/* إعادة توجيه غير المسارات المعروفة */}
        </Routes>
      </div>
    </Router>
  );
}



































// import React, { useState, useEffect } from 'react';
// import Navbar from '../Navbar/Navbar';
// import Regester from '../Regester/Regester';
// import Tv from '../Tv/Tv';
// import Gallary from '../Gallary/Gallary';
// import Movies from '../Movies/Movies';
// import Login from '../Login/Login';
// import Logaut from '../Logout/Logaut';
// import Home from './Home';
// // import Projects from '../Projects/Projects';
// import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

// // مكون لحماية المسارات
// function ProtectedRoute({ login, children }) {
//   return login ? children : <Navigate to="/login" />;
// }

// export default function App() {
//   let [login, setlogin] = useState(false);

//   useEffect(() => {
//     let isLoggedIn = localStorage.getItem('isLoggedIn');
//     if (isLoggedIn === 'true') {
//       setlogin(true);
//     }
//   }, []);

//   function handleLogin() {
//     setlogin(true);
//     localStorage.setItem('isLoggedIn', 'true');
//   }

//   function handleLogout() {
//     setlogin(false);
//     localStorage.removeItem('isLoggedIn');
//   }

//   return (
//     <Router>
//       <Navbar login={login} />
//       <div className='container'>
//         <Routes>
//           {/* المسارات المحمية */}
//           <Route path="/home" element={<ProtectedRoute login={login}><Home /></ProtectedRoute>} />
//           <Route path="/movies" element={<ProtectedRoute login={login}><Movies /></ProtectedRoute>} />
//           <Route path="/tv" element={<ProtectedRoute login={login}><Tv /></ProtectedRoute>} />
//           <Route path="/gallary" element={<ProtectedRoute login={login}><Gallary /></ProtectedRoute>} />
          
//           {/* مسارات عامة */}
//           <Route path="/login" element={<Login handleLogin={handleLogin} />} />
//           <Route path="/regester" element={<Regester />} />
//           <Route path="/logaut" element={<Logaut handleLogout={handleLogout} />} />
          
//           {/* <Route path="*" element={<Navigate to={login ? "/home" : "/home"} />} /> إعادة توجيه غير المسارات المعروفة */}
//         </Routes>
//       </div>
//     </Router>
//   );
// }





























// import React, { useState, useEffect } from 'react';
// import Navbar      from '../Navbar/Navbar';
// import Regester    from '../Regester/Regester';
// import Tv          from '../Tv/Tv';
// import Gallary     from '../Gallary/Gallary';
// import Movies      from '../Movies/Movies';
// import Login       from '../Login/Login';
// import Logaut      from '../Logout/Logaut';
// import Home        from './Home';

// import { BrowserRouter as Router, Routes, Route ,useNavigate} from 'react-router-dom';
// import Projects from '../Projects/Projects';

// export default function App() {

//   // let history =useHistory();
//   let [login, setlogin] = useState(false);

//   useEffect(() => {
//     let isLoggedIn = localStorage.getItem('isLoggedIn');
//     if (isLoggedIn === 'true') {
//       setlogin(true);
//     }
//   }, []);

//   function handleLogin() {
//     setlogin(true);
//     localStorage.setItem('isLoggedIn', 'true');
//   }

//   function handleLogout() {
//     let navigate = useNavigate();
//     setlogin(false);
//     localStorage.removeItem('isLoggedIn');
//     // history.push('/Login')
//     navigate('/login');
  
//   }
  


//   return (

//     <Router>
//       <Navbar login={login} />
             
//     <Projects path='/movies' element={<Movies />} />
//     <Projects path='/tv' element={<Tv />} />

//       <div className='container'>
//         <Routes>

   
//           <Route  path='Home' element={<Home/>}/> 
//           <Route path='/Regester' element={<Regester />} />
//           {/* <Route path='/tv' element={<Tv />} /> */}
//           <Route path='/Gallary' Component={Gallary} />
//           {/* <Route path='/Movies' element={<Movies />} /> */}
//           <Route path='/Login' element={<Login handleLogin={handleLogin} />} />
//           <Route path='/Logaut' element={<Logaut handleLogout={handleLogout} />} />
//           <Route   from='/' exact path='/Home' element={<Home/>}/> 

//         </Routes>
//       </div>
//     </Router>
//   );
// }






























