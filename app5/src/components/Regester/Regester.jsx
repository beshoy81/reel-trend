import React, { useState } from 'react';
import axios from 'axios';
import Joi from 'joi';
import { useNavigate } from 'react-router-dom';

export default function Regester() {
  let [errorform, seterrorform] = useState([]);
  let [error, seterror] = useState('');
  let [loading, setloading] = useState('');
  let navigate = useNavigate();//

  let [user, setuser] = useState({
    first_name: "",
    last_name: "",
    age: 0,
    email: "",
    password: ""
  });

  function getuser(e) {
    let myuser = { ...user };
    myuser[e.target.name] = e.target.value;
    setuser(myuser);
    console.log(myuser);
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
        let { data } = await axios.post(`https://66d0b40c181d059277df7b0c.mockapi.io/api/v4/users`, user);
        console.log(data);

        if (data.messag ===  false) {
          
          setloading(false);
          seterror(data.message);
         
        } else {
          setloading(false);
        
          navigate('/login');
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
      first_name: Joi.string().min(3).max(10).required(),
      last_name: Joi.string().min(3).max(10).required(),
      age: Joi.number().min(15).max(100).required(),
      email: Joi.string().email({ tlds: { allow: ['com', 'net', 'org'] } }).required(),
      password: Joi.string().min(4).max(10).required(),
    });
    return scheme.validate(user, { abortEarly: false });
  }

  return (
    <div >
      <form onSubmit={formsupmit}>
        <div className='marghome w-50 mx-auto py-4 border border-inf border-info p-4 border-2'>
          <h1 className='titl d-flex align-items-center justify-content-center'>Register</h1>

          {error && <div className='alert alert-danger'>{error}</div>}

          {errorform.map((err) =>
            <div className="alert alert-danger p-1" key={err.message}>{err.message}</div>
          )}

          <div className='my-2'>
            <label htmlFor="first_name">First Name:</label>
            <input placeholder="first name" onChange={getuser} type="text" className='form-control' name='first_name' />
          </div>

          <div className='my-2'>
            <label htmlFor="last_name">Last Name:</label>
            <input placeholder="last name" onChange={getuser} type="text" className='form-control' name='last_name' />
          </div>

          <div className='my-2'>
            <label htmlFor="age">Age:</label>
            <input placeholder="age" onChange={getuser} type="number" className='form-control' name='age' />
          </div>

          <div className='my-2'>
            <label htmlFor="email">Email:</label>
            <input placeholder="email" onChange={getuser} type="email" className='form-control' name='email' />
          </div>

          <div className='my-2'>
            <label htmlFor="password">Password:</label>
            <input placeholder="password" onChange={getuser} type="password" className='form-control' name='password' />
          </div>

          <button type='submit' className='btn btn1 w-100 mt-4'>
            {loading ? <i className='fas fa-spinner fa-spin'></i> : 'Register'}
          </button>
        </div>
      </form>

    </div>
  );
}


        //https://66d0a46a181d059277df4752.mockapi.io/api/v1//users
        //https://jsonplaceholder.typicode.com/comments?postId=1





























































































































































































































































































// import React, { useState } from 'react'
// import axios from 'axios';
// import Joi from 'joi';
// import { NavLink } from 'react-router-dom';

// export default function Regester() {


// let [errorform, seterrorform] = useState([]);
// let [error, seterror] = useState('');
// let [loading, setloading] = useState('');

// let [user, setuser] = useState({
//   first_name:"",
//   last_name:"",
//   age:0,
//   email:"",
//   password:""
  

// });

// function getuser(e) {

//   let myuser={...user};
//   myuser[e.target.name]= e.target.value;
//   setuser(myuser);
//   console.log(myuser)

// }


// async function formsupmit(e) {
//   e.preventDefault();
//  let validate= validateform()
//  setloading(true)
// // console.log(validate)
//  if (validate.error) {
//   seterrorform(validate.error.details)
//   setloading(false)
//  }
//  else{


//     let {data}= await axios.post(`https://jsonplaceholder.typicode.com/comments?postId=1`,user);
//      console.log(data)
//    if(data.message ===  "success")
//     {
//       //login   "success"
    
//     // props.history.push('/login')
//        setloading(false)
//     }
//     else{
//     console.log('kkkk')
//     // props.history.push('/login')
//        setloading(false)
//       seterror(data.message)
// console
      
//     }
//  }
//  //https://jsonplaceholder.typicode.com/comments?postId=1  //////////////////1
//  //http://localhost:8080/api/servers/server1/databases/mydb/collections
// //     //https://newsapi.org/v2/top-headlines?country=eg&category=sports&apikey=3f6562159b5047b1af8f6887295e3fdb
// //     //https://route-egypt-api.herokuapp.com/signup  
  
// }



// function validateform(){
//   let scheme =Joi.object({
//     first_name:Joi.string().min(3).max(10).required(),
//     last_name:Joi.string().min(3).max(10).required(),
//     age:Joi.number().min(15).max(100).required(),
//     email:Joi.string().email({tlds: {allow:['com','net','org']}}).required(),
//     password:Joi.string().min(4).max(10).required(),
//   })
//   return scheme.validate(user,{abortEarly:false});
// }


//   return (
//     <div>
      
// <form onSubmit={formsupmit}>
//       <div className='w-50  mx-auto py-4 border border-inf border-info p-4 border-2   '>
//         <h1>Regester</h1>

// {error && <div className='alert alert-danger'> {error}</div>}

//  {errorform.map((err) => 
//   <div className="alert alert-danger p-1">{err.message}</div>
// )}

// <div className='my-2'>
//          <label htmlFor="first_name">First Name:</label>
//          <input placeholder="first name" onChange={getuser} type="text" className='form-control ' name='first_name'/>
// </div>       

// <div className='my-2'>      
//          <label htmlFor="last_name">Last Name:</label>
//          <input  placeholder="last name" onChange={getuser} type="text" className=' form-control ' name='last_name'/>
//          </div>
        
//          <div className='my-2'> 
//          <label htmlFor="age">Age:</label>
//          <input placeholder="age" onChange={getuser} type="number" className=' form-control ' name='age'/>
//          </div>
        
//          <div className='my-2'>
//          <label htmlFor="email">Email:</label>
//          <input placeholder="email" onChange={getuser} type="email" className=' form-control ' name='email'/>
//          </div>
        
//          <div className='my-2'>
//          <label htmlFor="password">Password:</label>
//          <input placeholder="password" onChange={getuser} type="password" className=' form-control ' name='password'/>
//          </div>
     
         
        
//           <button  type='submit' className=' btn btn1 mt-4  '>

//           {loading ? <i className=' fas  fa-spinner fa-spin '></i>:'Regester'}
          
//           </button>
         
      

//       </div>
//       </form>
//     </div>
  
//   )
// }
