const menuButton=document.querySelector(".menu-btn");
const navLinks=document.querySelector(".nav-links");
menuButton.addEventListener("click",()=>{const open=navLinks.classList.toggle("open");menuButton.setAttribute("aria-expanded",String(open));menuButton.textContent=open?"✕":"☰";});
navLinks.addEventListener("click",event=>{if(event.target.matches("a")){navLinks.classList.remove("open");menuButton.setAttribute("aria-expanded","false");menuButton.textContent="☰";}});
