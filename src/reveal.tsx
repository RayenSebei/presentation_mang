import {createContext,useContext} from 'react';

export type RevealState={step:number;paused:boolean;reduced:boolean};
export const RevealContext=createContext<RevealState>({step:0,paused:false,reduced:false});
export const useReveal=()=>useContext(RevealContext);
export const revealClass=(step:number,at:number,extra='')=>`reveal-item ${step>=at?'is-visible':'is-pending'} ${extra}`.trim();
export const pathTransition=(paused:boolean,reduced:boolean,delay=0)=>({duration:paused||reduced?0:.48,delay:paused||reduced?0:delay,ease:[.22,.61,.36,1] as [number,number,number,number]});
