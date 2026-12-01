import React, { useEffect, useState } from "react";

function FirstTop5() {

    const[images,setImages] = useState([]);

    useEffect(()=>{
        fetch("http://localhost:3001/images1")
        .then((respons)=> respons.json())
        .then((data)=> setImages(data))
        .catch((err)=> console.log(err))
    },[])

  return (
    <div className="first-top-5">
      <div className="first-top-5-1">
        <div className="first-top-5-2">
          <ul className="first-top-5-ul">
            {images.map((img)=>{
                return(
                    <li key={img.id} className="first-li">
                        <button className="first-but">
                            <div className="top5-img">
                                <div className="top5-img1"></div>
                                <span className="top5-span-img">
                                    <img className="top5-span-img" src={img.image} alt="img" />
                                </span>
                                {img.name}
                            </div>
                            <span className="top5-num">
                                <span className="top5-num1">
                                    <span className="top5-num1-1">{img.number}</span>
                                    <span className="top5-num1-2">{img.number}</span>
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
  );
}

export default FirstTop5;
