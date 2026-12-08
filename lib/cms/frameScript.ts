/**
 * Runs inside the editor's preview frame (plain browser JS, no framework). It
 *  - outlines sections and elements on hover, selects on click (links don't navigate, forms don't submit),
 *  - lets the editor change text in place (double-click), and applies changes sent by the dashboard
 *    (link, image, background, video, embed, alt text, position, duplicate / remove / move elements),
 *  - after every change sends the section's HTML back, cleaned of everything the editor added, so the saved
 *    markup is exactly the theme markup plus the change.
 */
export const EDITOR_CSS = `
.preloader,.to-top{display:none!important}
.animate,[data-aos],.wow,.scroll-trigger,.lazy{opacity:1!important;transform:none!important;animation:none!important;visibility:visible!important}
[data-ds-seg]:not([data-ds-seg=""]){position:relative}
[data-ds-seg]:not([data-ds-seg=""]):hover{outline:2px dashed rgba(124,58,237,.55);outline-offset:-2px}
[data-ds-global][data-ds-seg=""]{opacity:.55;filter:grayscale(.3);cursor:not-allowed}
[data-ds-dim]{opacity:.45;filter:grayscale(.4)}
[data-ds-hidden="1"]{opacity:.35!important;outline:2px dashed #f59e0b!important;outline-offset:-2px}
[data-ds-hover]{outline:2px solid #7c3aed!important;outline-offset:1px;cursor:pointer}
[data-ds-selected]{outline:3px solid #22c55e!important;outline-offset:2px}
[data-ds-seg] .ds-hide-d,[data-ds-seg] .ds-hide-m,[data-ds-seg].ds-hide-d,[data-ds-seg].ds-hide-m{display:revert!important;opacity:.35!important;outline:1px dashed #f59e0b!important}
[contenteditable="true"]{outline:3px solid #0ea5e9!important;cursor:text;background:rgba(14,165,233,.06)}
`;

export const EDITOR_SCRIPT = String.raw`(function(){
var P=window.parent, sel=null, hover=null, editing=null;
function post(m){m.source='ds-frame';P.postMessage(m,'*');}
function segOf(el){var s=el&&el.closest?el.closest('[data-ds-seg]'):null;return s&&s.getAttribute('data-ds-seg')?s:null;}
function globalOf(el){return el&&el.closest?el.closest('[data-ds-global]'):null;}
// lazy media: show the real image while editing, restore the placeholder when saving
document.querySelectorAll('img[data-src]').forEach(function(i){var d=i.getAttribute('data-src');if(d&&i.getAttribute('src')!==d){i.setAttribute('data-ds-orig-src',i.hasAttribute('src')?i.getAttribute('src'):'__none__');i.setAttribute('src',d);}});
document.querySelectorAll('[data-src]:not(img):not(script):not(iframe)').forEach(function(e){var d=e.getAttribute('data-src');if(!d||/background-image/.test(e.getAttribute('style')||''))return;e.setAttribute('data-ds-tmpbg','1');e.setAttribute('data-ds-orig-style',e.getAttribute('style')||'');e.style.backgroundImage='url("'+d+'")';e.style.backgroundSize=e.style.backgroundSize||'cover';});
var PICK='img,video,iframe,a,button,h1,h2,h3,h4,h5,h6,p,li,blockquote,figcaption,label,td,th,dt,dd,span,strong,em,b,i,small,input,textarea,select';
function target(t){if(!t||t.nodeType!==1)return null;var e=t.closest(PICK)||t;if(/^(STRONG|EM|B|I|SMALL|SPAN)$/.test(e.tagName)){var up=e.parentElement&&e.parentElement.closest('a,button,h1,h2,h3,h4,h5,h6,p,li,blockquote,figcaption,label');if(up&&up.textContent.trim()===e.textContent.trim())e=up;}return e;}
function bgOf(e){var cs=getComputedStyle(e).backgroundImage;var m=/url\(["']?([^"')]+)["']?\)/.exec(cs||'');return m?m[1]:(e.getAttribute('data-src')&&e.tagName!=='IMG'?e.getAttribute('data-src'):'');}
function richOnly(e){for(var c=e.firstElementChild;c;c=c.nextElementSibling){if(!/^(B|STRONG|EM|I|U|BR|SPAN|SMALL|SUP|SUB|A|MARK)$/.test(c.tagName))return false;}return true;}
var SP=['font-size','font-weight','color','text-align','line-height','letter-spacing','text-transform','font-style','width','max-width','height','min-height','padding-top','padding-bottom','padding-left','padding-right','margin-top','margin-bottom','margin-left','margin-right','background-color','border-radius','border','box-shadow','opacity','object-fit','aspect-ratio','gap','display','justify-content','align-items','flex-direction'];
function parseDecl(t){var o={};(t||'').split(';').forEach(function(d){var i=d.indexOf(':');if(i>0){var k=d.slice(0,i).trim().toLowerCase(),v=d.slice(i+1).trim();if(k&&v)o[k]=v;}});return o;}
function declStr(o){return Object.keys(o).map(function(k){return k+':'+o[k];}).join(';');}
function styleInfo(e){var cs=getComputedStyle(e),all={},m=parseDecl(e.getAttribute('data-ds-m')),comp={};SP.forEach(function(p){var v=e.style.getPropertyValue(p);if(v)all[p]=v;comp[p]=cs.getPropertyValue(p);});return {all:all,m:m,computed:comp,edited:e.hasAttribute('data-ds-o')||e.hasAttribute('data-ds-m')};}
function liveM(){var st=document.getElementById('ds-m-live');if(!st){st=document.createElement('style');st.id='ds-m-live';document.head.appendChild(st);}var css='',n=0;document.querySelectorAll('[data-ds-m]').forEach(function(e){var o=parseDecl(e.getAttribute('data-ds-m'));var body=Object.keys(o).map(function(k){return k+':'+o[k]+' !important';}).join(';');if(!body)return;n++;e.setAttribute('data-ds-mk',String(n));css+='[data-ds-mk="'+n+'"][data-ds-mk="'+n+'"]{'+body+'}';});st.textContent='@media (max-width:749px){'+css+'}';}
function keepOrig(e){if(!e.hasAttribute('data-ds-o'))e.setAttribute('data-ds-o',e.getAttribute('style')||'');}
function info(e){var a=e.closest('a');var bgEl=e;var bg='';for(var k=0;k<4&&bgEl&&bgEl!==document.body;k++){bg=bgOf(bgEl);if(bg)break;bgEl=bgEl.parentElement;}
 var v=e.tagName==='VIDEO'?e:null;var src=e.tagName==='IMG'?(e.getAttribute('data-src')||e.getAttribute('src')||''):v?((v.querySelector('source')||v).getAttribute('src')||''):e.tagName==='IFRAME'?e.getAttribute('src')||'':'';
 return {tag:e.tagName.toLowerCase(),text:(e.innerText||'').trim().slice(0,2000),html:e.innerHTML.length<20000?e.innerHTML:'',textEditable:!/^(IMG|VIDEO|IFRAME|INPUT|SELECT)$/.test(e.tagName)&&richOnly(e),
  href:a?a.getAttribute('href')||'':null,newTab:a?a.getAttribute('target')==='_blank':false,linkText:a?(a.innerText||'').trim():'',
  isImg:e.tagName==='IMG',isVideo:!!v,poster:v?v.getAttribute('poster')||'':'',isEmbed:e.tagName==='IFRAME',src:src,alt:e.getAttribute('alt')||'',objPos:e.style.objectPosition||'',
  bg:bg,hasBg:!!bg,classes:e.className&&e.className.baseVal===undefined?String(e.className).slice(0,120):'',
  isRoot:!!e.getAttribute('data-ds-seg'),style:styleInfo(e),hideM:e.classList.contains('ds-hide-m'),hideD:e.classList.contains('ds-hide-d'),bid:(e.closest('[data-b-id]')||{getAttribute:function(){return null}}).getAttribute('data-b-id'),builder:!!e.closest('[data-ds-builder]'),placeholder:e.getAttribute('placeholder'),value:e.tagName==='INPUT'||e.tagName==='TEXTAREA'?e.getAttribute('value')||'':null}; }
function clean(root){var all=[root].concat(Array.prototype.slice.call(root.querySelectorAll('*')));all.forEach(function(e){
 ['contenteditable','spellcheck','data-ds-hover','data-ds-selected','data-ds-seg','data-ds-hidden','data-ds-global','data-ds-mk'].forEach(function(n){e.removeAttribute(n);});
 if(e.hasAttribute('data-ds-orig-src')){var o=e.getAttribute('data-ds-orig-src');if(o==='__none__')e.removeAttribute('src');else e.setAttribute('src',o);e.removeAttribute('data-ds-orig-src');}
 if(e.hasAttribute('data-ds-tmpbg')){var st=e.getAttribute('data-ds-orig-style');if(st)e.setAttribute('style',st);else e.removeAttribute('style');e.removeAttribute('data-ds-tmpbg');e.removeAttribute('data-ds-orig-style');}
 if(e.tagName==='SCRIPT'&&e.hasAttribute('data-ds-orig-type')){var t=e.getAttribute('data-ds-orig-type');if(t)e.setAttribute('type',t);else e.removeAttribute('type');e.removeAttribute('data-ds-orig-type');}
});return root;}
function serialize(seg){var c=clean(seg.cloneNode(true));var id=seg.getAttribute('data-ds-seg');if(seg.style&&seg.style.display==='contents'&&seg.hasAttribute('data-ds-global'))return c.innerHTML;return c.outerHTML;}
function changed(seg){if(!seg)return;var id=seg.getAttribute('data-ds-seg');if(id.indexOf('__')===0){var blocks=document.querySelectorAll('[data-ds-seg^="'+id.split(':')[0]+'"]');var html=[];blocks.forEach(function(b){html.push(serialize(b));});post({type:'change',seg:id.split(':')[0],html:html.join('\n')});return;}post({type:'change',seg:id,html:serialize(seg)});}
function select(e){if(sel)sel.removeAttribute('data-ds-selected');sel=e;if(!e){post({type:'select',seg:null});return;}e.setAttribute('data-ds-selected','');var s=segOf(e);post({type:'select',seg:s&&s.getAttribute('data-ds-seg'),info:info(e)});}
function stopEdit(){if(!editing)return;var e=editing;editing=null;e.removeAttribute('contenteditable');e.removeAttribute('spellcheck');changed(segOf(e));select(e);}
document.addEventListener('mouseover',function(ev){var e=target(ev.target);if(hover&&hover!==e)hover.removeAttribute('data-ds-hover');if(e&&segOf(e)){hover=e;e.setAttribute('data-ds-hover','');}},true);
document.addEventListener('mouseout',function(ev){if(hover&&!hover.contains(ev.relatedTarget)){hover.removeAttribute('data-ds-hover');hover=null;}},true);
document.addEventListener('click',function(ev){var e=target(ev.target);if(editing&&editing.contains(ev.target)){if(ev.target.closest&&ev.target.closest('a'))ev.preventDefault();return;}ev.preventDefault();ev.stopPropagation();ev.stopImmediatePropagation&&ev.stopImmediatePropagation();stopEdit();
 var g=globalOf(ev.target);if(g&&!segOf(ev.target)){post({type:'global',which:g.getAttribute('data-ds-global')});return;}
 if(!e||!segOf(e)){select(null);return;}var be=e.closest('[data-ds-builder]')?e.closest('[data-b-id]'):null;select(be||e);},true);
document.addEventListener('dblclick',function(ev){var e=target(ev.target);if(!e||!segOf(e)||e.closest('[data-ds-builder]'))return;ev.preventDefault();var i=info(e);if(!i.textEditable)return;editing=e;e.setAttribute('contenteditable','true');e.setAttribute('spellcheck','true');e.focus();},true);
document.addEventListener('focusout',function(ev){if(editing&&ev.target===editing)stopEdit();},true);
document.addEventListener('keydown',function(ev){if(editing&&ev.key==='Escape'){ev.preventDefault();stopEdit();}},true);
document.addEventListener('submit',function(ev){ev.preventDefault();ev.stopPropagation();},true);
function setImg(e,url){if(e.hasAttribute('data-src')){e.setAttribute('data-src',url);}else{e.removeAttribute('data-ds-orig-src');}e.setAttribute('src',url);['srcset','sizes','data-srcset'].forEach(function(n){e.removeAttribute(n);});var pic=e.closest('picture');if(pic)pic.querySelectorAll('source').forEach(function(s){s.remove();});}
function setBg(e,url){var t=e;for(var k=0;k<4&&t&&t!==document.body;k++){if(bgOf(t))break;t=t.parentElement;}if(!t||t===document.body)t=e;
 if(t.hasAttribute('data-ds-tmpbg')){t.setAttribute('data-src',url);var st=t.getAttribute('data-ds-orig-style')||'';t.removeAttribute('data-ds-tmpbg');t.removeAttribute('data-ds-orig-style');t.setAttribute('style',st);}
 else if(t.hasAttribute('data-src')&&t.tagName!=='IMG')t.setAttribute('data-src',url);
 t.style.backgroundImage='url("'+url+'")';if(!t.style.backgroundSize)t.style.backgroundSize='cover';}
window.addEventListener('message',function(ev){var m=ev.data||{};if(m.source!=='ds-admin')return;
 if(m.type==='scrollTo'){var s=document.querySelector('[data-ds-seg="'+m.seg+'"]');if(s)s.scrollIntoView({behavior:'smooth',block:'start'});return;}
 if(m.type==='selectSeg'){var ss=document.querySelector('[data-ds-seg="'+m.seg+'"]');if(ss)select(ss);return;}
 if(m.type==='setScroll'){window.scrollTo(0,m.y||0);return;}
 if(m.type==='getScroll'){post({type:'scroll',y:window.scrollY});return;}
 if(m.type==='replaceSeg'){var old=document.querySelector('[data-ds-seg="'+m.seg+'"]');if(!old)return;var tmp=document.createElement('div');tmp.innerHTML=m.html;var nw=tmp.firstElementChild;if(!nw)return;nw.setAttribute('data-ds-seg',m.seg);if(old.getAttribute('data-ds-hidden'))nw.setAttribute('data-ds-hidden','1');
  nw.querySelectorAll('img[data-src]').forEach(function(i){i.setAttribute('src',i.getAttribute('data-src'));});var keep=sel&&sel.getAttribute&&sel.getAttribute('data-b-id');old.replaceWith(nw);sel=null;if(keep){var k=nw.querySelector('[data-b-id="'+keep+'"]');if(k){sel=k;k.setAttribute('data-ds-selected','');}}return;}
 if(m.type==='selectB'){var b=document.querySelector('[data-b-id="'+m.bid+'"]');if(b){if(sel)sel.removeAttribute('data-ds-selected');sel=b;b.setAttribute('data-ds-selected','');if(m.scroll!==false){var r=b.getBoundingClientRect();if(r.top<0||r.bottom>innerHeight)b.scrollIntoView({behavior:'smooth',block:'center'});}}return;}
 var e=sel;if(!e)return;var seg=segOf(e);
 switch(m.op){
  case 'text': if(e.children.length===0||m.plain)e.textContent=m.value;else e.innerHTML=m.value;break;
  case 'html': e.innerHTML=m.value;break;
  case 'href': {var a=e.closest('a');if(a)a.setAttribute('href',m.value);break;}
  case 'linkText': {var a2=e.closest('a');if(a2){if(a2.children.length===0)a2.textContent=m.value;else{var tn=Array.prototype.find.call(a2.childNodes,function(n){return n.nodeType===3&&n.textContent.trim();});if(tn)tn.textContent=m.value;else a2.textContent=m.value;}}break;}
  case 'newTab': {var a3=e.closest('a');if(a3){if(m.value){a3.setAttribute('target','_blank');a3.setAttribute('rel','noopener noreferrer');}else{a3.removeAttribute('target');a3.removeAttribute('rel');}}break;}
  case 'img': setImg(e,m.value);break;
  case 'alt': e.setAttribute('alt',m.value);break;
  case 'objPos': e.style.objectPosition=m.value;if(m.value&&!e.style.objectFit)e.style.objectFit='cover';break;
  case 'bg': setBg(e,m.value);break;
  case 'video': {var so=e.querySelector('source');if(so)so.setAttribute('src',m.value);else e.setAttribute('src',m.value);try{e.load();}catch(x){}break;}
  case 'poster': e.setAttribute('poster',m.value);break;
  case 'embed': e.setAttribute('src',m.value);break;
  case 'placeholder': e.setAttribute('placeholder',m.value);break;
  case 'duplicate': {var c=e.cloneNode(true);c.removeAttribute('data-ds-selected');c.removeAttribute('data-ds-hover');e.after(c);select(c);break;}
  case 'remove': {var nx=e.parentElement;e.remove();select(null);changed(seg);return;}
  case 'up': {var p=e.previousElementSibling;if(p)p.before(e);break;}
  case 'down': {var n=e.nextElementSibling;if(n)n.after(e);break;}
  case 'parent': {var pe=e.parentElement;if(pe&&segOf(pe)&&pe!==document.body)select(pe);return;}
  case 'style': {var v=m.value||{};if(m.layer==='m'){var o=parseDecl(e.getAttribute('data-ds-m'));Object.keys(v).forEach(function(k){if(SP.indexOf(k)<0)return;if(v[k])o[k]=v[k];else delete o[k];});var str=declStr(o);if(str)e.setAttribute('data-ds-m',str);else e.removeAttribute('data-ds-m');liveM();}
   else{keepOrig(e);Object.keys(v).forEach(function(k){if(SP.indexOf(k)<0)return;if(v[k])e.style.setProperty(k,v[k]);else e.style.removeProperty(k);});if(!e.getAttribute('style'))e.removeAttribute('style');}break;}
  case 'styleReset': {if(e.hasAttribute('data-ds-o')){var os=e.getAttribute('data-ds-o');if(os)e.setAttribute('style',os);else e.removeAttribute('style');e.removeAttribute('data-ds-o');}e.removeAttribute('data-ds-m');e.classList.remove('ds-hide-m','ds-hide-d');if(!e.getAttribute('class'))e.removeAttribute('class');liveM();break;}
  case 'vis': {e.classList.toggle('ds-hide-m',m.value==='m');e.classList.toggle('ds-hide-d',m.value==='d');if(!e.getAttribute('class'))e.removeAttribute('class');break;}
  case 'root': {var r=segOf(e);if(r)select(r);return;}
  case 'deselect': select(null);return;
  case 'editText': {if(!info(e).textEditable)return;editing=e;e.setAttribute('contenteditable','true');e.focus();return;}
 }
 changed(seg);if(sel)post({type:'select',seg:segOf(sel)&&segOf(sel).getAttribute('data-ds-seg'),info:info(sel)});
});
liveM();var ids=[];document.querySelectorAll('[data-ds-seg]').forEach(function(s){var v=s.getAttribute('data-ds-seg');if(v)ids.push(v);});
post({type:'ready',segs:ids,height:document.documentElement.scrollHeight});
})();`;
