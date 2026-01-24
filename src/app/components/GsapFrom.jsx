'use client';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';


const GsapFrom = () => {
  useGSAP(() => {
    gsap.from('#green-box',
      {
        x: -250, // Start 250 pixels to the left of its current position
        duration: 2, // Animation duration of 2 seconds
        repeat: -1, // Repeat indefinitely
        yoyo: true, // Reverse the animation on every alternate cycle
        rotation: -360, // Rotate -360 degrees in each cycle
        ease: 'power1.inOut' // Easing function for smooth animation
      })
    }, []);
  return (
    <div className='mt-20'>
      Gspa.from Example it comes from x = -250 to x = 0
      <div className='mt-10 mx-20 mb-10 '>
        <div id="green-box" className='w-30 h-30 bg-green-500 rounded-2xl'></div>
      </div>
    </div>
  );
}

export default GsapFrom;