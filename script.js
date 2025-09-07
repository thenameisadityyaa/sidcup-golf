var crsr = document.querySelector("#cursor")
var blr = document.querySelector("#cursor-b")
document.addEventListener("mousemove",(dets)=>{
    crsr.style.left = dets.x+30+ "px"
    crsr.style.top = dets.y+"px"
    blr.style.left = dets.x-200 +"px"
    blr.style.top = dets.y-200+"px"
})


gsap.to("#nav",{
    backgroundColor : "#000",
    duration: 0.5,
    height:"100px",
    scrollTrigger:{
        trigger:"#nav",
        scroller:"body",
        // markers: true,
        start: "top -10%",
        end: "top -11%",
        scrub: 1
    }
})

gsap.to("#main",{
    backgroundColor: "#000",
    scrollTrigger: {
        trigger: "#main",
        scroller:"body",
        start: "top -25%",
        end: "top -70%",
        scrub: "2"
        // markers:true,
    }
})

var h4all = document.querySelectorAll("#nav h4, .overlay");
h4all.forEach((elem)=>{
    elem.addEventListener("mouseenter",function(){
        crsr.style.scale = 3;
        crsr.style.border = "0.2px solid #fff"
        crsr.style.backgroundColor = "transparent";
    })
    elem.addEventListener("mouseleave",function(){
        crsr.style.scale = 1;
        crsr.style.border = "0px solid #95C11E"
        crsr.style.backgroundColor = "#95C11E";
    })

    gsap.from("#about-us,#about-us img, about-us-in",{
        y:50,
        opacity:0,
        duration:1,
        scrollTrigger:{
            trigger:"#about-us",
            scroller:"body",
            // markers:true,
            start:"top 70%",
            end:"top 40%",
            scrub:1
        }
    })
    
    gsap.from("#colon1",{
        y:-70,
        x:-70,
        scrollTrigger:{
            trigger:"#colon1",
            scroller:"body",
            markers:true,
            start:"top 55%",
            end:"top 45%",
            scrub:1
        }
    })
    gsap.from("#colon2",{
        y:70,
        x:70,
        scrollTrigger:{
            trigger:"#colon1",
            scroller:"body",
            markers:true,
            start:"top 55%",
            end:"top 45%",
            scrub:1
        }
    })
})