"use client";
import Link from "next/link";
import { useState, useEffect } from "react";
import IntroQuestions from "./components/IntroQuestions";
import FloatingHearts from "./components/FloatingHearts";
import BackgroundMusic from "./components/BackgroundMusic";
import PhotoGallery from "./components/PhotoGallery";
import AOS from "aos";
import "aos/dist/aos.css";

export default function Home() {
  const [showMainContent, setShowMainContent] = useState(false);

  useEffect(() => {
    AOS.init({
      duration: 1000,
    });
  }, [showMainContent]); // Re-init AOS when content changes

  if (!showMainContent) {
    return <IntroQuestions onComplete={() => setShowMainContent(true)} />;
  }

  return (
    <>
      <BackgroundMusic />
      <FloatingHearts />
      <div className="container-fluid bgOne center">
        <div className="container w-100">
          <h1 data-aos="fade-up">To my Dear</h1>
          <h1 data-aos="fade-up" data-aos-delay="200">Joelu...</h1>
          <button data-aos="fade-up" data-aos-delay="400">Scroll down</button>
        </div>
      </div>

      <div className="container-fluid firstBg p-lg-5 p-3" id="one">
        <div className="container h-100">
          <div className="row h-100">
            <div className="col-md-6 d-flex justify-content-center">
              <div className="imgBox" data-aos="fade-up">
                <img src="/assets/images/us.png" className="w-75" alt="" />
              </div>
            </div>
            <div className="col-md-6 d-flex align-items-center">
              <h2 className="text-center mt-4 mt-lg-0" data-aos="fade-up">
                To the sweetest man I know...
                I may not not say it enough, but I want you to know that I am so proud of who you are and who you are becoming.
              </h2>
            </div>
          </div>
        </div>
      </div>

      <div className="container-fluid firstBg p-lg-5 p-3">
        <div className="container h-100">
          <div className="row h-100">
            <div className="col-md-6 d-flex justify-content-center">
              <div className="imgBox" data-aos="fade-up">
                <img src="/assets/images/usa.png" className="w-75" alt="" />
              </div>
            </div>
            <div className="col-md-6 d-flex align-items-center">
              <h2 className="text-center mt-4 mt-lg-0" data-aos="fade-up">
                To the calmest man I know besides my appachan,
                I may not say it enough, but I want you to know that I love loving you and I really really like that you love me too.
              </h2>
            </div>
          </div>
        </div>
      </div>

      <div className="container-fluid firstBg p-lg-5 p-3">
        <div className="container h-100">
          <div className="row h-100">
            <div className="col-md-6 d-flex justify-content-center">
              <div className="imgBox" data-aos="fade-up">
                <img src="/assets/images/usb.png" className="w-75" alt="" />
              </div>
            </div>
            <div className="col-md-6 d-flex align-items-center">
              <h2 className="text-center mt-4 mt-lg-0" data-aos="fade-up">
                To the kindest man I know,
                I may not say it enough, but I want you to know that I love talking to you even though most of the time you are the one who is talking and I love when you talk about the future of us together.
              </h2>
            </div>
          </div>
        </div>
      </div>
      <div className="container-fluid firstBg p-lg-5 p-3">
        <div className="container h-100">
          <div className="row h-100">
            <div className="col-md-6 d-flex justify-content-center">
              <div className="imgBox" data-aos="fade-up">
                <img src="/assets/images/usc.png" className="w-75" alt="" />
              </div>
            </div>
            <div className="col-md-6 d-flex align-items-center">
              <h2 className="text-center mt-4 mt-lg-0" data-aos="fade-up">
                To the love of my life,
                I think I have already said this enough but I will say it again and again and again... <br />
                "I love you more than Yesterday".
              </h2>
            </div>
          </div>
        </div>
      </div>
      <PhotoGallery />

      <div className="container-fluid">
        <img src="/assets/images/usd.jpg" className="w-100" alt="" data-aos="zoom-in" />
      </div>

    </>
  );
}
