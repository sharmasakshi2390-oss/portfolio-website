// ==========================
// BUTTON CLICK ALERT
// ==========================

const hireBtn = document.querySelector(".outline");

hireBtn.addEventListener("click", () => {
  alert("Thanks for visiting my portfolio 🚀");
});

// ==========================
// SMOOTH SCROLL TO TOP
// ==========================

const topBtn = document.querySelector(".top-btn");

topBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});

// ==========================
// PROJECT CARD HOVER EFFECT
// ==========================

const cards = document.querySelectorAll(".project-card");

cards.forEach((card) => {

  card.addEventListener("mouseenter", () => {
    card.style.transform = "scale(1.05)";
    card.style.transition = "0.3s";
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "scale(1)";
  });

});

// ==========================
// TYPING EFFECT
// ==========================

const text = "Front-End Developer";
const typing = document.querySelector(".hero h3");

let index = 0;

function typeText() {

  typing.innerHTML = text.slice(0, index);

  index++;

  if(index <= text.length){
    setTimeout(typeText, 120);
  }

}

typing.innerHTML = "";
typeText();

// ==========================
// DARK MODE
// ==========================

const darkBtn = document.createElement("button");

darkBtn.innerText = "Dark Mode";

darkBtn.style.position = "fixed";
darkBtn.style.top = "20px";
darkBtn.style.right = "20px";
darkBtn.style.padding = "10px";
darkBtn.style.border = "none";
darkBtn.style.borderRadius = "8px";
darkBtn.style.cursor = "pointer";

document.body.appendChild(darkBtn);

darkBtn.addEventListener("click", () => {

  document.body.classList.toggle("dark");

  if(document.body.classList.contains("dark")){
    document.body.style.background = "#111";
    document.body.style.color = "#fff";
  }
  else{
    document.body.style.background = "#f4f6fb";
    document.body.style.color = "#333";
  }

});