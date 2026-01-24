"use client";

import { hightlightsSlides } from "@/constants";
import { replayImg, playImg, pauseImg } from "@/utils";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { React, useEffect, useRef, useState,} from "react";
import { useWindowSize } from "@/utils/customHooks";



const VideoCarousel = () => {

  const videoRef = useRef([]);
  const videoSpanRef = useRef([]);
  const videoDivRef = useRef([]);

  const [video, setVideo] = useState({
    isEnd: false,
    startPlay: false,
    videoId: 0,
    isLastVideo: false,
    isPlaying: false,
  });

  const [loadedData, setLoadedData] = useState([]);

  const { isEnd, isLastVideo, isPlaying, startPlay, videoId} = video;

  useGSAP(() => {

    gsap.to('#slider', {
      transform: `translateX(${-100 * videoId}%)`, duration: 2, ease: 'power2.inOut'});

    gsap.to('#video', {
      scrollTrigger:{
        trigger: '#video',
        toggleActions: 'restart none none none',
      },
      onComplete: () => {
        setVideo((pre) => ({...pre, startPlay: true, isPlaying: true }) );
      }
    });
  }, {isEnd, videoId});

  // //this to get innerWidth using Nextjs
  // const [windowWidth, setWindowWidth] = useState(0);

  // // added this to get innerWidth using Nextjs
  // useEffect(() => {
  //   const handleWindowResize = () => setWindowWidth(window.innerWidth);
  //   handleWindowResize();

  //   window.addEventListener("resize", handleWindowResize);
  //   return () => window.removeEventListener("resize", handleWindowResize);
  // }, []);

  let {width} = useWindowSize();


  useEffect(() => {
    if (loadedData.lenght > 3) {
      if (!isPlaying) {
        videoRef.current[videoId].pause();
      } else {
        videoRef.current[videoId].play();
      }
    }

  }, [startPlay, isPlaying, videoId, loadedData]);

  const handleLoadedmetadata = (i, e) => setLoadedData((pre) => [...pre, e]);

  useEffect(() => {
    let currentProgress = 0;
    let span = videoSpanRef.current;

    if (span[videoId]) {
      let anim = gsap.to(span[videoId], {
        onUpdate: () => {
          const progress = Math.ceil(anim.progress() * 100);

          if (progress != currentProgress) {
            currentProgress = progress;

            // gsap.to(videoDivRef.current[videoId], {
            //   width: window.innerWidth < 760 ?
            //   '10vw' : window.innerWidth < 1200 ?  '10vw' : '4vw'
            // })

            // // made it this way to account for window.innerwidth
            // gsap.to(videoDivRef.current[videoId], {
            //   width: windowWidth < 760 ?
            //   '10vw' : windowWidth < 1200 ?  '10vw' : '4vw'
            // })

            gsap.to(span[videoId], {
              width: `${currentProgress}%`,
              backgroundColor: 'white',
            });
            gsap.to(videoDivRef.current[videoId], {
              width: width < 760 ? '10vw' : width < 1200 ? '10vw' : '4vw'
            })

          }
        },
        onComplete: () => {
          if (isPlaying) {
            gsap.to(videoDivRef.current[videoId], {
              width: '12px'
            })
            gsap.to(span[videoId], {
              backgroundColor: '#afafaf'
            })
          }
        }
      })

      if (videoId === 0) {
        anim.restart();
      }

      const animUpdate = () => {
        anim.progress(videoRef.current[videoId].currentTime / hightlightsSlides[videoId].videoDuration);
      }
      if (isPlaying) {
        gsap.ticker.add(animUpdate);
      } else {
        gsap.ticker.remove(animUpdate);
      }
    }
  }, [videoId, startPlay]);

  const handleProcess = (type, i) => {
    switch (type) {
      case 'video-end':
        setVideo((pre) => ({...pre, isEnd: true, videoId: i + 1 }));
        break;
      case 'video-last':
        setVideo((pre) => ({...pre, isLastVideo: true }));
        break;
      case 'video-reset':
        setVideo((pre) => ({...pre, isLastVideo: false, videoId: 0 }));
        break;
      case 'play':
        setVideo((pre) => ({...pre, isPlaying: !pre.isPlaying }));
        break;
      case 'pause':
        setVideo((pre) => ({...pre, isPlaying: !pre.isPlaying }));
        break;
      default:
        return video;
    }
  }

  return (
    <>
      <div className="flex items-center">
        {hightlightsSlides.map((item, i) => (
          <div key={item.id} id="slider" className="sm:pr-20 pr-10">
            <div className="video-carousel_container">
              <div className="w-full h-full flex-center rounded-3xl overflow-hidden bg-black">
                <video
                  id="video"
                  playsInline={true}
                  preload="auto"
                  autoPlay
                  muted
                  className={`${item.id === 2 && 'translate-x-44'} pointer-events-none`}
                  ref={(el) => (videoRef.current[i] = el) }
                  onEnded={() =>
                    i !== 3 ? handleProcess('video-end', i) : handleProcess('video-last')}
                  onPlay={() =>
                    setVideo((pre) => ({
                      ...pre, isPlaying: true
                    }) )
                  }
                  onLoadedMetadata={(e) => handleLoadedmetadata(i, e)}
                  >
                    <source src={item.video} type="video/mp4" />
                </video>
              </div>
              <div className="absolute top-12 left-[5%] z-10">
                {item.textLists.map((text, i) => (
                  <p key={i} className="md:text-2xl text-xl font-medium">
                    {text}
                  </p>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="relative flex-center mt-10">
        <div className="flex-center py-5 px-7 bg-gray-700 backdrop-blur rounded-full ">
          {videoRef.current.map((_, i) => (
            <span key={i} ref={(el => (videoDivRef.current[i] = el))}
              className="mx-2 w-3 h-3 rounded-full bg-gray-200 relative cursor-pointer">
                <span className=" absolute h-full w-full rounded-full  " ref={el => (videoSpanRef.current[i] = el)}/>
            </span>
            ))}
        </div>
        <button className="control-btn ">
            <img src={isLastVideo ? replayImg : !isPlaying ? playImg : pauseImg}
            alt={isLastVideo ? 'replay' : !isPlaying ? 'play' : 'pause'}
            onClick={isLastVideo ? () => handleProcess('video-reset') : !isPlaying ? () => handleProcess('play') : () => handleProcess('pause')}
            />
        </button>
      </div>
    </>
  );
}

export default VideoCarousel;