(() => {
  const iframe = document.getElementById('view');
  const backBtn = document.getElementById('backBtn');
  const forwardBtn = document.getElementById('forwardBtn');
  const reloadBtn = document.getElementById('reloadBtn');
  const homeBtn = document.getElementById('homeBtn');
  const newTabBtn = document.getElementById('newTabBtn');
  const tabsEl = document.getElementById('tabs');
  const navForm = document.getElementById('navForm');
  const urlInput = document.getElementById('urlInput');

  let tabs = [];
  let active = null;

  function makeTab(url = 'about:blank'){
    const id = Date.now().toString(36);
    const t = {id,url,history:[url],pos:0};
    tabs.push(t);
    renderTabs();
    switchTab(id);
  }

  function renderTabs(){
    tabsEl.innerHTML = '';
    tabs.forEach(t => {
      const el = document.createElement('div');
      el.className = 'tab' + (t.id===active? ' active':'');
      el.textContent = shortTitle(t.url);
      el.onclick = () => switchTab(t.id);
      el.title = t.url;
      tabsEl.appendChild(el);
    })
  }

  function shortTitle(url){
    try{ return (new URL(url)).hostname }catch(e){return url}
  }

  function switchTab(id){
    active = id;
    const t = tabs.find(x=>x.id===id);
    if(!t) return;
    iframe.src = t.url;
    urlInput.value = t.url;
    renderTabs();
    updateNavButtons();
  }

  function navigate(url){
    if(!url) return;
    if(!/^\w+:/.test(url)) url = 'https://'+url;
    const t = tabs.find(x=>x.id===active);
    if(!t) return;
    // trim forward history
    t.history = t.history.slice(0, t.pos+1);
    t.history.push(url);
    t.pos = t.history.length-1;
    t.url = url;
    iframe.src = url;
    urlInput.value = url;
    renderTabs();
    updateNavButtons();
  }

  function back(){
    const t = tabs.find(x=>x.id===active); if(!t) return;
    if(t.pos>0){ t.pos--; t.url=t.history[t.pos]; iframe.src=t.url; urlInput.value=t.url }
    updateNavButtons();
  }

  function forward(){
    const t = tabs.find(x=>x.id===active); if(!t) return;
    if(t.pos < t.history.length-1){ t.pos++; t.url=t.history[t.pos]; iframe.src=t.url; urlInput.value=t.url }
    updateNavButtons();
  }

  function reload(){ iframe.src = iframe.src }

  function home(){ navigate('about:blank') }

  function updateNavButtons(){
    const t = tabs.find(x=>x.id===active);
    backBtn.disabled = !(t && t.pos>0);
    forwardBtn.disabled = !(t && t.pos < t.history.length-1);
  }

  backBtn.onclick = back;
  forwardBtn.onclick = forward;
  reloadBtn.onclick = reload;
  homeBtn.onclick = home;
  newTabBtn.onclick = () => makeTab('about:blank');

  navForm.addEventListener('submit', e => { e.preventDefault(); navigate(urlInput.value.trim()); });

  // keyboard shortcuts
  window.addEventListener('keydown', e => {
    if(e.metaKey||e.ctrlKey){
      if(e.key === 't'){ e.preventDefault(); makeTab('about:blank') }
      if(e.key === 'w'){ e.preventDefault(); closeActiveTab() }
      if(e.key === 'r'){ e.preventDefault(); reload() }
    }
  })

  function closeActiveTab(){
    const idx = tabs.findIndex(x=>x.id===active);
    if(idx===-1) return;
    tabs.splice(idx,1);
    if(tabs.length===0) makeTab('about:blank');
    else {
      const next = tabs[idx] || tabs[idx-1];
      switchTab(next.id);
    }
    renderTabs();
  }

  // initial
  makeTab('about:blank');

  // best-effort: update url when iframe loads (may be cross-origin blocked)
  iframe.addEventListener('load', () => {
    try{ const u = iframe.contentWindow.location.href; const t = tabs.find(x=>x.id===active); if(t){ t.url=u; urlInput.value=u; renderTabs(); updateNavButtons(); }}catch(e){}
  })

})();
