import React, { useState, useEffect } from 'react';
import axios from 'axios';

export default function Home() {
  let [trending, setTrending] = useState([]);
  let imgpaky= `https://image.tmdb.org/t/p/w500`;


  async function getTrending() {
      let { data } = await axios.get(`https://api.themoviedb.org/3/trending/movie/day?api_key=f1aca93e54807386df3f6972a5c33b50`);
      setTrending(data.results.slice(0,25));
    
  }

  useEffect(() => {getTrending()}, []);

  return (
    <div className=' row  py-4 marghome'>
      <div className=' col-md-4'>
        <br />
        <div className='brod w-25'> </div>
        <br />
        <h2>Trending Movies
       
        <br />
        To Watch <br />
       
        Right Now 
        </h2>
        <br />
        <p className='  text-muted'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ut, eligendi</p><br />
        <div className='brod w-100'> </div>
<br />

      </div>
      {trending.map((movie, i) => (
        <div key={i} className='col-md-2'>
          <div className='movie'>
            <img  className='w-100' src={imgpaky+movie.poster_path} alt={movie.title} />
            <h3 className='h5 my-3'>{movie.title}</h3>
          </div>
        </div>
      ))}
    </div>
  );
}




























// import React, { Component } from 'react'
// import style from "./Child.module.css"

// export default class Child extends Component {
//   render() {

//     let { name ,sall ,age  ,id}=this.props.x;  //zol
//     return (
     
//       <div className='col-md-3 text-center '>

//         <h2 className={style.test}>weeee</h2>
//         <div className='border p-2 '>
//         <h2>Child</h2>

       
//          <h5>xname : {name}</h5>
//         <h5>xsall : {sall}</h5>
//         <h5>xage  : {age}</h5>
//         {/* {zol?<h5 className=' badge bg-danger'>xage  : {zol}</h5> :''} */}
//         <button onClick={()=>this.props.delete(id)} className='btn btn-danger w-100 mt-2'>delete</button>
//         <button onClick={()=>this.props.update(this.props.x)} className='btn btn-warning w-100 mt-2'>update</button>

//       </div>
//       </div>
      
//     )
//   }
// }
