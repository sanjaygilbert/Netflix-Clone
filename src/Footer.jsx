import React, { useEffect, useState } from 'react'

function Footer() {

    const[link, setLink] = useState([]);

    useEffect(()=>{
        fetch("http://localhost:3001/info")
        .then((res)=>res.json())
        .then((data)=> setLink(data))
        .catch((err)=>{
            console.log(err)
        })
    },[]);

  return (
    <>
    <div className='contact'>
        <p>
            <span id="call">Questions? Call  
                <a href="tel:000-800-919-1743"> 000-800-919-1743</a>
            </span>
        </p>
    </div>
    <div className='info-section'>
        <div className="info-section-1">
            <ul className='info-ul'>
                {link.map((list)=>{
                    return(
                        <li className='info-li' key={list.id}>
                            <a className='info-a' href={list.link}>{list.name}</a>
                        </li>
                    )
                })}
            </ul>
        </div>
    </div>
    <div className='language-section-1'>
        {/* <label className='language-label-1' htmlFor="">Select Language</label> */}
        <div className='language-selection-2'>
            <span></span>
            <div className='language-selection-2-1'>
                <div className="language-img">
                    <span className='language-span-img'>
                        <img src="https://occ.a.nflxso.net/dnmt/api/v6/jXBzyCe8ipOg2XQkxoKMq9wr74g/AAAAAYbyerms2YYQLRVKsG8fznBhnEABsAqTHGuttLSG4Mr3khB3xntptF6WWxZxG6lMJoT5_pUg7qPGWi2m-t-709AyNhJkMzLhaiRbQkMzbd2q0QIXDYVDuIyQghng9sE536lIcnZvGPUZR3NhmdeIB4_lE5ln2A.svg" alt="svg" />
                    </span>
                </div>
                <select name="LanguageSelect" id="selectlanguage">
                    <option selected>English</option>
                    <option >हिन्दी</option>
                </select>
                <div className="language-down"></div>
            </div>
        </div>
    </div>
    <div className='country'>
        <p>Netflix India</p>
    </div>
    <div className='captcha'>
        <span className='captcha-span'>
            <p className='captcha-p'>
                <span className='captcha-span-2'>This page is protected by Google reCAPTCHA to ensure you're not a bot.</span>
            </p>
        </span>
    </div>
    </>
  )
}

export default Footer