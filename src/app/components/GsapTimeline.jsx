'use client';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';

const GsapTimeline = () => {
  const tl = gsap.timeline({ repeat: -1, yoyo: true, duration: 1, ease: 'power1.inOut' });

  useGSAP(() => {
    tl.to('#yellow-box',
      { x: 250, rotation: 180, borderRadius: '100%', duration: 2, ease: 'back.inOut' },
    );
    tl.to('#yellow-box',
      { x: 500, rotation: 0, borderRadius: '12px', duration: 2, ease: 'power2.inOut' }
    );
    tl.to('#yellow-box',
      { y: 100, rotation: -180, borderRadius: '100%', duration: 2, ease: 'power1.inOut' }
    );
  }, []);

  // useGSAP(() => {
  //   tl.from('#yellow-box',
  //     { x: 0, rotation: 0, borderRadius: '12px', duration: 2, ease: 'back.inOut' }
  //   );
  // })

  return (
    <div>
      Enter
      <div>
        <button onClick={() => {
          if (tl.paused()) {
            tl.play();
          } else {
            tl.pause();
          }
          }
        } className='mt-10 ml-20 px-4 py-2 bg-gray-300 rounded-lg hover:bg-gray-400'>
          Play/pause Timeline
        </button>
      </div>
      <div className='mt-20 mx-20 mb-20'>
        <div id="yellow-box" className='w-30 h-30 bg-yellow-500 rounded-2xl'></div>
      </div>
    </div>
  );
}

export default GsapTimeline;