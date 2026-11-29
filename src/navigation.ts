import {slides} from './content';

export type NavigationState={index:number;step:number;direction:1|-1};
export type NavigationAction={type:'next'|'previous'|'skip'|'home'|'end'}|{type:'jump';index:number};

export const initialNavigation:NavigationState={index:0,step:0,direction:1};
export const maxStep=(index:number)=>slides[index]?.reveals.length??0;

export function navigationReducer(state:NavigationState,action:NavigationAction):NavigationState{
  const last=slides.length-1;
  switch(action.type){
    case 'next':
      if(state.step<maxStep(state.index))return {...state,step:state.step+1,direction:1};
      if(state.index===last)return state;
      return {index:state.index+1,step:0,direction:1};
    case 'previous':
      if(state.step>0)return {...state,step:state.step-1,direction:-1};
      if(state.index===0)return state;
      return {index:state.index-1,step:maxStep(state.index-1),direction:-1};
    case 'skip':
      if(state.index===last)return {...state,step:maxStep(last)};
      return {index:state.index+1,step:0,direction:1};
    case 'home':return initialNavigation;
    case 'end':return {index:last,step:maxStep(last),direction:1};
    case 'jump':{
      const index=Math.max(0,Math.min(last,action.index));
      return {index,step:0,direction:index>=state.index?1:-1};
    }
  }
}
