import React, { useEffect, useState } from 'react'
import axios from 'axios'

const Home = () => {
  const [randomcontent,setrandomcontent]=useState({
    title:"Initial title",
    plot:"Quickly design and customize responsive mobile-first sites with Bootstrap, the world’s most popular front-end open source toolkit, featuring Sass variables and mixins, responsive grid system, extensive prebuilt components, and powerful JavaScript plugins.",
    poster:"https://m.media-amazon.com/images/M/MV5BZjdkOTU3MDktN2IxOS00OGEyLWFmMjktY2FiMmZkNWIyODZiXkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_SX300.jpg"
  })
  const fetchrandom=async()=>{
     const result=await axios.get("https://fooapi.com/api/movies/rand")
     setrandomcontent({
       title:result.data.data.title,
       plot:result.data.data.plot,
       poster:result.data.data.poster
     })
     console.log(result.data)
  }
  useEffect(()=>{
      fetchrandom()
  },[])
  return (
    <>
      <div className="px-4 py-5 my-5 text-center">
        <img className="d-block mx-auto mb-4" src={randomcontent.poster} alt="" width="200" height="200" />
        <h1 className="display-5 fw-bold text-body-emphasis">{randomcontent.title}</h1>
        <div className="col-lg-6 mx-auto">
          <p className="lead mb-4">{randomcontent.plot}</p>
          <div className="d-grid gap-2 d-sm-flex justify-content-sm-center">
            <button type="button" className="btn btn-outline-secondary btn-lg px-4" fdprocessedid="x1amgr" onClick={fetchrandom}>Random</button>
          </div>
        </div>
      </div>
      
    </>
  )
}

export default Home
