import React from 'react'
import FirstTop5 from './top10/FirstTop5'
import First_2Top5 from './top10/First_2Top5'
import MoreOptional from './Container1/MoreOptional'

function Second() {
  return (
    <div className='second'>
      <div className="second1">
        <div className="top-10">
          <div className='trending'>
            <h2 className="trending1">Trending Now</h2>
          </div>
          <FirstTop5/>
          <First_2Top5/>
        </div>
        <div className="second1-2">
          <MoreOptional/>
        </div>
        <div className="second1-3"></div>
        <div className="second1-4"></div>
        <div className="second1-5"></div>
      </div>
    </div>
  )
}

export default Second