import React from "react";

function Questions() {

  return (
    <div className="question-section">
      <div className="question-section-header">
        <h2 className="question-section-header-h2">
          {" "}
          Frequently Asked Questions
        </h2>
      </div>
      <div className="question-section-content">
        <div className="question-item">
          <div className="question-item-1">
            <ul className="question-list">
              <li className="question-li">
                <h3 className="question-h3">
                  <button className="question-button">
                    What is Netflix?
                    <span></span>
                  </button>
                </h3>
                <div className="ans">
                  <span className="ans-span">
                    Netflix is a streaming service that offers a wide variety of award-winning TV shows, movies, anime, documentaries and more – on thousands of internet-connected devices.
                    <br />
                    You can watch as much as you want, whenever you want, without a single ad – all for one low monthly price. There's always something new to discover, and new TV shows and movies are added every week!
                  </span>
                </div>
              </li>
            </ul>
            <ul className="question-list-1">
              <li className="question-li-1">
                <h3 className="question-h3-1">
                  <button className="question-button-1">
                    How much does Netflix cost?
                    <span></span>
                  </button>
                </h3>
                <div className="ans-1">
                  <span className="ans-span-1">
                    Watch Netflix on your smartphone, tablet, Smart TV, laptop, or streaming device, all for one fixed monthly fee. Plans range from ₹149 to ₹649/month.
                  </span>
                </div>
              </li>
            </ul>
            <ul className="question-list-2">
              <li className="question-li-2">
                <h3 className="question-h3-2">
                  <button className="question-button-2">
                    Where can I watch?
                    <span></span>
                  </button>
                </h3>
                <div className="ans-2">
                  <span className="ans-span-2">
                    Watch anywhere, anytime. Sign in with your Netflix account to watch instantly on the web at netflix.com from your personal computer or on any internet-connected device that offers the Netflix app, including smart TVs, smartphones, tablets, streaming media players and game consoles.
                    <br />
                    You can also download your favourite shows with the iOS, Android, or Windows 10 app. Use downloads to watch while you're on the go and without an internet connection. Take Netflix with you anywhere.
                  </span>
                </div>
              </li>
            </ul>
            <ul className="question-list-3">
              <li className="question-li-3">
                <h3 className="question-h3-3">
                  <button className="question-button-3">
                    How do I cancel?
                    <span></span>
                  </button>
                </h3>
                <div className="ans-3">
                  <span className="ans-span-3">
                    Netflix is flexible. There are no pesky contracts and no commitments. You can easily cancel your account online in two clicks. There are no cancellation fees – start or stop your account anytime.
                  </span>
                </div>
              </li>
            </ul>
            <ul className="question-list-4">
              <li className="question-li-4">
                <h3 className="question-h3-4">
                  <button className="question-button-4">
                    What can I watch on Netflix?
                    <span></span>
                  </button>
                </h3>
                <div className="ans-4">
                  <span className="ans-span-4">
                    Netflix has an extensive library of feature films, documentaries, shows, anime, award-winning Netflix originals, and more. Watch as much as you want, anytime you want.
                  </span>
                </div>
              </li>
            </ul>
            <ul className="question-list-5">
              <li className="question-li-5">
                <h3 className="question-h3-5">
                  <button className="question-button-5">
                    Is Netflix good for kids?
                    <span></span>
                  </button>
                </h3>
                <div className="ans-5">
                  <span className="ans-span-5">
                    The Netflix Kids experience is included in your membership to give parents control while kids enjoy family-friendly TV shows and films in their own space.
                    <br />
                    Kids profiles come with PIN-protected parental controls that let you restrict the maturity rating of content kids can watch and block specific titles you don’t want kids to see.
                  </span>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Questions;
