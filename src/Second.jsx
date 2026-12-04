import React from "react";
import FirstTop5 from "./top10/FirstTop5";
import First_2Top5 from "./top10/First_2Top5";
import MoreOptional from "./Container1/MoreOptional";
import Questions from "./Container1/Questions";
import Footer from "./Footer";

function Second() {
  return (
    <div className="second">
      <div className="second1">
        <div className="top-10">
          <div className="trending">
            <h2 className="trending1">Trending Now</h2>
          </div>
          <FirstTop5 />
          <First_2Top5 />
        </div>
        <div className="second1-2">
          <MoreOptional />
        </div>
        <div className="second1-3">
          <Questions />
        </div>
        <div className="second1-4">
          <div className="second1-4-1">
            <div className="aassdd">
              <form className="form2" action="">
                <h3 className="he3-1">
                  Ready to watch? Enter your email to create or restart your
                  membership.
                </h3>
                <div className="sett">
                  <div className="sett1">
                    <label className="lable2" htmlFor="">
                      Email address
                    </label>
                    <div className="sett2">
                      <input
                        type="email"
                        name="email"
                        className="email2"
                        id=""
                      />
                      <div className="sett2-1"></div>
                    </div>
                    <div className="email is require"></div>
                  </div>
                  <button className="btn btn-solid theme-danger">
                    Get Started
                    <div className="btn1">
                      <svg
                        viewBox="0 0 24 24"
                        width="24"
                        height="24"
                        data-icon="ChevronRightMedium"
                        data-icon-id="_r_4_"
                        aria-hidden="true"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        role="img"
                      >
                        <path
                          fill="currentColor"
                          fillRule="evenodd"
                          d="m15.586 12-7.293 7.293 1.414 1.414 8-8a1 1 0 0 0 0-1.414l-8-8-1.414 1.414z"
                          clipRule="evenodd"
                        ></path>
                      </svg>
                    </div>
                  </button>
                </div>
              </form>
            </div>
          </div>
          <div className="second1-4-2"></div>
        </div>
        <div className="second1-5">
          <div className="second1-5-1">
            <footer className="footer">
              <Footer/>
            </footer>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Second;
