'use client';
import React, {useState, useEffect, useRef} from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { heroVideo, smallHeroVideo } from "../../utils";
import { handleResize, useWindowSize } from "@/utils/customHooks";



const Hero = () => {

  // const [videoSrc, setVideoSrc] = useState(null);
  // const container = useRef(null);

  // useGSAP(() => {
  //   gsap.to('#hero', {opacity: 1, delay: 1.5, })
  //   gsap.to('#cta', {opacity: 1, y: -50, delay: 1.5,})
  // }, {scope: container});

  // useEffect(() => {
  //   const handleVideoSrcSet = () => {
  //     if (window.innerWidth < 768) {
  //       setVideoSrc(smallHeroVideo);
  //     } else {
  //       setVideoSrc(heroVideo);
  //     }
  //   };

  //   handleVideoSrcSet();

  //   window.addEventListener("resize", handleVideoSrcSet);

  //   return () => {
  //     window.removeEventListener("resize", handleVideoSrcSet);
  //   };
  // },[] );

  // if (!videoSrc) {
  //   return null ; // set a loading state or placeholder later
  // }

  // //this to get innerWidth using Nextjs
  // const [windowWidth, setWindowWidth] = useState(0);
  // // const [videoSrc, setVideoSrc] = useState(window.innerWidth < 768 ? smallHeroVideo : heroVideo);
  // const [videoSrc, setVideoSrc] = useState(windowWidth < 768 ? smallHeroVideo : heroVideo);
  // // const container = useRef(null);

  // // added this to get innerWidth using Nextjs
  // useEffect(() => {
  //   const handleWindowResize = () => setWindowWidth(window.innerWidth);
  //   handleWindowResize();

  //   window.addEventListener("resize", handleWindowResize);
  //   return () => window.removeEventListener("resize", handleWindowResize);
  // }, []);

  // const handleVideoSrcSet = () => {
  //   if (windowWidth < 768) {
  //   // if (window.innerWidth < 768) {
  //     setVideoSrc(smallHeroVideo);
  //   } else {
  //     setVideoSrc(heroVideo);
  //   }
  // };

  // useEffect(() => {
    

  //   // handleVideoSrcSet();

  //   window.addEventListener("resize", handleVideoSrcSet);

  //   return () => {
  //     window.removeEventListener("resize", handleVideoSrcSet);
  //   };
  // },[] );

  // if (!videoSrc) {
  //   return null ; // set a loading state or placeholder later
  // }
  const {width} = useWindowSize();

  // const handleVideoSrcSet = () => {
  //   if (width < 768) {
  //     setVideoSrc(smallHeroVideo);
  //   } else {
  //     setVideoSrc(heroVideo);
  //   }
  // };

  // let videoSrc = (width < 768 ) ? heroVideo : smallHeroVideo ;
  // console.log(width)

  useGSAP(() => {
    gsap.to('#hero', {opacity: 1, delay: 2, })
    gsap.to('#cta', {opacity: 1, y: -50, delay: 2,})
  }, []);

  
  return (
    <section className="w-full nav-height bg-black relative ">
      <div className="h-5/6 w-full flex-center flex-col ">
        <p id="hero" className="hero-title ">ipone 15 Pro</p>
        <div className="md:w-10/12 w-9/12 ">
          <video autoPlay muted playsInline className="pointer-events-none " >
            <source src={heroVideo} type="video/mp4" />
          </video>
        </div>
      </div>

      <div id="cta" className="flex flex-col items-center opacity-0 translate-y-20 ">
        <a href="#highlights" className="btn">{(width < 768 ) ? 'Buy' : 'BUY'}</a>
        <p className="font-normal text-xl  ">From $199/month or $999</p>
      </div>
    </section>
  );
}

export default Hero;