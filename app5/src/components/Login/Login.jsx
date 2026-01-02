import React, { useState } from 'react';
import axios from 'axios';
import Joi from 'joi';
import { useNavigate } from 'react-router-dom';

export default function Login({ handleLogin }) {
  let [errorform, seterrorform] = useState([]);
  let [error, seterror] = useState('');
  let [loading, setloading] = useState('');
  let navigate = useNavigate();

  let [user, setuser] = useState({
    email: "",
    password: ""
  });

  function getuser(e) {
    let myuser = { ...user };
    myuser[e.target.name] = e.target.value;
    setuser(myuser);
  }

  async function formsupmit(e) {
    e.preventDefault();
    let validate = validateform();
    setloading(true);

    if (validate.error) {
      seterrorform(validate.error.details);
      setloading(false);
    } else {
      try {
        let { data: users } = await axios.get(`https://66d0b40c181d059277df7b0c.mockapi.io/api/v4/users`);
        let matchedUser = users.find(
          (u) => u.email === user.email && u.password === user.password
        );

        if (matchedUser) {
          handleLogin(); // تحديث حالة تسجيل الدخول
          setloading(false);
          navigate('/home');
        } else {
          setloading(false);
          seterror('Invalid email or password');
        }
      } catch (error) {
        console.log(error);
        setloading(false);
        seterror('An error occurred. Please try again later.');
      }
    }
  }

  function validateform() {
    let scheme = Joi.object({
      email: Joi.string().email({ tlds: { allow: ['com', 'net', 'org'] } }).required(),
      password: Joi.string().min(4).max(10).required(),
    });
    return scheme.validate(user, { abortEarly: false });
  }

  return (
    <div className=' '>
    <div className='py-5 marghome1 '>
      <form onSubmit={formsupmit}>
        <div className='w-50 mx-auto py-4 border border-inf border-info  p-4 border-2'>
          <h1 className='titl d-flex align-items-center justify-content-center py-2'>Login</h1>

          {error && <div className='alert alert-danger'>{error}</div>}

          {errorform.map((err) => (
            <div className="alert alert-danger p-1" key={err.message}>{err.message}</div>
          ))}

          <div className='my-2 py-1'>
            <label htmlFor="email">Email :</label>
            <input  placeholder="email" onChange={getuser} type="email" className='form-control' name='email' />
          </div>

          <div className='my-2 py-2'>
            <label   htmlFor="password">Password :</label>
            <input placeholder="password" onChange={getuser} type="password" className='form-control' name='password' />
          </div>

          <button type='submit' className='btn btn1 w-100 mt-4'>
            {loading ? <i className='fas fa-spinner fa-spin'></i> : 'Login'}
          </button>
        </div>
      </form>


    </div>
    </div>
  )
}


























// import React, { useState } from 'react';
// import axios from 'axios';
// import Joi from 'joi';
// import { useNavigate } from 'react-router-dom';

// export default function Login() {
//  // console.log(props)
//   let [errorform, seterrorform] = useState([]);
//   let [error, seterror] = useState('');
//   let [loading, setloading] = useState('');
//   let navigate = useNavigate();

//   let [user, setuser] = useState({
//     email: "",
//     password: ""
//   });

//   function getuser(e) {
//     let myuser = { ...user };
//     myuser[e.target.name] = e.target.value;
//     setuser(myuser);
//   }

//   async function formsupmit(e) {
//     e.preventDefault();
//     let validate = validateform();
//     setloading(true);

//     if (validate.error) {
//       seterrorform(validate.error.details);
//       setloading(false);
//     } else {
//       try {
       
//         let { data: users } = await axios.get(`https://66d0b40c181d059277df7b0c.mockapi.io/api/v4/users`);
        
   
//         let matchedUser = users.find(
//           (u) => u.email === user.email && u.password === user.password
//         );

//         if (matchedUser) {
        
//           setloading(false);
          
//           navigate('/home');
//           //  localStorage.setItem('userToken',data.token)
//           //  props.getuserinfo();
//         } else {
//           // not user
//           setloading(false);
//           seterror('Invalid email or password');
//         }
//       } catch (error) {
//         console.log(error);
//         setloading(false);
//         seterror('An error occurred. Please try again later.');
//       }
//     }
//   }

//   function validateform() {
//     let scheme = Joi.object({
//       email: Joi.string().email({ tlds: { allow: ['com', 'net', 'org'] } }).required(),
//       password: Joi.string().min(4).max(10).required(),
//     });
//     return scheme.validate(user, { abortEarly: false });
//   }

//   return (
//     <div className='py-5'>
//       <form onSubmit={formsupmit}>
//         <div className='w-50 mx-auto py-4 border border-inf border-info  p-4 border-2'>
//           <h1>Login</h1>

//           {error && <div className='alert alert-danger'>{error}</div>}

//           {errorform.map((err) => (
//             <div className="alert alert-danger p-1" key={err.message}>{err.message}</div>
//           ))}

//           <div className='my-2'>
//             <label htmlFor="email">Email:</label>
//             <input placeholder="email" onChange={getuser} type="email" className='form-control' name='email' />
//           </div>

//           <div className='my-2'>
//             <label htmlFor="password">Password:</label>
//             <input placeholder="password" onChange={getuser} type="password" className='form-control' name='password' />
//           </div>

//           <button type='submit' className='btn btn1 w-100 mt-4'>
//             {loading ? <i className='fas fa-spinner fa-spin'></i> : 'Login'}
//           </button>
//         </div>
//       </form>
//     </div>
//   )
// }
