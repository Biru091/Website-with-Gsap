var tl=gsap.timeline()
tl.from(".icon",{
    y:-30,
    duration:0.3,
    delay:0.2,
    opacity:0,
})
tl.from(".navopt h2 , .navopt button",{
    y:-30,
    duration:0.4,
    opacity:0,
    stagger:0.15,
})
tl.from(".center1 h2",{
    x:-100,
    opacity:0,
    duration:0.4,
})
tl.from(".center1 p",{
    x:-100,
        duration:0.4,

    opacity:0,
})
tl.from(".center1 button",{
    x:-100,
    opacity:0,
        duration:0.4,

})
tl.from(".center2 img",{
    x:-100,
    opacity:0,
        duration:0.4,

},"-=1.2")
tl.from(".images img",{
    y:20,
    opacity:0,
    duration:0.4,
    stagger:0.1

})
gsap.from(".text button",{
    opacity:0,
    duration:0.4,
    delay:0.3,
    x:-100,
    scrollTrigger:{
        trigger:".text button",
        start:"top 60%",
        end:"top 0%",
        markers:true,
        scrub:2,
    }
})


var tl2=gsap.timeline({
    scrollTrigger:{
        trigger:".container",
        scroller:"body",
        start:"top 50%",
        end:"top 0%",
        markers:true,
            scrub:2,

    }
})
tl2.from(".elem.a",{
    opacity:0,
    x:-100,
    duration:1.5,

},"abc")
tl2.from(".elem.b",{
    opacity:0,
    x:100,

    duration:1.5,

},"abc")
tl2.from(".elem.c",{
    opacity:0,
    x:-100,
    duration:1.5,

},"cde")
tl2.from(".elem.d",{
    opacity:0,
    x:100,
    duration:1.5,

},"cde")