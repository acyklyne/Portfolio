'use client'
import {useState} from 'react'
const seq = Array.from({length:17},(_,i)=>i)
const tracks = Array.from({length:8},(_,i)=>i)
export default function Processor(){
 const [open,setOpen]=useState(false)
 return <button type="button" className={'processor'+(open?' open':'')} onClick={()=>setOpen(!open)} aria-pressed={open} aria-label="Exploded view of the Techsmith processor">
 <svg viewBox="0 0 560 510" fill="none" aria-hidden="true">
 <defs>
  <linearGradient id="edge"><stop stopColor="#747780"/><stop offset=".48" stopColor="#303238"/><stop offset=".51" stopColor="#14161a"/><stop offset="1" stopColor="#3a3d43"/></linearGradient>
  <linearGradient id="tile" x2=".9" y2="1"><stop stopColor="#4b4e52"/><stop offset=".48" stopColor="#25272b"/><stop offset="1" stopColor="#131518"/></linearGradient>
  <linearGradient id="metal" x2="1" y2=".3"><stop stopColor="#ffd7a0"/><stop offset=".47" stopColor="#ff9956"/><stop offset="1" stopColor="#fc6325"/></linearGradient>
  <radialGradient id="light"><stop stopColor="#ff6514" stopOpacity=".47"/><stop offset="1" stopColor="#ff5d00" stopOpacity="0"/></radialGradient>
  <pattern id="dots" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".9" fill="#898d93" opacity=".45"/></pattern>
  <radialGradient id="fade"><stop offset=".55" stopColor="white"/><stop offset="1" stopColor="white" stopOpacity="0"/></radialGradient>
  <mask id="soft"><rect width="560" height="510" fill="url(#fade)"/></mask>
  <g id="plate">
   <path d="M102 0v13q0 6 10 12l155 89q13 7 26 0l155-89q10-6 10-12V0Z" fill="url(#edge)" stroke="#62656a" strokeWidth=".8"/>
   <rect x="-129" y="-129" width="258" height="258" rx="15" transform="matrix(.72 .415 -.72 .415 280 0)" fill="url(#tile)" stroke="#989a9e" strokeWidth="1.5"/>
  </g>
 </defs>
 <g mask="url(#soft)">
  <rect width="560" height="510" fill="url(#dots)"/>
  <g transform="matrix(.866 .5 -.866 .5 280 298)">
   {[0,90,180,270].map(a=><g key={a} transform={'rotate('+a+')'}>{tracks.map(i=><g key={i} stroke={i%3===1?'#e5793e':'#6c7079'} opacity={i%3===1?.82:.55}>
    <path d={`M107 ${-70+i*20}h${28+Math.abs(i-3)*11}l40 ${i<4?-40:40}h150`}/><circle cx={175+Math.abs(i-3)*11} cy={-70+i*20+(i<4?-40:40)} r="3" fill="#17191b"/>
   </g>)}</g>)}
  </g>
 </g>
 <ellipse cx="280" cy="304" rx="236" ry="146" fill="url(#light)"/>
 <g className="bottom"><use href="#plate" y="300"/>
 <g transform="matrix(.72 .415 -.72 .415 280 300)">{[0,90,180,270].map(a=><g key={a} transform={'rotate('+a+')'}>{seq.map(i=><rect key={i} x={i*13-106} y="114" width="6" height="23" rx="2" fill="url(#metal)"/>)}</g>)}</g></g>
 <g className="middle"><use href="#plate" y="258"/><path d="M106 266l162 93q12 7 24 0l162-93" stroke="#ff6e16" strokeWidth="5" style={{filter:'blur(5px)'}}/><path d="M106 266l162 93q12 7 24 0l162-93" stroke="url(#metal)" strokeWidth="2.5"/></g>
 <g className="top"><use href="#plate" y="206"/>
 <g transform="matrix(.72 .415 -.72 .415 280 206)">
 {tracks.map(i=><rect key={i} x={-121+i*4} y={-121+i*4} width={242-i*8} height={242-i*8} rx="10" stroke="#a7a9ad" opacity={.42-i*.039}/>)}
 <rect x="-87" y="-87" width="174" height="174" rx="9" fill="#17191d" stroke="#56585e" strokeWidth="2"/>
 <path d="M-55 43L-14-47H9L-31 43ZM-15 43L17-27L53 43H27L17 20L7 43Z" fill="url(#metal)"/>
 <circle cx="-108" cy="-108" r="4" fill="#ff914d"/>
 </g></g>
 </svg><span>{open?'−  Collapse layers':'+  Explore layers'}</span></button>
}