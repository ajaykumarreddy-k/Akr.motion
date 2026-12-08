/* Behavior shared by standalone sections. No original-page scenes are mounted. */
document.documentElement.classList.add('loaded','ready');
for (const element of document.querySelectorAll('.reveal,.rv,[data-reveal],[data-io],[data-rv]')) element.classList.add('in','visible','is-visible','revealed');
for (const form of document.forms) {
  if(form.method==='dialog')continue;
  const previewSubmit=event=>{
    event.preventDefault();
    if(form.dataset.sectionSubmitOwn==='true'){
      if(event.type!=='submit')form.dispatchEvent(new Event('submit',{bubbles:true,cancelable:true}));
      return;
    }
    if (!form.reportValidity()) return;
    let status=form.querySelector('[data-section-form-status]');
    if(!status){status=document.createElement('p');status.dataset.sectionFormStatus='';status.setAttribute('role','status');form.append(status);}
    status.textContent='Preview only — connect this form to your email service to receive submissions.';
  };
  form.addEventListener('submit',previewSubmit);
  // Opaque catalog frames deliberately disallow real form submissions. Handle
  // local demos before the browser's sandbox submission check runs.
  form.addEventListener('click',event=>{
    const button=event.target.closest('button,input[type="submit"]');
    if(button?.form===form&&button.type==='submit')previewSubmit(event);
  });
  form.addEventListener('keydown',event=>{
    if(event.key==='Enter'&&event.target.matches('input:not([type="checkbox"]):not([type="radio"]):not([type="file"])'))previewSubmit(event);
  });
}
document.addEventListener('click',event=>{
  const anchor=event.target.closest('a[href^="#"]');
  if(!anchor)return;
  const href=anchor.getAttribute('href');
  if(/back to (?:top|the beginning)|return (?:to the surface|to the gate)|retour au d[ée]but|back to the top/i.test(anchor.textContent+' '+(anchor.getAttribute('aria-label')||''))){event.preventDefault();scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});return;}
  if(href==='#'){event.preventDefault();return;}
  let target;try{target=document.querySelector(href);}catch{return;}
  if(target){event.preventDefault();target.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});}
});
for (const element of document.querySelectorAll('.up,.fu,[data-mask]')) {
  element.classList.add('in','on','visible','is-visible');
  element.style.opacity='1';
  element.style.transform='none';
}
for (const element of document.querySelectorAll('[data-count]')) element.textContent=element.dataset.count;
for (const button of document.querySelectorAll('.faq-item > button,.faq > button,.qa > .q')) {
  const item=button.parentElement;
  const pane=item.querySelector('.faq-a,.faq-answer,.body,.a');
  if(!pane)continue;
  const isOpen=()=>item.classList.contains('open')||item.classList.contains('is-open');
  button.setAttribute('aria-expanded',String(isOpen()));
  button.type='button';
  button.addEventListener('click',()=>{
    const open=!isOpen();item.classList.toggle('open',open);item.classList.toggle('is-open',open);
    button.setAttribute('aria-expanded',String(open));
    if(pane.matches('.body,.a'))pane.style.height=open?`${pane.scrollHeight}px`:'0px';
  });
}
for(const button of document.querySelectorAll('button[data-period]')) button.addEventListener('click',()=>{
  const period=button.dataset.period;
  for(const other of document.querySelectorAll('button[data-period]')){const active=other===button;other.classList.toggle('on',active);other.setAttribute('aria-pressed',String(active));}
  for(const value of document.querySelectorAll('[data-mo][data-yr]'))value.textContent=value.dataset[period];
});
for(const button of document.querySelectorAll('#toTop,#backToTop,[data-top]')) button.addEventListener('click',()=>scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'}));

// Optional reusable content. Selectors cannot reach outside the extracted root.
(() => {
  const root=document.querySelector('[data-section-root]');
  if(!root)return;
  const textOriginals=new Map(),linkOriginals=new Map();
  const select=selector=>{try{return [...root.querySelectorAll(selector)]}catch{return []}};
  addEventListener('message',event=>{
    if(event.source!==parent||event.data?.type!=='threeui:section-content')return;
    for(const [node,children] of textOriginals)node.replaceChildren(...children);
    for(const [node,attrs] of linkOriginals)for(const [key,value] of Object.entries(attrs))value===null?node.removeAttribute(key):node.setAttribute(key,value);
    for(const [selector,value] of Object.entries(event.data.content||{})){
      if(typeof value!=='string')continue;
      for(const node of select(selector)){
        if(node.matches('script,style,iframe,input,textarea,select,button')||node.querySelector('button,input,select,textarea,canvas'))continue;
        if(!textOriginals.has(node))textOriginals.set(node,[...node.childNodes]);
        node.textContent=value;
      }
    }
    for(const [selector,value] of Object.entries(event.data.links||{})){
      if(typeof value!=='string')continue;
      let url;try{url=new URL(value,location.href)}catch{continue;}
      if(!['http:','https:','mailto:','tel:'].includes(url.protocol)&&!value.startsWith('#'))continue;
      for(const node of select(selector).filter(node=>node.matches('a'))){
        if(!linkOriginals.has(node))linkOriginals.set(node,{href:node.getAttribute('href'),target:node.getAttribute('target'),rel:node.getAttribute('rel')});
        node.setAttribute('href',value);
        if(!value.startsWith('#')){node.target='_blank';node.rel='noopener noreferrer';}
      }
    }
  });
  const reducedStyle=document.createElement('style');
  reducedStyle.textContent='@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto!important}*,*::before,*::after{animation:none!important;transition:none!important}}';
  document.head.append(reducedStyle);
})();
