import React, { useState, useEffect } from 'react';
import axios from 'axios';
import logor from '../../imges/title-image-1.webp';
export default function Home() {



  let [trending, setTrending] = useState([]);
  let [trendingtv, setTrendingtv] = useState([]);
  let [trendingpepole, settrendingpepole] = useState([]);

  let [searchTerm, setSearchTerm] = useState('');
  let imgpaky= `https://image.tmdb.org/t/p/w500`;


  async function getTrending(xmedia , callx) {
      let { data } = await axios.get(`https://api.themoviedb.org/3/trending/${xmedia}/week?api_key=f1aca93e54807386df3f6972a5c33b50`);
      callx(data.results.slice(0,16));
    
  }

  useEffect(() => {
    getTrending('movie' , setTrending);
    getTrending('tv' ,setTrendingtv);
    getTrending('person' ,settrendingpepole);

  }, []);



  let trendingilter = trending.filter(i => 
    i.title.toLowerCase().includes(searchTerm.toLowerCase())
  );


  return (
    <div>
<section  class=" z-3 my1 ">



<main id="home" class="py-5 mt-5 container-lg vh-100"><h5 class="pb-2 intro">Hello!</h5><h1 class="fontt pb-2">Koxe Movies </h1>
<h2 class="pb-2">Our movies and TV series are trending globally this week</h2>
<p class="w-75 pe-0 pe-lg-5 pb-2">Lorem ipsum dolor sit amet consectetur adipisicing elit. Veniam sint ex quis fugit architecto laboriosam nam culpa minus, quo optio alias libero, possimus aliquid facere omnis voluptatum magni delectus. Sed!</p>

<button className=' btnwotch'>wotch now</button>

</main>

</section>

     
    <div className=' vh-100'>
      
<img className=' w-100  vh-100 my' src={logor} alt="" />
    </div>




   
      <input type="text"  className=" serch  serche form-control  z-3 position-absolute  w-25  my-1" placeholder="Search for a movie..."
    
    value={searchTerm} 
    onChange={(e) => setSearchTerm(e.target.value)}  />
    <div className=' row  py-4 marghome'>
     
     
    <div  className='koko col-md-4'>
    {/* <input type="text"  className="   form-control  z-3 position-absolute  w-25  my-1" placeholder="Search for a movie..."
   
          value={searchTerm} 
          onChange={(e) => setSearchTerm(e.target.value)}  /> */}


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

    {trendingilter.map((movie, i) => (
      <div key={i} className='col-md-2'>
        <div className='movie '>
          <img  className='w-100 border border-inf border-info ' src={imgpaky+movie.poster_path} alt={movie.title} />
          <h3 className='h5 my-3 text-center '>{movie.title}</h3>
        </div>
      </div>
    ))}
  </div>

  <div className=' row  py-4 my-5'>
     
     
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
 
     {trendingtv.map((movie, i) => (
       <div key={i} className='col-md-2'>
         <div className='movie '>
           <img  className='w-100 border border-inf border-info ' src={imgpaky+movie.poster_path} alt={movie.name} />
           <h3 className='h5 my-3 text-center '>{movie.name}</h3>
         </div>
       </div>
     ))}
   </div>


{/* ///////////////// */}
<div className=' row  py-4 my-5'>
     
     
     <div className=' col-md-4'>
     {/* <input type="text"  className="   form-control  z-3 position-absolute  w-25  my-1" placeholder="Search for a movie..."
    
           value={searchTerm} 
           onChange={(e) => setSearchTerm(e.target.value)}  /> */}
 
 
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
 
     {trendingpepole.map((movie, i) => (
       <div key={i} className='col-md-2'>
         <div className='movie '>
           <img  className='w-100 border border-inf border-info ' src={imgpaky+movie.profile_path} alt={movie.name} />
           <h3 className='h5 my-3 text-center '>{movie.name}</h3>
         </div>
       </div>
     ))}
   </div>


   </div>


  );
}





























































//////////////////////////////////////


// import React, { useState, useEffect } from 'react';
// import axios from 'axios';

// export default function Home() {
//   let [trending, setTrending] = useState([]);
//   let [searchTerm, setSearchTerm] = useState(''); // حالة لتخزين مصطلح البحث
//   let imgpaky = `https://image.tmdb.org/t/p/w500`;

//   async function getTrending() {
//     let { data } = await axios.get(`https://api.themoviedb.org/3/trending/movie/day?api_key=f1aca93e54807386df3f6972a5c33b50`);
//     setTrending(data.results.slice(0, 25));
//   }

//   useEffect(() => { getTrending(); }, []);

//   let filteredMovies = trending.filter(movie => 
//     movie.title.toLowerCase().includes(searchTerm.toLowerCase())
//   );

//   return (
//     <div className='row py-4'>
//       <div className='col-md-4'>
//         <br />
//         <div className='brod w-25'></div>
//         <br />
//         <h2>Trending Movies
//           <br />
//           To Watch <br />
//           Right Now 
//         </h2>
//         <br />
//         <p className='text-muted'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ut, eligendi</p><br />
//         <div className='brod w-100'></div>
//         <br />

//         {/* مدخل للبحث */}
//         <input type="text" className="form-control" placeholder="Search for a movie..." 
//           value={searchTerm} 
//           onChange={(e) => setSearchTerm(e.target.value)} 
//         />
//       </div>
      
//       {filteredMovies.map((movie, i) => (
//         <div key={i} className='col-md-2'>
//           <div className='movie'>
//             <img className='w-100 border border-info' src={imgpaky + movie.poster_path} alt={movie.title} />
//             <h3 className='h5 my-3 text-center'>{movie.title}</h3>
//           </div>
//         </div>
//       ))}
//     </div>
//   );
// }
































// import React from 'react'
// import axios from 'axios'
// import { useState  } from 'react'
// import { useEffect } from 'react';

// export default function Home() {

// let [trending, settrending] = useState();
                   
// async function gettrndeng() {
//   let {data}= await axios.get(`https://api.themoviedb.org/3/trending/movie/week?api_key=f1aca93e54807386df3f6972a5c33b50`)
//   // console.log(data)
//   settrending(data.results)

// }



// useEffect(() => gettrndeng(), []);



//   return (
//     <div>
//        {trending.map((movie,i)=> <div key={i} className='col-md-2'>
//         <div className=' movie'>
//           <h3>{movie.title}</h3>
//         </div>
//        </div> )}

//     </div>
//   )
// }
