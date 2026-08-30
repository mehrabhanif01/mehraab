/* ================================
   MEHRAB PORTFOLIO - SCRIPT
================================ */


/* ===== PAGE LOADER ===== */

window.addEventListener("load", function () {

    const loader = document.getElementById("loader");

    if (loader) {
        setTimeout(function () {
            loader.classList.add("hide");
        }, 1500);
    }

});


/* ===== SCROLL PROGRESS ===== */

const progress = document.getElementById("progress");

window.addEventListener("scroll", function () {

    if (!progress) return;

    const scrollTop = window.scrollY;

    const documentHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

    const percentage =
        (scrollTop / documentHeight) * 100;

    progress.style.width = percentage + "%";

});


/* ===== NAVBAR ===== */

const nav = document.getElementById("nav");

window.addEventListener("scroll", function () {

    if (!nav) return;

    if (window.scrollY > 50) {

        nav.style.background =
            "rgba(15, 8, 25, 0.92)";

    } else {

        nav.style.background =
            "rgba(15, 8, 25, 0.72)";

    }

});


/* ===== MOBILE MENU ===== */

const menuBtn =
    document.getElementById("menuBtn");

const mobileMenu =
    document.getElementById("mobileMenu");


if (menuBtn && mobileMenu) {

    menuBtn.addEventListener("click", function () {

        mobileMenu.classList.toggle("show");

    });


    const mobileLinks =
        mobileMenu.querySelectorAll("a");

    mobileLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            mobileMenu.classList.remove("show");

        });

    });

}


/* ===== ACTIVE NAV LINK ===== */

const sections =
    document.querySelectorAll("section[id]");

const navLinks =
    document.querySelectorAll(".nav-links a");


function updateActiveLink() {

    let current = "";

    sections.forEach(function (section) {

        const sectionTop =
            section.offsetTop - 200;

        const sectionHeight =
            section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY <
            sectionTop + sectionHeight
        ) {

            current =
                section.getAttribute("id");

        }

    });


    navLinks.forEach(function (link) {

        link.classList.remove("active");

        const href =
            link.getAttribute("href");

        if (href === "#" + current) {

            link.classList.add("active");

        }

    });

}


window.addEventListener(
    "scroll",
    updateActiveLink
);


/* ===== SCROLL REVEAL ===== */

const revealElements =
    document.querySelectorAll(".reveal");


const revealObserver =
    new IntersectionObserver(
        function (entries, observer) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add(
                        "visible"
                    );

                    observer.unobserve(
                        entry.target
                    );

                }

            });

        },
        {
            threshold: 0.15
        }
    );


revealElements.forEach(function (element) {

    revealObserver.observe(element);

});


/* ===== THEME BUTTON ===== */

const themeToggle =
    document.getElementById("themeToggle");


if (themeToggle) {

    themeToggle.addEventListener(
        "click",
        function () {

            document.body.classList.toggle(
                "light-mode"
            );

            const isLight =
                document.body.classList.contains(
                    "light-mode"
                );

            if (isLight) {

                themeToggle.textContent = "☀";

            } else {

                themeToggle.textContent = "◐";

            }

        }
    );

}


/* ===== CUSTOM CURSOR ===== */

const cursor =
    document.getElementById("cursor");

const cursorRing =
    document.getElementById("cursorRing");


if (
    cursor &&
    cursorRing &&
    window.innerWidth > 650
) {

    let mouseX = 0;
    let mouseY = 0;

    let ringX = 0;
    let ringY = 0;


    document.addEventListener(
        "mousemove",
        function (event) {

            mouseX = event.clientX;
            mouseY = event.clientY;

            cursor.style.left =
                mouseX + "px";

            cursor.style.top =
                mouseY + "px";

        }
    );


    function moveCursorRing() {

        ringX +=
            (mouseX - ringX) * 0.15;

        ringY +=
            (mouseY - ringY) * 0.15;

        cursorRing.style.left =
            ringX + "px";

        cursorRing.style.top =
            ringY + "px";

        requestAnimationFrame(
            moveCursorRing
        );

    }


    moveCursorRing();


    const cursorTargets =
        document.querySelectorAll(
            "a, button, .skill-card, .project-card"
        );


    cursorTargets.forEach(function (element) {

        element.addEventListener(
            "mouseenter",
            function () {

                cursorRing.classList.add(
                    "grow"
                );

            }
        );


        element.addEventListener(
            "mouseleave",
            function () {

                cursorRing.classList.remove(
                    "grow"
                );

            }
        );

    });

}


/* ===== SMOOTH SCROLL ===== */

const anchorLinks =
    document.querySelectorAll(
        'a[href^="#"]'
    );


anchorLinks.forEach(function (link) {

    link.addEventListener(
        "click",
        function (event) {

            const targetId =
                link.getAttribute("href");

            if (
                !targetId ||
                targetId === "#"
            ) {
                return;
            }

            const target =
                document.querySelector(targetId);

            if (target) {

                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            }

        }
    );

});


/* ===== PROFILE IMAGE TILT ===== */

const profileFrame =
    document.querySelector(
        ".profile-frame"
    );


if (
    profileFrame &&
    window.innerWidth > 950
) {

    profileFrame.addEventListener(
        "mousemove",
        function (event) {

            const rect =
                profileFrame.getBoundingClientRect();

            const x =
                event.clientX - rect.left;

            const y =
                event.clientY - rect.top;

            const centerX =
                rect.width / 2;

            const centerY =
                rect.height / 2;

            const rotateX =
                ((y - centerY) / centerY) * -4;

            const rotateY =
                ((x - centerX) / centerX) * 4;

            profileFrame.style.transform =
                "perspective(1000px) " +
                "rotateX(" + rotateX + "deg) " +
                "rotateY(" + rotateY + "deg) " +
                "rotateZ(2deg) " +
                "scale(1.02)";

        }
    );


    profileFrame.addEventListener(
        "mouseleave",
        function () {

            profileFrame.style.transform =
                "rotate(4deg)";

        }
    );

}


/* ===== PROJECT CARD EFFECT ===== */

const projectCards =
    document.querySelectorAll(
        ".project-card"
    );


if (window.innerWidth > 950) {

    projectCards.forEach(function (card) {

        card.addEventListener(
            "mousemove",
            function (event) {

                const rect =
                    card.getBoundingClientRect();

                const x =
                    event.clientX - rect.left;

                const y =
                    event.clientY - rect.top;

                const centerX =
                    rect.width / 2;

                const centerY =
                    rect.height / 2;

                const rotateX =
                    ((y - centerY) / centerY) * -2;

                const rotateY =
                    ((x - centerX) / centerX) * 2;

                card.style.transform =
                    "perspective(1000px) " +
                    "rotateX(" + rotateX + "deg) " +
                    "rotateY(" + rotateY + "deg) " +
                    "translateY(-6px)";

            }
        );


        card.addEventListener(
            "mouseleave",
            function () {

                card.style.transform = "";

            }
        );

    });

}


/* ===== SKILL CARD GLOW ===== */

const skillCards =
    document.querySelectorAll(
        ".skill-card"
    );


skillCards.forEach(function (card) {

    card.addEventListener(
        "mousemove",
        function (event) {

            const rect =
                card.getBoundingClientRect();

            const x =
                event.clientX - rect.left;

            const y =
                event.clientY - rect.top;

            card.style.background =
                "radial-gradient(" +
                "circle at " +
                x + "px " +
                y + "px, " +
                "rgba(168, 85, 247, 0.13), " +
                "rgba(255, 255, 255, 0.035) 45%" +
                ")";

        }
    );


    card.addEventListener(
        "mouseleave",
        function () {

            card.style.background = "";

        }
    );

});


/* ===== CONTACT FORM ===== */

const contactForm =
    document.getElementById("contactForm");

const formMessage =
    document.getElementById("formMessage");


if (contactForm) {

    contactForm.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();

            const nameInput =
                contactForm.querySelector(
                    'input[name="name"]'
                );

            const emailInput =
                contactForm.querySelector(
                    'input[name="email"]'
                );

            const messageInput =
                contactForm.querySelector(
                    'textarea[name="message"]'
                );


            if (
                !nameInput ||
                !emailInput ||
                !messageInput
            ) {
                return;
            }


            const name =
                nameInput.value.trim();

            const email =
                emailInput.value.trim();

            const message =
                messageInput.value.trim();


            if (
                !name ||
                !email ||
                !message
            ) {

                if (formMessage) {

                    formMessage.textContent =
                        "Please fill in all fields.";

                    formMessage.style.color =
                        "#f87171";

                }

                return;

            }


            if (formMessage) {

                formMessage.textContent =
                    "Message submitted successfully! ✓";

                formMessage.style.color =
                    "#4ade80";

            }


            contactForm.reset();

        }
    );

}


/* ===== ESCAPE KEY ===== */

document.addEventListener(
    "keydown",
    function (event) {

        if (event.key === "Escape") {

            if (mobileMenu) {

                mobileMenu.classList.remove(
                    "show"
                );

            }

        }

    }
);


/* ===== CONSOLE ===== */

console.log(
    "Mehrab Portfolio loaded successfully!"
);