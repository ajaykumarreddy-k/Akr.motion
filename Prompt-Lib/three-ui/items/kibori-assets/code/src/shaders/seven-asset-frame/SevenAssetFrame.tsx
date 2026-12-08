import {useEffect,useRef,useState,type CSSProperties} from 'react';

export type SevenAssetFrameProps={family:string;variant:string;className?:string;style?:CSSProperties;controls?:boolean;background?:'dark'|'light'|'transparent'};

/** An opaque host for the standalone object package. No original landing page is loaded. */
export function SevenAssetFrame({family,variant,className='',style,controls=true,background='dark'}:SevenAssetFrameProps){
  const host=useRef<HTMLDivElement>(null),frame=useRef<HTMLIFrameElement>(null);
  const [visible,setVisible]=useState(true),[documentVisible,setDocumentVisible]=useState(()=>typeof document==='undefined'||!document.hidden),[state,setState]=useState('loading');
  const params=new URLSearchParams({variant,controls:String(controls),background});
  const src='/3d-assets/seven/'+family+'/'+variant+'/preview.html?'+params;
  const mounted=visible&&documentVisible;
  useEffect(()=>{if(!host.current)return;const observer=new IntersectionObserver(([entry])=>setVisible(entry.isIntersecting),{rootMargin:'80px'});observer.observe(host.current);return()=>observer.disconnect();},[]);
  useEffect(()=>{const update=()=>setDocumentVisible(!document.hidden);document.addEventListener('visibilitychange',update);return()=>document.removeEventListener('visibilitychange',update);},[]);
  useEffect(()=>{setState('loading');const receive=(event:MessageEvent)=>{if(event.source!==frame.current?.contentWindow||event.data?.type!=='seven-3d-asset'||event.data?.variant!==variant)return;if(['ready','error'].includes(event.data.state))setState(event.data.state);};window.addEventListener('message',receive);return()=>window.removeEventListener('message',receive);},[src,mounted,variant]);
  return <div ref={host} className={`threeui-background seven-asset ${className}`} role="group" aria-label={`Isolated ${variant}`} data-state={mounted?state:'paused'} style={{position:'relative',overflow:'hidden',background:background==='light'?'#eef0f3':'#191c23',pointerEvents:'auto',...style}}>
    {mounted&&<iframe key={src} ref={frame} title={`${family} — ${variant}`} src={src} sandbox="allow-scripts" style={{position:'absolute',inset:0,width:'100%',height:'100%',border:0,pointerEvents:'auto'}}/>}
  </div>;
}
