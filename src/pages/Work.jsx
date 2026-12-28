import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { projects } from '../data'
import { SectionHeading } from '../components/SectionHeading'
import { useEffect } from 'react'
import { api } from '../lib/api'
const filters=['All','Websites','AI & ML','Occasions','Student Projects']
export function Work() {
 const [filter,setFilter]=useState('All')
 const [managed,setManaged]=useState([])
 useEffect(()=>{api('/projects').then(setManaged).catch(()=>setManaged([]))},[])
 const starter=projects.filter(p=>filter==='All'||p.category===filter)
 const live=managed.filter(p=>filter==='All'||p.category===filter)
 const shown=[...live.map(p=>({...p,visual:'visual-web',type:p.category})),...starter]
 return <div className="page container"><div className="page-hero"><p className="eyebrow">OUR CREATIVE UNIVERSE</p><h1>Ideas in motion.<br/><span className="gradient-text">Possibilities in view.</span></h1><p>Explore the kinds of digital experiences Acadex Labs can bring to life.</p></div><SectionHeading eyebrow="CAPABILITIES & CONCEPTS" title="Made for what comes next." text="These showcase categories represent the types of projects we develop. Replace them with your real client work as your portfolio grows."/><div className="filter-bar">{filters.map(f=><button className={filter===f?'filter-active':''} key={f} onClick={()=>setFilter(f)}>{f}</button>)}</div><motion.div layout className="portfolio-grid"><AnimatePresence>{shown.map((p,i)=><motion.article layout key={p.title} className={`portfolio-card ${p.visual}`} initial={{opacity:0,scale:.96}} animate={{opacity:1,scale:1}} exit={{opacity:0,scale:.95}}><div className="portfolio-visual"><div className="mock-window"><div className="mock-bar"><i/><i/><i/></div><div className="mock-content"><span className="mock-kicker">ACADEX LABS / CONCEPT {i+1}</span><b>{p.title}</b><div className="mock-lines"><i/><i/><i/></div><span className="mock-button">Explore ↗</span></div></div><span className="visual-decoration"/></div><div className="portfolio-info"><div><span>{p.type || p.category}</span><h3>{p.title}</h3><p>{p.description || p.summary}</p></div><ArrowUpRight/></div></motion.article>)}</AnimatePresence></motion.div></div>
}