'use client';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';

const GsapStagger = () => {
  useGSAP(() => {
    gsap.to('.red-box',
      {
        y: -100,
        duration: 1,
        repeat: -1,
        yoyo: true,
        ease: 'power1.inOut',
        borderRadius: '100%',
        //  stagger: 0.2,
        stagger: {
          amount: 1.5,
          each: 0.2,
          from: 'center',
          grid: 'auto',
          ease: 'power1.inOut',
          grid: [2, 1],
        }
      })
  }, []);
  return (
    <div>
      Enter
      <div className=' flex row'>
        <div className='red-box w-20 h-20 mx-4 my-4 bg-amber-200 rounded-2xl '></div>
        <div className='red-box w-20 h-20 mx-4 my-4 bg-amber-400 rounded-2xl '></div>
        <div className='red-box w-20 h-20 mx-4 my-4 bg-amber-600 rounded-2xl '></div>
        <div className='red-box w-20 h-20 mx-4 my-4 bg-amber-800 rounded-2xl '></div>
        <div className='red-box w-20 h-20 mx-4 my-4 bg-amber-950 rounded-2xl '></div>
      </div>
    </div>
  );
}

export default GsapStagger;