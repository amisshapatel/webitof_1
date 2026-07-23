// Cursor Glow

const glow = document.querySelector(".cursor-glow");

document.addEventListener("mousemove",(e)=>{
  glow.style.left = e.clientX - 125 + "px";
  glow.style.top = e.clientY - 125 + "px";
});

// Counter Animation

const counters = document.querySelectorAll(".counter");

counters.forEach(counter=>{

  const updateCounter=()=>{

    const target=+counter.dataset.target;
    const current=+counter.innerText;

    const increment=target/80;

    if(current<target){
      counter.innerText=Math.ceil(
      current+increment
      );

      setTimeout(updateCounter,20);
    }
    else{
      counter.innerText=target;
    }

  };

  updateCounter();

});

// Countdown

const countdown=document.getElementById(
"countdown"
);

const endDate=new Date();
endDate.setDate(endDate.getDate()+15);

function updateCountdown(){

const now=new Date();

const diff=endDate-now;

const days=Math.floor(
diff/(1000*60*60*24)
);

const hours=Math.floor(
(diff%(1000*60*60*24))
/
(1000*60*60)
);

const mins=Math.floor(
(diff%(1000*60*60))
/
(1000*60)
);

countdown.innerHTML=
`${days}d ${hours}h ${mins}m`;

}

setInterval(updateCountdown,1000);

updateCountdown();

// Swiper

new Swiper(".mySwiper",{

loop:true,

autoplay:{
delay:3000,
disableOnInteraction:false
},

spaceBetween:30,

breakpoints:{
768:{
slidesPerView:2
},
1024:{
slidesPerView:3
}
}

});

// GSAP

gsap.registerPlugin(
ScrollTrigger
);

gsap.from(".hero-content",{
opacity:0,
x:-100,
duration:1.2
});

gsap.from(".hero-image",{
opacity:0,
x:100,
duration:1.2
});

gsap.utils.toArray("section").forEach(
(section)=>{

gsap.from(section,{
scrollTrigger:{
trigger:section,
start:"top 80%"
},
opacity:0,
y:80,
duration:1
});

});

// Floating Cards

gsap.to(".card1",{
y:-15,
repeat:-1,
yoyo:true,
duration:2
});

gsap.to(".card2",{
y:15,
repeat:-1,
yoyo:true,
duration:2
});

// Navbar Background

window.addEventListener("scroll",()=>{

const nav=document.querySelector(
".navbar"
);

if(window.scrollY>50){
nav.style.background=
"rgba(5,8,22,.95)";
}
else{
nav.style.background=
"rgba(0,0,0,.2)";
}

});