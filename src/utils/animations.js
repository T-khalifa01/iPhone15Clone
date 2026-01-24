import gsap from "gsap"
import { ScrollTrigger } from "gsap/all"
gsap.registerPlugin(ScrollTrigger)

export const animateWithGsap = (target, animationProps, scroolprops) => {
  gsap.to(
    target, {
    ...animationProps,
    scrollTrigger : {
      trigger: target,
      toggleActions: ' restart reverse restart reverse',
      start: 'top 85%',
      ...scroolprops
    }
  })
}

export const animateWithGsapTimeline = (timeline, rotationRef, rotationState, rotationStateX, firstTarget, secondTarget, animationProps) => {
  timeline.to(rotationRef.current.rotation, {
    y: rotationState,
    x: rotationStateX,
    duration: 1,
    ease: 'power2.inOut'
  })

  timeline.to(firstTarget, {...animationProps, ease: "Power2.inOut"},'<' );

  timeline.to(secondTarget, {...animationProps, ease: "Power2.inOut"},'<' );
}