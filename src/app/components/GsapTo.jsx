'use client';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';


const GsapTo = () => {
  useGSAP(() => {
    gsap.to('#blue-box',
      {
        x: 250, // Move 250 pixels to the right from its current position (that is position zero, its actuall position)
        duration: 2, // Animation duration of 2 seconds
        repeat: -1, // Repeat indefinitely
        yoyo: true, // Reverse the animation on every alternate cycle
        rotation: 360, // Rotate 360 degrees in each cycle
        ease: 'power1.inOut' // Easing function for smooth animation
      })
  }, []);
  return (
    <div>
      Gsap.To Example it goes to x = 250 from x = 0
      <div className='mt-10 mx-20 mb-10 '>
        <div id="blue-box" className='w-30 h-30 bg-blue-500 rounded-2xl'></div>
      </div>
    </div>
  );
}

export default GsapTo;