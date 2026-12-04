import React, { useEffect, useState } from 'react'
import Svg1 from '../svg/Svg1'
import Svg2 from '../svg/Svg2'
import Svg3 from '../svg/Svg3'
import Svg4 from '../svg/Svg4'

function MoreOptional() {

  return (
    <div className='section1-2-1'>
        <div className='section1-2-2'>
            <div className='tit'>
                <h2 className="tit-h2">More reasons to join</h2>
            </div>
            <div className='collection'>
                <div className="collection1">
                    <div className='collection1-1'>
                        <div className="collection1-1-1">
                            <div className="collection1-1-2">
                                <div className="collection1-1-3">
                                    <div className="collection1-1-4">
                                        <h3 className="coll-h3">Enjoy on your TV</h3>
                                    </div>
                                    <div className="collection1-1-5">
                                        <p className="coll-p">Watch on smart TVs, PlayStation, Xbox, Chromecast, Apple TV, Blu-ray players and more.</p>
                                    </div>
                                    <Svg1/>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className='collection1-2'>
                        <div className="collection1-2-1">
                            <div className="collection1-2-2">
                                <div className="collection1-2-3">
                                    <div className="collection1-2-4">
                                        <h3 className="coll-h3-1">Download your shows to watch offline</h3>
                                    </div>
                                    <div className="collection1-2-5">
                                        <p className="coll-p-1">Save your favourites easily and always have something to watch.</p>
                                    </div>
                                    <Svg2/>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className='collection1-3'>
                        <div className="collection1-3-1">
                            <div className="collection1-3-2">
                                <div className="collection1-3-3">
                                    <div className="collection1-3-4">
                                        <h3 className="coll-h3-2">Watch everywhere</h3>
                                    </div>
                                    <div className="collection1-3-5">
                                        <p className="coll-p-2">Stream unlimited movies and TV shows on your phone, tablet, laptop, and TV.</p>
                                    </div>
                                    <Svg3/>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className='collection1-4'>
                        <div className="collection1-4-1">
                            <div className="collection1-4-2">
                                <div className="collection1-4-3">
                                    <div className="collection1-4-4">
                                        <h3 className="coll-h3-3">Create profiles for kids</h3>
                                    </div>
                                    <div className="collection1-4-5">
                                        <p className="coll-p-3">Send kids on adventures with their favourite characters in a space made just for them — free with your membership.</p>
                                    </div>
                                    <Svg4/>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default MoreOptional