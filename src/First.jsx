import React from 'react'
import Main2 from './main/Main2'
import Main1 from './main/Main1'

function First() {
  return (
    <div className='main1'>
        <div className="main2">
            <div className="main2-1">
                <div className='main2-1-1'></div>
                <div className="main2-1-2"></div>
            </div>
            <Main1/>
            <Main2/>
        </div>
    </div>
  )
}


export default First