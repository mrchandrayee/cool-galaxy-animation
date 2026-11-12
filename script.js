const canvas = document.querySelector("#galaxy");
const ctx = canvas.getContext("2d", { alpha: false });
const pauseButton = document.querySelector("#pauseButton");
const burstButton = document.querySelector("#burstButton");
const speedInput = document.querySelector("#speed");

const TAU = Math.PI * 2;
const state = {
  width: 0, height: 0, dpr: 1, time: 0, last: 0,
  paused: false, speed: Number(speedInput.value),
  pointerX: 0, pointerY: 0, pointerActive: false,
  burst: 0, stars: [], dust: []
};

const rand = (min, max) => min + Math.random() * (max - min);
const clamp = (v, min, max) => Math.max(min, Math.min(max, v));

function resize() {
  const rect = canvas.getBoundingClientRect();
  state.dpr = Math.min(window.devicePixelRatio || 1, 2);
  state.width = rect.width;
  state.height = rect.height;
  canvas.width = Math.round(rect.width * state.dpr);
  canvas.height = Math.round(rect.height * state.dpr);
  ctx.setTransform(state.dpr, 0, 0, state.dpr, 0, 0);
  createParticles();
}

function createParticles() {
  const count = Math.round(clamp(state.width * state.height / 470, 900, 2600));
  state.stars = [];
  state.dust = [];
  for (let i = 0; i < count; i++) {
    const arm = Math.floor(Math.random() * 4);
    const radius = Math.pow(Math.random(), 0.62) * 0.49 + 0.015;
    const spread = rand(-0.24, 0.24) * (0.3 + radius);
    const angle = arm * TAU / 4 + radius * 17 + spread;
    const size = Math.pow(Math.random(), 4) * 1.65 + 0.18;
    const palette = Math.random();
    const color = palette < .55 ? [255, 218, 196] : palette < .78 ? [255, 174, 130] : palette < .91 ? [205, 170, 255] : [152, 190, 255];
    state.stars.push({ radius, angle, size, color, alpha: rand(.2,.95), phase: rand(0,TAU), twinkle: rand(.4,2.4) });
  }
  for (let i = 0; i < 240; i++) {
    state.dust.push({ angle: rand(0,TAU), radius: rand(.1,.54), size: rand(.4,2.2), alpha: rand(.05,.24) });
  }
}

function drawBackground() {
  const { width:w, height:h } = state;
  const bg = ctx.createRadialGradient(w*.5,h*.5,0,w*.5,h*.5,Math.max(w,h)*.7);
  bg.addColorStop(0,"#17101b"); bg.addColorStop(.45,"#090711"); bg.addColorStop(1,"#020207");
  ctx.fillStyle = bg; ctx.fillRect(0,0,w,h);
}

function drawGalaxy(dt) {
  const {width:w,height:h,stars,time} = state;
  const cx=w*.5, cy=h*.5;
  const scale=Math.min(w,h)*.86;
  const rotation=time*.105;
  const pointerShiftX=state.pointerActive?(state.pointerX-cx)*.025:0;
  const pointerShiftY=state.pointerActive?(state.pointerY-cy)*.025:0;
  const pulse=1+Math.sin(time*.55)*.018;

  // Soft galactic halo and bright central bulge.
  ctx.save();
  ctx.translate(cx+pointerShiftX,cy+pointerShiftY);
  ctx.rotate(rotation*.12);
  const halo=ctx.createRadialGradient(0,0,0,0,0,scale*.52);
  halo.addColorStop(0,"#ffd7a0"); halo.addColorStop(.025,"#f5a96caa"); halo.addColorStop(.11,"#b76b8c42"); halo.addColorStop(.42,"#6d4b9630"); halo.addColorStop(1,"#09071100");
  ctx.fillStyle=halo; ctx.beginPath(); ctx.ellipse(0,0,scale*.52,scale*.23,0,0,TAU); ctx.fill();

  // Four logarithmic spiral arms made from individually twinkling stars.
  ctx.globalCompositeOperation="screen";
  for (const s of stars) {
    const r=s.radius*scale*pulse;
    const angle=s.angle+rotation*(1.15-s.radius*.5);
    let x=Math.cos(angle)*r;
    let y=Math.sin(angle)*r*.48;
    const warp=Math.sin(s.radius*34-time*.8+s.phase)*scale*.002;
    x+=Math.cos(angle+1.5)*warp;
    y+=Math.sin(angle+1.5)*warp*.5;
    const twinkle=.55+.45*Math.sin(time*s.twinkle+s.phase);
    const a=s.alpha*twinkle;
    const [red,green,blue]=s.color;
    ctx.fillStyle=`rgba(${red},${green},${blue},${a})`;
    ctx.beginPath(); ctx.arc(x,y,s.size*(.7+twinkle*.5),0,TAU); ctx.fill();
    if(s.size>1.25 && a>.55){
      ctx.strokeStyle=`rgba(${red},${green},${blue},${a*.25})`;
      ctx.lineWidth=.45;ctx.beginPath();ctx.moveTo(x-2,y);ctx.lineTo(x+2,y);ctx.moveTo(x,y-2);ctx.lineTo(x,y+2);ctx.stroke();
    }
  }

  // Fine dust clouds trace the disk.
  for(const d of state.dust){
    const a=d.angle+rotation*.8+d.radius*7;
    const r=d.radius*scale;
    const x=Math.cos(a)*r, y=Math.sin(a)*r*.48;
    ctx.fillStyle=`rgba(255,190,151,${d.alpha})`;
    ctx.beginPath();ctx.arc(x,y,d.size,0,TAU);ctx.fill();
  }

  // Core bloom and a bright central nucleus.
  const core=ctx.createRadialGradient(0,0,0,0,0,scale*.09);
  core.addColorStop(0,"#fff5d9");core.addColorStop(.08,"#ffe0ad");core.addColorStop(.22,"#ffb17caa");core.addColorStop(.52,"#df81a344");core.addColorStop(1,"#d77bb000");
  ctx.fillStyle=core;ctx.beginPath();ctx.arc(0,0,scale*.09,0,TAU);ctx.fill();
  ctx.fillStyle="#fff5dc";ctx.shadowColor="#ffc58f";ctx.shadowBlur=22;
  ctx.beginPath();ctx.arc(0,0,Math.max(1.2,scale*.0035),0,TAU);ctx.fill();ctx.shadowBlur=0;

  // Occasional supernova shockwave.
  if(state.burst>0){
    const progress=1-state.burst;
    ctx.strokeStyle=`rgba(255,216,180,${state.burst*.55})`;
    ctx.lineWidth=1.5;
    ctx.beginPath();ctx.ellipse(0,0,scale*(.04+progress*.62),scale*(.02+progress*.29),0,0,TAU);ctx.stroke();
    state.burst=Math.max(0,state.burst-dt*.42);
  }
  ctx.restore();
  ctx.globalCompositeOperation="source-over";
}

function animate(timestamp) {
  if(!state.last)state.last=timestamp;
  const dt=Math.min((timestamp-state.last)/1000,.05);
  state.last=timestamp;
  if(!state.paused)state.time+=dt*state.speed;
  drawBackground();
  drawGalaxy(dt);
  requestAnimationFrame(animate);
}

canvas.addEventListener("pointermove",event=>{
  const rect=canvas.getBoundingClientRect();
  state.pointerX=event.clientX-rect.left;
  state.pointerY=event.clientY-rect.top;
  state.pointerActive=true;
});
canvas.addEventListener("pointerleave",()=>state.pointerActive=false);

pauseButton.addEventListener("click",()=>{
  state.paused=!state.paused;
  pauseButton.setAttribute("aria-pressed",String(state.paused));
  pauseButton.innerHTML=state.paused?'▶ <span>Resume</span>':'Ⅱ <span>Pause</span>';
});
burstButton.addEventListener("click",()=>{state.burst=1;});
speedInput.addEventListener("input",()=>{state.speed=Number(speedInput.value);});
window.addEventListener("resize",resize);
resize();
requestAnimationFrame(animate);
