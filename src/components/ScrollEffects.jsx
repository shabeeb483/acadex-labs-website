import { useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
gsap.registerPlugin(ScrollTrigger)
export function ScrollEffects(){
 useEffect(()=>{
  const ctx=gsap.context(()=>{
   gsap.utils.toArray('.section-heading, .service-card, .project-card, .value-card, .mission-grid > div, .service-row, .portfolio-card').forEach((el)=>{
    gsap.fromTo(el,{y:28,opacity:0},{y:0,opacity:1,duration:.75,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 88%',once:true}})
   })
  })
  return ()=>ctx.revert()
 },[])
 return null
}
