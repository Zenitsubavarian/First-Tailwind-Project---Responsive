function smooth(){
    const lenis = new Lenis({
  duration: 1.2,
  smoothWheel: true,
});

function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}

requestAnimationFrame(raf);

lenis.on("scroll", ScrollTrigger.update);

gsap.ticker.add((time) => {
  lenis.raf(time * 1000);
});
}
setTimeout(smooth,2000)
gsap.ticker.lagSmoothing(0);

function loadingscreen() {
    const video = document.querySelector("#video");

    gsap.to(video, {
        yPercent: -100,
        opacity: 0,
        duration: 1,
        ease: "power4.inOut",
        onComplete: () => {
            video.remove();
        }
    });
}

setTimeout(loadingscreen, 500);
const opa = document.querySelector("#cursor")
const playbg = document.querySelector("#bgvideo")
const pfp = document.querySelector("#profile")
const navbar = document.querySelector(".buradmi")
const change = document.querySelectorAll(".changes")
const arrow = document.querySelector("#break")
const alter = document.querySelector(".techno")
const color = document.querySelectorAll(".words")
const border = document.querySelector(".backdrop")
pfp.addEventListener("mouseenter", () => {
    gsap.to(playbg, {
        opacity: 0.6,
    })
    gsap.to(navbar, {
        borderColor: "#fff",
        duration: 0.4,
    });
    gsap.to(opa, {
        opacity: 0,
        duration: 0.3,
    })
    gsap.to(alter,{
        color:"#ffffff",
        duration:1,
    })
    color.forEach((item)=>{
        gsap.to(color,{
        color:"#ffffff",
        duration:1,
    })
    })
    gsap.to(border,{
        borderColor:"white"
    })
    gsap.to(arrow, {
        opacity: 0,
        duration: 0.2,
        onComplete: () => {
            arrow.src = "battery2.svg";
            gsap.to(arrow, {
                opacity: 1,
                duration: 0.3,
                ease: "power2.out"
            });
        }
    });
    change.forEach((item) => {
        gsap.to(item, {
            opacity: 0,
            duration: 0.2,
            onComplete: () => {
                item.src = "whitekeys.svg";

                gsap.to(item, {
                    opacity: 1,
                    duration: 1,
                    ease: "expo.out",
                    scale: 0.6,
                });
            }
        });
    });
    playbg.play();
})
pfp.addEventListener("mouseleave", () => {
    gsap.to(playbg, {
        opacity: 0,
    })
    gsap.to(navbar, {
        borderColor: "black",
        duration: 0.4,
    });
    gsap.to(opa, {
        opacity: 1,
        duration: 0.3,
    })
    gsap.to(alter,{
        color:"#000000",
        duration:1,
        scrub:2,
    })
    color.forEach((item)=>{
        gsap.to(color,{
        color:"#000000",
        duration:1,
    })
    })
    gsap.to(border,{
        borderColor:"black"
    })
    gsap.to(arrow, {
        opacity: 0,
        duration: 0.2,
        onComplete: () => {
            arrow.src = "battery-bolt-svgrepo-com.svg";

            gsap.to(arrow, {
                opacity: 1,
                duration: 0.3,
                ease: "power2.out"
            });
        }
    });
    change.forEach((item) => {
        gsap.to(item, {
            opacity: 0,
            duration: 0.2,
            onComplete: () => {
                item.src = "cursor-alt-svgrepo-com.svg";
                gsap.to(item, {
                    opacity: 1,
                    duration: 1,
                    scale: 1,
                    ease: "expo.out"
                });
            }
        });
    });
    playbg.stop();
    playbg.currentTime = 0;
})

const dark = document.getElementById('darkmode');
const nav = document.querySelector('nav');
const page1 = document.getElementById('page1');

dark.addEventListener("click", () => {
    nav.classList.toggle('bg-lime-400');
    nav.classList.toggle('bg-gray-400');
    page1.classList.toggle('bg-white');
    page1.classList.toggle('bg-black');
});


const cursor = document.querySelector("#cursor")
const main = document.querySelector("main")
main.addEventListener("mousemove", (dets) => {
    gsap.to(cursor, {
        x: dets.clientX - cursor.offsetWidth / 2,
        y: dets.clientY - cursor.offsetHeight / 2,
        ease: "elastic.out(1,0.75)",
        duration: 1.2,
        display: "block"
    })
})

const typed = new Typed("#element", {
    strings: [
        "Frontend Developer",
        "React Developer",
        "Creative Coder",
        "UI Engineer"
    ],
    typeSpeed: 70,
    backSpeed: 40,
    backDelay: 1200,
    loop: true,
    showCursor: true,
    cursorChar: "|",
    smartBackspace: true
});


const logos = document.querySelectorAll(".lang");
const time = gsap.timeline({
    repeat: -1
});

logos.forEach((logo) => {
    time.to(logo, {
        scale: 1.2,
        duration: 2,
        scrub: 2

    })

        .to(logo, {
            scale: 1,
            duration: 0.9,
            scrub: 2
        })
})

document.addEventListener("mousemove", (e) => {

    const x = (e.clientX - window.innerWidth / 2) / 30;
    const y = (e.clientY - window.innerHeight / 2) / 30;

    gsap.to("#bg", {
        x: x,
        y: y,
        duration: 0.5
    });

});
const langContainer = document.querySelector("#langs");
langContainer.addEventListener("mouseenter", () => {
    time.pause();
});
langContainer.addEventListener("mouseleave", () => {
    time.play();
});
logos.forEach((logo) => {

    logo.addEventListener("mouseenter", () => {

        gsap.to(logo, {
            scale: 1.3,
            duration: .3,
            ease: "back.out(2)"
        })

    })

    logo.addEventListener("mouseleave", () => {

        gsap.to(logo, {
            scale: 1,
            duration: .3
        })

    })

})
document.querySelectorAll(".first").forEach(item => {
    const title = item.querySelector("h1");
    const image = item.querySelector("img:last-child");

    title.addEventListener("mouseenter", () => {
        image.style.opacity = "1";
    });

    title.addEventListener("mouseleave", () => {
        image.style.opacity = "0";
    });
});
const header = document.querySelector("#heading")
header.addEventListener("mouseenter",()=>{
    gsap.to(cursor,{
        opacity:0,
        duration:0.3,
    })
})
header.addEventListener("mouseleave",()=>{
    gsap.to(cursor,{
        opacity:1,
        duration:0.5,
    })
})
const btn = document.querySelector("#btn");
const selection = document.querySelector(".thisis")
selection.addEventListener("mouseenter",()=>{
    gsap.to(cursor,{
        opacity:0,
        duration:0.3,
    })
})
selection.addEventListener("mouseleave",()=>{
    gsap.to(cursor,{
        opacity:1,
        duration:0.3,
    })
})
btn.addEventListener("mouseenter", () => {
    gsap.to("#text1", {
        y: -100,
        duration: 0.4,
        ease: "power2.out"
    });

    gsap.to("#text2", {
        y: -55,
        duration: 0.4,
        ease: "power2.out"
    });
    gsap.to(cursor,{
        opacity:0,
        duration:0.3,
    })
});

btn.addEventListener("mouseleave", () => {
    gsap.to(["#text1", "#text2"], {
        y: 0,
        duration: 0.4,
        ease: "power2.out"
    });
    gsap.to(cursor,{
        opacity:1,
        duration:0.3,
    })
});
const left = document.getElementById("left");
const centre = document.getElementById("centre");
const right = document.getElementById("right");
const render = document.getElementById("render");

left.addEventListener("click", () => {
    gsap.to(render, {
        x: "0%",
        duration: 0.4,
        ease: "power2.out",
        borderTopLeftRadius: "8px",
        borderBottomLeftRadius: "8px",
        borderTopRightRadius: "0px",
        borderBottomRightRadius: "0px",
    });
});

centre.addEventListener("click", () => {
    gsap.to(render, {
        x: "100%",
        duration: 0.4,
        ease: "power2.out",
        borderRadius: "8px",
    });
});

right.addEventListener("click", () => {
    gsap.to(render, {
        x: "200%",
        duration: 0.4,
        ease: "power2.out",
        borderTopLeftRadius: "0px",
        borderBottomLeftRadius: "0px",
        borderTopRightRadius: "8px",
        borderBottomRightRadius: "8px",
    });
});
function type(){
    new Typed("#element2", {
  strings: [
    "Built a responsive music player inspired by Dominic Fike, featuring dynamic song selection, real-time lyrics rendering, album artwork updates, custom audio controls, and a mobile-friendly navigation interface using HTML, CSS, and JavaScript."
  ],
  typeSpeed: 1,
  showCursor: false,
  cursorChar: "|",
});
}
function type2(){
    new Typed("#element2", {
  strings: [
    "An immersive Anime Awards website featuring smooth scrolling, cinematic GSAP animations, interactive hover effects, custom cursors, Swiper-powered studio showcases, and a fully responsive modern interface."
  ],
  typeSpeed: 1,
  showCursor: false,
  cursorChar: "|",
});
}
function type3(){
    new Typed("#element2", {
  strings: [
    "A premium AI agency website inspired by Lazarev, featuring smooth scrolling, cinematic GSAP animations, interactive cursors, hover-driven previews, dynamic marquees, video interactions, responsive navigation, and a polished modern UI/UX experience."
  ],
  typeSpeed: 1,
  showCursor: false,
  cursorChar: "|",
});
}
const projects = [
{
    title: "Dominic Fike - Project",
    video: "firstpro.mp4",
    paragraph:
    "Built a responsive music player inspired by Dominic Fike, featuring dynamic song selection, real-time lyrics rendering, album artwork updates, custom audio controls, and a mobile-friendly navigation interface using HTML, CSS, and JavaScript.",
    demo:"https://mellow-tulumba-fb8674.netlify.app/",
    languages:[
        {
            name:"JAVA",
            percent:62.38,
            color:"bg-yellow-500"
        },
        {
            name:"HTML",
            percent:37.62,
            color:"bg-orange-500"
        }
    ]
},
{
    title:"Anime Awards",
    video:"secondpro.mp4",
    paragraph:
    "An immersive Anime Awards website featuring smooth scrolling, cinematic GSAP animations, interactive hover effects, custom cursors, Swiper-powered studio showcases, and a fully responsive modern interface.",
    demo:"https://papaya-praline-7f0fb1.netlify.app/",
    languages:[
        {
            name:"HTML",
            percent:15,
            color:"bg-orange-500"
        },
        {
            name:"CSS",
            percent:35,
            color:"bg-blue-500"
        },
        {
            name:"JavaScript",
            percent:50,
            color:"bg-yellow-500"
        }
    ]
},
{
    title:"LazaRev Pro",
    video:"thirdpro.mp4",
    paragraph:
    "A premium AI agency website inspired by Lazarev, featuring smooth scrolling, cinematic GSAP animations, interactive cursors, hover-driven previews, dynamic marquees, video interactions, responsive navigation, and a polished modern UI/UX experience.",
    demo:"https://merry-selkie-ebc040.netlify.app/",
    languages:[
        {
            name:"HTML",
            percent:15,
            color:"bg-orange-500"
        },
        {
            name:"Tailwind",
            percent:30,
            color:"bg-cyan-500"
        },
        {
            name:"JavaScript",
            percent:55,
            color:"bg-yellow-500"
        }
    ]
}
];
let currentProject = 0;
let typing = null;
let pageEntered = false;
const title = document.querySelector("#upper h1");
const video = document.querySelector(".thisis");
const paragraph = document.querySelector("#element2");
const languageDiv = document.querySelector("#perce");
const demoBtn = document.querySelector("#btn");
const leftwa = document.querySelector(".left");
const rightwa = document.querySelector(".right");
function typeWriter(text){
    if(typing){
        typing.destroy();
        typing = null;
    }
    paragraph.innerHTML = "";
    typing = new Typed("#element2",{
        strings:[text],
        typeSpeed:1,
        showCursor:false,
        startDelay:150
    });
}
function renderProject(index){
    const project = projects[index];
    gsap.to("#banner",{
        opacity:0,
        y:40,
        duration:0.3,
        onComplete:()=>{
            title.textContent = project.title;
            video.pause();
            video.src = project.video;
            video.load();
            video.play();
            demoBtn.href = project.demo;
            languageDiv.innerHTML = "";
            project.languages.forEach(lang=>{
                const div = document.createElement("div");
                div.className =
                `${lang.color} h-10 rounded-full flex items-center justify-center text-white font-['Convergence']`;

                div.style.width = `${lang.percent}%`;

                div.textContent =
                `${lang.name} - ${lang.percent}%`;

                languageDiv.appendChild(div);
            });
            gsap.fromTo("#banner",
            {
                opacity:0,
                y:40
            },
            {
                opacity:1,
                y:0,
                duration:0.45
            });
            if(pageEntered){
                typeWriter(project.paragraph);
            }
        }
    });
}
ScrollTrigger.create({
    trigger:"#page2",
    start:"top 80%",
    once:true,
    onEnter:()=>{
        pageEntered = true;
        typeWriter(projects[currentProject].paragraph);
    }
});
rightwa.addEventListener("click",()=>{
    currentProject++;
    if(currentProject >= projects.length){
        currentProject = 0;
    }
    renderProject(currentProject);
});
leftwa.addEventListener("click",()=>{
    currentProject--;

    if(currentProject < 0){
        currentProject = projects.length-1;
    }
    renderProject(currentProject);
});
renderProject(currentProject);
