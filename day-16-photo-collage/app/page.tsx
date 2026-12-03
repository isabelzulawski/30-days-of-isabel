'use client';
import {useEffect,useRef} from 'react';
import {setupViewer} from './viewer';
export default function Home(){
 const root=useRef<HTMLDivElement>(null);
 useEffect(()=>{if(root.current)return setupViewer(root.current);},[]);
 return <main ref={root}><canvas tabIndex={0} aria-label="An interactive quilt of personal photographs. Move gently to reshape it. Click a photograph to zoom into the quilt. Click again or press Escape to return. Press Enter to zoom into the center photo, or space to reshuffle."/><span className="sr-only" role="status" id="status">Loading photographs</span></main>;
}
