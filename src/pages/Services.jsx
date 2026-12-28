import { motion } from 'framer-motion'
import { ArrowUpRight, Check } from 'lucide-react'
import { Link } from 'react-router-dom'
import { services } from '../data'
import { SectionHeading } from '../components/SectionHeading'
export function Services() {
 return <div className="page container"><div className="page-hero"><p className="eyebrow">WHAT WE CREATE</p><h1>Our services,<br/><span className="gradient-text">your next big idea.</span></h1><p>Thoughtful digital solutions, designed around your goals and built to work beautifully.</p></div><SectionHeading eyebrow="OUR EXPERTISE" title="One creative partner. Many possibilities."/><div className="service-list">{services.map(s=><motion.article className="service-row" key={s.number} whileInView={{opacity:1,y:0}} initial={{opacity:0,y:22}} viewport={{once:true,amount:.2}}><span className="service-number">{s.number}</span><div className="service-main"><h2>{s.title}</h2><p>{s.text}</p><div className="service-tags">{s.items.map(item=><span key={item}><Check size={13}/>{item}</span>)}</div></div><Link to="/contact" className="circle-arrow"><ArrowUpRight/></Link></motion.article>)}</div><div className="inline-cta"><div><p className="eyebrow">NOT SURE WHERE TO START?</p><h2>Let's figure it out together.</h2></div><Link to="/contact" className="button button-primary">Discuss your idea <ArrowUpRight size={16}/></Link></div></div>
}