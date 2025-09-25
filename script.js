const sections = document.querySelectorAll('.fade-in');

function checkSections() {
  const triggerBottom = window.innerHeight * 0.8; 
  sections.forEach(section => {
    const boxTop = section.getBoundingClientRect().top;
    if (boxTop < triggerBottom) {
      section.classList.add('show');
    }
  });
}

window.addEventListener('scroll', checkSections);
window.addEventListener('load', checkSections);
``
document.addEventListener("DOMContentLoaded", function() {
  const text = "Hi, Aku Farah Rini Nurhafifa";
  const typingElement = document.getElementById("typing-text");
  let index = 0;

  function typeEffect() {
    if (index < text.length) {
      typingElement.textContent += text.charAt(index);
      index++;
      setTimeout(typeEffect, 100); 
    } else {
      setTimeout(() => {
        typingElement.textContent = "";
        index = 0;
        typeEffect();
      }, 1500);
    }
  }

  typeEffect();
});
