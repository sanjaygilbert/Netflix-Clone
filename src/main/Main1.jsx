import React from 'react'

function Main1() {
  return (
    <div className="main2-2">
        <div className="main2-2-1">
            <div className='main2-2-2'>
                <div className="header">
                    <div className="header1">
                        <div className="header1-1">
                            <span className='header-span'>
                                <img className='logo' src="src\assets\netflixtext.svg" alt="" />
                            </span>
                        </div>
                    </div>
                    <div className="header2">
                        <div className="header2-1">
                            <div className="header2-2">
                                <div className='header2-2-1'>
                                    <span className='header-span-1'>
                                        {/* <label htmlFor=""></label> */}
                                        <div className="lang">
                                            <div className="lang1">
                                                <div className="lang-img">
                                                    <span className='span-img'></span>
                                                </div>
                                                <select name="LanguageSelect" id="selectlang">
                                                    <option lang="en" label="English" value="en-IN" selected="">English</option>
                                                    <option value="hi-IN">हिन्दी</option>
                                                </select>
                                                <div className="lang-down"></div>
                                            </div>
                                        </div>
                                    </span>
                                </div>
                                <div className='header2-2-2'>
                                    <a href="" className='sign'>Sign In</a>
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

export default Main1