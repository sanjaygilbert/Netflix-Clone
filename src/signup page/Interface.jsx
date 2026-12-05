import React from "react";

function Interface() {
  return (
    <div className="form1-6">
      <div className="process">
        <div className="process1">
          <div className="process2">
            <div className="process2-1">
              <h1>Enter your info to sign in</h1>
            </div>
            <div className="process2-2">
              <h2>Or get started with a new account.</h2>
            </div>
          </div>
        </div>
      </div>
      <div className="email-page">
        <div className="email-page1">
          <div className="email-page2">
            <div className="email-page2-1">
              <div className="email-page2-1-1">
                <div className="email-page2-1-2">
                  <div className="enter-email1">
                    <div className="enter-email1-1">
                      <div className="enter-email1-2">
                        <label htmlFor="">Email or mobile number</label>
                        <div className="enter-value">
                          <input className="enter-input" type="text" />
                          <div className="enter-value-1"></div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="enter-email2"></div>
                </div>
              </div>
            </div>
            <div className="email-page2-2">
              <button className="continue">Continue</button>
            </div>
          </div>
        </div>
      </div>
      <div className="help-section">
        <div className="help-section-1">
          <div className="help-section-2">
            <div className="help-cender-1">
              <div className="help-cender-1-1">
                <div className="help-cender-1-2">
                  <div className="help-cender-1-3">
                    <button className="help-button">
                      <div className="help-button1">
                        <div className="help-button2">
                          <div className="help-button2-1">
                            <p>Get Help</p>
                          </div>
                          <div className="help-button2-2">
                            <div className="help-button2-2-1">
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="16"
                                height="16"
                                fill="none"
                                viewBox="0 0 16 16"
                                className="svg"
                              >
                                <path
                                  fill="currentColor"
                                  fillRule="evenodd"
                                  d="m7.999 10.437 5.468-5.468 1.06 1.06-5.998 6a.75.75 0 0 1-1.06 0l-6-6L2.53 4.97z"
                                  clipRule="evenodd"
                                ></path>
                              </svg>
                            </div>
                          </div>
                        </div>
                      </div>
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <div className="help-cender-2"></div>
          </div>
        </div>
      </div>
      <div className="text-line">
        <p>This page is protected by Google reCAPTCHA to ensure you're not a bot.</p>
      </div>
    </div>
  );
}

export default Interface;
