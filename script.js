/* =========================================
   ELEMENTS
========================================= */

const openSurprise =
    document.getElementById("openSurprise");

const cardSection =
    document.getElementById("cardSection");

const cards =
    document.querySelectorAll(".memory-card");

const modal =
    document.getElementById("messageModal");

const modalTitle =
    document.getElementById("modalTitle");

const modalMessage =
    document.getElementById("modalMessage");

const closeModal =
    document.getElementById("closeModal");

const continueOne =
    document.getElementById("continueOne");

const wishCards =
    document.querySelectorAll(".wish-card");

const wishResult =
    document.getElementById("wishResult");

const wishText =
    document.getElementById("wishText");

const continueTwo =
    document.getElementById("continueTwo");

const revealSection =
    document.getElementById("revealSection");

const showLetter =
    document.getElementById("showLetter");

const letterSection =
    document.getElementById("letterSection");


/* =========================================
   SMALL PARTICLE BURST
========================================= */

function createBurst(x, y) {

    const symbols = [
        "·",
        "✦",
        "✧",
        "♡"
    ];

    for (let i = 0; i < 20; i++) {

        const particle =
            document.createElement("span");

        particle.textContent =
            symbols[
                Math.floor(
                    Math.random() *
                    symbols.length
                )
            ];

        particle.style.position =
            "fixed";

        particle.style.left =
            x + "px";

        particle.style.top =
            y + "px";

        particle.style.zIndex =
            "200";

        particle.style.pointerEvents =
            "none";

        particle.style.color =
            "#4f8a5b";

        particle.style.fontSize =
            (Math.random() * 10 + 8) +
            "px";

        document.body.appendChild(
            particle
        );


        const angle =
            Math.random() *
            Math.PI *
            2;

        const distance =
            Math.random() *
            150 +
            50;

        const targetX =
            Math.cos(angle) *
            distance;

        const targetY =
            Math.sin(angle) *
            distance;


        particle.animate(

            [

                {
                    transform:
                        "translate(-50%, -50%) scale(0)",

                    opacity: 0

                },

                {
                    transform:
                        "translate(-50%, -50%) scale(1)",

                    opacity: 1

                },

                {
                    transform:
                        `translate(
                            calc(-50% + ${targetX}px),
                            calc(-50% + ${targetY}px)
                        )
                        scale(.2)`,

                    opacity: 0

                }

            ],

            {

                duration:
                    900 +
                    Math.random() *
                    500,

                easing:
                    "cubic-bezier(.2,.8,.3,1)"

            }

        );


        setTimeout(
            () => particle.remove(),
            1500
        );

    }

}


/* =========================================
   OPEN MAIN SURPRISE
========================================= */

openSurprise.addEventListener(
    "click",
    () => {

        const rect =
            openSurprise.getBoundingClientRect();

        createBurst(
            rect.left +
            rect.width / 2,

            rect.top +
            rect.height / 2
        );


        openSurprise.style.transform =
            "scale(.8)";

        openSurprise.style.opacity =
            "0";


        setTimeout(() => {

            cardSection.scrollIntoView({
                behavior: "smooth"
            });

        }, 350);


        /* CARDS BURST OUT */

        cards.forEach(
            (card, index) => {

                setTimeout(
                    () => {

                        card.classList.add(
                            "visible"
                        );

                    },

                    250 +
                    index * 100

                );

            }
        );

    }
);


/* =========================================
   CARD MODALS
========================================= */

cards.forEach(card => {

    card.addEventListener(
        "click",
        () => {

            const title =
                card.dataset.title;

            const message =
                card.dataset.message;

            const icon =
                card.querySelector(
                    ".card-icon"
                ).textContent;


            modalTitle.textContent =
                title;

            modalMessage.textContent =
                message;

            document.getElementById(
                "modalIcon"
            ).textContent =
                icon;


            modal.classList.add(
                "active"
            );

            document.body.style.overflow =
                "hidden";

        }
    );

});


/* =========================================
   CLOSE MODAL
========================================= */

function closeMessage() {

    modal.classList.remove(
        "active"
    );

    document.body.style.overflow =
        "";

}


closeModal.addEventListener(
    "click",
    closeMessage
);


document
    .querySelector(".modal-backdrop")
    .addEventListener(
        "click",
        closeMessage
    );


/* =========================================
   CONTINUE TO WISH SECTION
========================================= */

continueOne.addEventListener(
    "click",
    () => {

        document
            .getElementById("wishSection")
            .scrollIntoView({
                behavior: "smooth"
            });

    }
);


/* =========================================
   WISH OPTIONS
========================================= */

const wishes = [

    "I hope this year gives you more moments where you laugh so hard you forget what you were worried about.",

    "A little reminder: you deserve friendships, memories and happiness that feel easy and genuine.",

    "Your surprise is simple: I hope the person you become this year makes you even prouder of the person you already are."

];


wishCards.forEach(
    (card, index) => {

        card.addEventListener(
            "click",
            () => {

                wishText.textContent =
                    wishes[index];

                wishResult.classList.add(
                    "show"
                );


                wishCards.forEach(
                    item => {

                        item.style.opacity =
                            ".45";

                    }
                );


                card.style.opacity =
                    "1";


                continueTwo.classList.remove(
                    "hidden"
                );


                const rect =
                    card.getBoundingClientRect();

                createBurst(
                    rect.left +
                    rect.width / 2,

                    rect.top +
                    rect.height / 2
                );

            }
        );

    }
);


/* =========================================
   CONTINUE TO BIRTHDAY REVEAL
========================================= */

continueTwo.addEventListener(
    "click",
    () => {

        revealSection.scrollIntoView({
            behavior: "smooth"
        });

    }
);


/* =========================================
   FINAL LETTER
========================================= */

showLetter.addEventListener(
    "click",
    () => {

        const rect =
            showLetter.getBoundingClientRect();

        createBurst(
            rect.left +
            rect.width / 2,

            rect.top +
            rect.height / 2
        );


        setTimeout(
            () => {

                letterSection.scrollIntoView({
                    behavior: "smooth"
                });

            },

            300
        );

    }
);


/* =========================================
   ESCAPE CLOSE
========================================= */

document.addEventListener(
    "keydown",
    event => {

        if (
            event.key === "Escape"
        ) {

            closeMessage();

        }

    }
);