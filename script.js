const modal = document.querySelector(".modal");
const closeBtn = document.querySelector(".close");

const modalImage = document.querySelector(".modal-image");
const modalTitle = document.querySelector(".modal-content h2");
const modalType = document.querySelector(".modal-content .type");
const modalDescription = document.querySelector(".modal-content .description");

const buttons = document.querySelectorAll(".details-btn");

const paintings = [
    {
        image: "images/art1.jpg",
        title: "Whispers of the Night",
        type: "Oil Painting",
        description: "A peaceful night scene where glowing lights illuminate the darkness, capturing the quiet beauty of still moments beneath the open sky."
    },
    {
        image: "images/art2.jpg",
        title: "Authentic Beauty",
        type: "Charcoal Portrait",
        description: "A charcoal portrait celebrating confidence, individuality, and the timeless elegance of natural beauty."
    },
    {
        image: "images/art3.jpg",
        title: "Whispers of the Eyes",
        type: "Illustrative Sketch",
        description: "Two eyes, one embraced by the sun and the other by the moon, reflecting the balance between warmth and calm, day and night."
    },
    {
        image: "images/art4.jpg",
        title: "The Magic Of Eyes",
        type: "Expressionist Mixed-Media",

        description: "A composition that brings together the gaze of a cat, the softness of flowers, and the warmth of human eyes, expressing curiosity, serenity, and the quiet poetry of everyday moments."
    },
    {
        image: "images/art5.jpg",
        title: "Pink Lilies",
        type: "Botanical Illustration",
        description: "A delicate composition of pink lilies blooming under soft moonlight, celebrating tenderness, love, and the quiet beauty found in nature."
    },
    {
        image: "images/art6.jpg",
        title: "Breath of Fire",
        type: "Expressionist Portrait",
        description: "A portrait that symbolizes the fire of resilience and passion. The golden flames represent inner strength, transforming vulnerability into light."
    }
];

buttons.forEach((button, index) => {
    button.addEventListener("click", () => {
        modal.style.display = "flex";

        modalImage.src = paintings[index].image;
        modalTitle.textContent = paintings[index].title;
        modalType.textContent = paintings[index].type;
        modalDescription.textContent = paintings[index].description;
    });
});

closeBtn.addEventListener("click", () => {
    modal.style.display = "none";
});

window.addEventListener("click", (event) => {
    if (event.target === modal) {
        modal.style.display = "none";
    }
});