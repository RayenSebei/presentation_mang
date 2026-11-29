import type {ReactNode} from 'react';

export function Tag({children}:{children:ReactNode}){return <span className="eyebrow">{children}</span>}
export function Head({kicker,title,sub}:{kicker:string;title:string;sub?:string}){return <header className="slide-head"><Tag>{kicker}</Tag><h1>{title}</h1>{sub&&<p>{sub}</p>}</header>}
export function Source({children}:{children:ReactNode}){return <div className="source">{children}</div>}
