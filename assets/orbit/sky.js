(()=>{
const field=document.createElement("div");field.className="stars";document.querySelector(".panel").prepend(field);let seed=24;const rand=()=>((seed=seed*16807%2147483647)/2147483647);for(let i=0;i<80;i++){const dot=document.createElement("i"),size=rand()**5*3+.7;dot.style.cssText="left:"+rand()*100+"%;top:"+rand()*69+"%;width:"+size+"px;height:"+size+"px;opacity:"+(rand()*.65+.16);field.appendChild(dot)}
const c=document.querySelector('canvas'),gl=c.getContext('webgl',{alpha:false,antialias:false}),im=new Image();
let paused=matchMedia('(prefers-reduced-motion: reduce)').matches,time=0,last=0,dx=0,dy=0,x=0,y=0;
addEventListener('pointermove',e=>{dx=e.clientX/innerWidth-.5;dy=e.clientY/innerHeight-.5});
function fallback(){c.style.display='none';const bg=c.parentNode;const anim=bg.animate([{transform:'scale(1.05) rotate(-1.5deg)'},{transform:'scale(1.07) rotate(1.5deg)'}],{iterations:Infinity,duration:15000,direction:'alternate',easing:'ease-in-out'});if(paused)anim.pause()}
if(!gl)return fallback();
const p=gl.createProgram();
function shader(kind,src){const s=gl.createShader(kind);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));gl.attachShader(p,s)}
shader(gl.VERTEX_SHADER,'attribute vec2 a; varying vec2 uv;void main(){uv=vec2(.5+.5*a.x,.5-.5*a.y);gl_Position=vec4(a,0.,1.);}');
shader(gl.FRAGMENT_SHADER,`precision highp float;
varying vec2 uv; uniform float t,aspect; uniform vec2 mouse; uniform sampler2D tex;
vec2 spin(vec2 v,float a){return mat2(cos(a),sin(a),-sin(a),cos(a))*v;}
vec3 flow(vec2 pos,vec2 center,vec2 scale,float rate,float amount){
 vec2 v=(pos-center)*scale;
 float r=length(v);
 float phase=t*rate+0.15*sin(r*22.);
 float a=fract(phase), b=fract(phase+.5);
 float speed=amount*(.78+.22*sin(r*34.));
 vec2 A=center+spin(v,(.5-a)*speed)/scale;
 vec2 B=center+spin(v,(.5-b)*speed)/scale;
 return mix(texture2D(tex,B).rgb,texture2D(tex,A).rgb,smoothstep(0.,1.,1.-abs(2.*a-1.)));
}
void main(){
 vec2 q=uv;float narrow=1.-smoothstep(.5,1.3,aspect);
 q.x+=narrow*(.5-q.x)*.34*(1.-smoothstep(.22,.6,q.y));
 float inner=1.-smoothstep(.20,.41,length((q-vec2(.5,.126))*vec2(1.,.98)));
 q+=mouse*mix(.015,.005,inner);
 vec3 core=flow(q,vec2(.5,.126),vec2(1.,1.33),.095,.57);
 vec3 rim=flow(q,vec2(.52,.46),vec2(1.,.94),.055,.16);
 vec3 col=mix(rim,core,inner);
 col+=vec3(.09,.24,.34)*exp(-length((q-vec2(.5,.135))*vec2(1.,1.2))*10.);
 gl_FragColor=vec4(col,1.);}`);
gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))return fallback();gl.useProgram(p);
const buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
const a=gl.getAttribLocation(p,'a');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);
const u=k=>gl.getUniformLocation(p,k),mt=u('mouse'),tt=u('t'),ar=u('aspect');
function render(){gl.viewport(0,0,c.width,c.height);gl.uniform1f(ar,c.width/c.height);gl.uniform2f(mt,x,y);gl.uniform1f(tt,time);gl.drawArrays(gl.TRIANGLES,0,3)}
function loop(n){requestAnimationFrame(loop);if(n-last<32)return;const dt=Math.min(.09,(n-last)/1000);last=n;if(paused||scrollY>=c.clientHeight)return;time+=dt;x+=(dx-x)*.065;y+=(dy-y)*.065;render()}
im.onload=()=>{const T=gl.TEXTURE_2D;gl.bindTexture(T,gl.createTexture());gl.texImage2D(T,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);for(let k of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(T,k,gl.CLAMP_TO_EDGE);gl.texParameteri(T,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
function resize(){const d=Math.min(1.5,devicePixelRatio,1920/c.clientWidth);c.width=c.clientWidth*d;c.height=c.clientHeight*d;render()}addEventListener('resize',resize);resize();requestAnimationFrame(loop)};
im.src=new URL('sky.webp',document.currentScript.src).href;
})();
const input=document.querySelector('input'),empty=document.querySelector('#empty');
function filter(){
 let n=0;
 const q=input.value.toLowerCase().trim().split(/\s+/);
 for(const group of document.querySelectorAll('.year')){
 let matches=0;
 for(const el of group.querySelectorAll('article')){
 const value=el.textContent.toLowerCase();
 el.hidden=!q.every(term=>value.includes(term));
 if(!el.hidden)matches++;
 }
 group.hidden=!matches;n+=matches;
 }
 empty.hidden=n>0;document.querySelector('output').textContent=n+(n===1?' paper':' papers')
}
// Reveal the linked work even when a previous search hid its year.
for(const a of document.querySelectorAll('.bio a[href^="#"]')){
 a.addEventListener('click',()=>{input.value='';filter()})
}
function reveal(){
 const article=document.getElementById(location.hash.slice(1));
 if(article?.tagName==='ARTICLE' && article.hidden){
  input.value='';filter();article.scrollIntoView({block:'start'})
 }
}
addEventListener('hashchange',reveal);
input.oninput=filter;empty.querySelector('button').onclick=()=>{input.value='';filter();input.focus()};
document.querySelectorAll('.tools button').forEach(button=>button.onclick=()=>{
 const panel=button.parentElement.nextElementSibling;
 panel.hidden=!panel.hidden;button.setAttribute('aria-expanded',!panel.hidden)
});
document.querySelectorAll('.copy').forEach(b=>b.onclick=async()=>{
 const pre=b.previousElementSibling;
 try{await navigator.clipboard.writeText(pre.textContent);b.textContent='Copied'}catch{const range=document.createRange();range.selectNodeContents(pre);const sel=getSelection();sel.removeAllRanges();sel.addRange(range);b.textContent='Selected · Ctrl/Cmd+C'}
 setTimeout(()=>b.textContent='Copy',2400)
});
