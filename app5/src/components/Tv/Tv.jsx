import React, { useState, useEffect } from 'react';
import axios from 'axios';

export default function Tv() {
  let [trending, setTrending] = useState([]);
  let imgpaky= `https://image.tmdb.org/t/p/w500`;


  async function getTrending() {
      let { data } = await axios.get(`https://api.themoviedb.org/3/trending/tv/day?api_key=f1aca93e54807386df3f6972a5c33b50`);
      setTrending(data.results.slice(0,20));
    
  }


  useEffect(() => {getTrending()}, []);

  return (
    <div className=' row  py-4 marghome'>
      <div className=' col-md-4'>
        <br />
        <div className='brod w-25'> </div>
        <br />
        <h2>Trending Tv Today
       
        <br />
        To Watch <br />
       
        Right Now 
        </h2>
        <br />
        <p className='  text-muted'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ut, eligendi</p><br />
        <div className='brod w-100'> </div>
<br />

      </div>
      {trending.map((tv, i) => (
        <div key={i} className='col-md-2'>
          <div className='tv'>
            <img  className='w-100' src={imgpaky+tv.poster_path} alt={tv.name} />
            <h3 className='h5 my-3'>{tv.name}</h3>
          </div>
        </div>
      ))}
    </div>
  );
}




























// import React, { Component } from 'react'
// import Child from '../Movies/Child'
// import Hook from '../Notfound/Hook';
// // import Item from '../../Item/Item'
// export default class Parent extends Component {

//     state={
//       // info:{name1:"beshoy"},
//       x:[
//        { id:0, name:"roshdy",sall:"2000",age:"20",zol:true},
//        { id:1, name:"roshdy",sall:"2000",age:"20",zol:false},
//        { id:2,name:"roshdy",sall:"2000",age:"20",zol:true},
//        { id:3,name:"roshdy",sall:"2000",age:"20",zol:false},
//        { id:4,name:"roshdy",sall:"2000",age:"20",zol:true},
//        { id:5,name:"roshdy",sall:"2000",age:"20",zol:true},
//        { id:6,name:"roshdy",sall:"2000",age:"20",zol:true},
//        { id:7,name:"roshdy",sall:"2000",age:"20",zol:true}
//       ]


//     }
//     delete = (id)=>{


//       let x=this.state.x;
//       x =x.filter((i)=> i.id !==id)
//       this.setState({x:x})
//       // console.log(id)
//     }

//     update =(ayhaga)=>{

//       let x=this.state.x;
//       let xindex =x.indexOf(ayhaga)
//       x[xindex].sall++;
//       this.setState({x})
//       // console.log(x)
//     }


//   render() {
//     return (
//       <div className=' row'>
//         <h2>Parent</h2>
//         {/* <Hook name1={this.state.info}/> */}
//         {this.state.x.map((i,index)=>
//         <Child key={index} x={i} 
       
//         delete={this.delete}
//         update={this.update}
//         />
        
        
//         )}



// {/* 
//         {
//           <Child delete={this.delete}/> 
//         } */}


//         {/* <Item/> */}
//         {/* <Child x={this.state} /> */}
//       </div>
//     )
//   }
// }
