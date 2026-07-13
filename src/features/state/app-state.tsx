"use client";
import {createContext,useContext,useEffect,useState} from "react";
import type {Stage} from "../jobs/data";

type Answer={questionId:string;correct:boolean;category:string};
type State={favorites:string[];pipeline:Record<string,Stage>;answers:Answer[];tasks:string[]};
type Context=State&{ready:boolean;toggleFavorite:(id:string)=>void;setStage:(id:string,s:Stage)=>void;removeJob:(id:string)=>void;recordAnswer:(a:Answer)=>void;toggleTask:(id:string)=>void;reset:()=>void};
const initial:State={favorites:["petro-geo"],pipeline:{"sino-chem":"关注"},answers:[],tasks:["profile"]};
const C=createContext<Context|null>(null); const KEY="oil-campus-career:v1";
export function AppProvider({children}:{children:React.ReactNode}){const [s,setS]=useState(initial);const[ready,setReady]=useState(false);
 useEffect(()=>{try{const raw=localStorage.getItem(KEY);if(raw)setS({...initial,...JSON.parse(raw)});}catch{}setReady(true)},[]);
 useEffect(()=>{if(ready)try{localStorage.setItem(KEY,JSON.stringify(s))}catch{}},[s,ready]);
 const value={...s,ready,toggleFavorite:(id:string)=>setS(x=>({...x,favorites:x.favorites.includes(id)?x.favorites.filter(v=>v!==id):[...x.favorites,id]})),setStage:(id:string,stage:Stage)=>setS(x=>({...x,pipeline:{...x.pipeline,[id]:stage}})),removeJob:(id:string)=>setS(x=>{const p={...x.pipeline};delete p[id];return{...x,pipeline:p}}),recordAnswer:(a:Answer)=>setS(x=>({...x,answers:x.answers.some(v=>v.questionId===a.questionId)?x.answers:[...x.answers,a]})),toggleTask:(id:string)=>setS(x=>({...x,tasks:x.tasks.includes(id)?x.tasks.filter(v=>v!==id):[...x.tasks,id]})),reset:()=>setS(initial)};return <C.Provider value={value}>{children}</C.Provider>}
export function useApp(){const v=useContext(C);if(!v)throw Error("useApp must be inside AppProvider");return v}
