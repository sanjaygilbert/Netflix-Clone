import React, { useEffect, useState } from 'react'

function First_2Top5() {

  const[images2,setImages2] = useState([]);
  
      useEffect(()=>{
          fetch("http://localhost:3001/image2")
          .then((respons)=> respons.json())
          .then((data)=> setImages2(data))
          .catch((err)=> console.log(err))
      },[])

  return (
    <div className="first-top-5">
      <div className="first-top-5-1">
        <div className="first-top-5-2">
          <ul className="first-top-5-ul">
            {images2.map((img2)=>{
                return(
                    <li key={img2.id} className="first-li">
                        <button className="first-but">
                            <div className="top5-img">
                                <div className="top5-img1"></div>
                                <span className="top5-span-img">
                                    <img className="top5-span-img" src={img2.image} alt="img" />
                                </span>
                                {img2.name}
                            </div>
                            <span className="top5-num">
                                <span className="top5-num1">
                                    <span className="top5-num1-1">{img2.number}</span>
                                    <span className="top5-num1-2">{img2.number}</span>
                                </span>
                            </span>
                        </button>
                    </li>
                )
            })}
          </ul>
        </div>
      </div>
    </div>
  )
}

export default First_2Top5