import React, { useEffect, useState } from "react";
import "../signup page/signup.css";
import { Link } from "react-router-dom";
import Interface from "./Interface";

function Signup() {
  const [link, setLink] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3001/in-fo")
      .then((res) => res.json())
      .then((data) => setLink(data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className="appMoundPoint">
      {/* <Link to='/'><img src="src\assets\netflixtext.svg" alt="name" /></Link> */}
      {/* <link rel="preload" as="font" crossorigin="anonymous" href="https://occ.a.nflxso.net/genc/hawkins/6.1.1/consumer/font/netflix-sans-core-variable-full.woff2" type="font/woff2"></link> */}
      {/* <link rel="preload" as="font" crossorigin="anonymous" href="https://occ.a.nflxso.net/genc/hawkins/6.1.1/consumer/font/netflix-sans-mono-variable-full.woff2" type="font/woff2"></link> */}
      <div>
        <div className="frond">
          <div className="navbar">
            <header className="navbar-header">
              <div className="navbar-name">
                <div className="navbar-title">
                  <div className="navbar-title-1">
                    <Link to="/" className="link-name">
                      <img
                        className="navbar-img"
                        src="src\assets\netflixtext.svg"
                        alt="name"
                      />
                    </Link>
                  </div>
                </div>
              </div>
            </header>
          </div>
          <div className="content-area">
            <div className="content1">
              <form className="content-form" action="">
                <div className="form1">
                  <div className="form1-1">
                    <div className="form1-2">
                      <div className="form1-3">
                        <div className="forn1-4">
                          <div className="form1-5">
                            <Interface />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </form>
            </div>
          </div>
          <div className="footer-area">
            <div className="footer-area1">
              <footer className="footer1">
                <div className="footer-page">
                  <div className="contact-info">
                    <span className="contact-span">
                      <span className="contact-span1">
                        Questions? Call
                        <a href="tel:000-800-919-1743">
                          000-800-919-1743 (Toll-Free)
                        </a>
                      </span>
                    </span>
                  </div>
                  <ul className="footer-links">
                    {link.map((list) => {
                      return (
                        <li className="footer-li" key={list.id}>
                          <a href={list.link}>{list.name}</a>
                        </li>
                      );
                    })}
                  </ul>
                  <div className="signup-language">
                    {/* <label className='language-label-1' htmlFor="">Select Language</label> */}
                    <div className="signup-language1">
                      <span></span>
                      <div className="signup-language2">
                        <div className="language-img">
                          <span className="language-span-img">
                            {/* <img
                              src="https://occ.a.nflxso.net/dnmt/api/v6/jXBzyCe8ipOg2XQkxoKMq9wr74g/AAAAAYbyerms2YYQLRVKsG8fznBhnEABsAqTHGuttLSG4Mr3khB3xntptF6WWxZxG6lMJoT5_pUg7qPGWi2m-t-709AyNhJkMzLhaiRbQkMzbd2q0QIXDYVDuIyQghng9sE536lIcnZvGPUZR3NhmdeIB4_lE5ln2A.svg"
                              alt="svg"
                            /> */}
                          </span>
                        </div>
                        <select name="LanguageSelect" id="selectlanguage1">
                          <option selected>English</option>
                          <option>हिन्दी</option>
                        </select>
                        <div className="language-down1"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </footer>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Signup;
