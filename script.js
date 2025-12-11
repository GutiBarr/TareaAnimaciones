gsap.registerPlugin(ScrollTrigger);

const timelineHero = gsap.timeline();

timelineHero
    .to(".titulo-principal", {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "power2.out"
    })
    .to(".subtitulo", {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "power2.out"
    }, "-=0.5")
    .to(".imagen-hero", {
        opacity: 1,
        scale: 1,
        duration: 1,
        ease: "back.out(1.7)"
    }, "-=0.5");

gsap.to(".titulo-seccion", {
    opacity: 1,
    y: 0,
    duration: 1,
    scrollTrigger: {
        trigger: ".titulo-seccion",
        start: "top 80%",
        end: "top 50%",
        toggleActions: "play none none none"
    }
});

gsap.from(".tarjeta-1", {
    x: -300,
    opacity: 0,
    duration: 1,
    scrollTrigger: {
        trigger: ".tarjetas",
        start: "top 75%",
        end: "top 50%",
        toggleActions: "play none none none"
    }
});

gsap.from(".tarjeta-2", {
    x: 300,
    opacity: 0,
    duration: 1,
    delay: 0.2,
    scrollTrigger: {
        trigger: ".tarjetas",
        start: "top 75%",
        end: "top 50%",
        toggleActions: "play none none none"
    }
});

gsap.from(".tarjeta-3", {
    x: -300,
    opacity: 0,
    duration: 1,
    delay: 0.4,
    scrollTrigger: {
        trigger: ".tarjetas",
        start: "top 75%",
        end: "top 50%",
        toggleActions: "play none none none"
    }
});

gsap.from(".tarjeta-4", {
    x: 300,
    opacity: 0,
    duration: 1,
    delay: 0.6,
    scrollTrigger: {
        trigger: ".tarjetas",
        start: "top 75%",
        end: "top 50%",
        toggleActions: "play none none none"
    }
});

gsap.to(".titulo-cta", {
    opacity: 1,
    duration: 1,
    scrollTrigger: {
        trigger: ".titulo-cta",
        start: "top 80%",
        toggleActions: "play none none none"
    }
});

gsap.to(".boton-cta", {
    scale: 1.1,
    duration: 0.8,
    repeat: -1,
    yoyo: true,
    ease: "power1.inOut"
});

gsap.to("#pie-pagina", {
    opacity: 1,
    y: 0,
    duration: 1,
    scrollTrigger: {
        trigger: "#pie-pagina",
        start: "top 90%",
        toggleActions: "play none none none"
    }
});
