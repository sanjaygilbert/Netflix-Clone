import React, { useEffect, useState } from 'react'

function MoreOptional() {

    const[lists,setLists] = useState([]);

    useEffect(()=>{
        fetch("http://localhost:3001/collection")
        .then((res)=> res.json())
        .then((data)=> setLists(data))
        .catch((err)=> console.log(err))
    },[]);

  return (
    <div className='section1-2-1'>
        <div className='section1-2-2'>
            <div className='tit'>
                <h2 class="tit-h2">More reasons to join</h2>
            </div>
            <div className='collection'>
                <div className="collection1">
                    {lists.map((list)=>{
                        return(
                            <div className='collection1-1' key={list.id}>
                                <div className='collection1-2'>
                                    <div className='collection1-3'>
                                        <div className="collection1-4">
                                            <div className="collection1-4-1">
                                                <h3 className='coll-h3'>{list.head3}</h3>
                                            </div>
                                            <div className="collection1-4-2"></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )
                    })}
                </div>
            </div>
        </div>
    </div>
  )
}

export default MoreOptional