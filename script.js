// DOM ready ke baad hi run hoga (VS Code/Live Server me errors nahi aayenge)
window.addEventListener('DOMContentLoaded', () => {
  const nextBtn = document.querySelector('.next-btn');
  if (!nextBtn) return;

  // Extra dynamic glow (JS-based subtle breathing effect)
  let glow = 15;
  let dir = 1;

  setInterval(() => {
    glow += dir * 1.2;
    if (glow >= 30 || glow <= 10) dir *= -1;
    nextBtn.style.boxShadow = `0 0 ${glow}px rgba(237,255,102,0.75)`;
  }, 60);

  // Click action — yahan apna logic lagao
  nextBtn.addEventListener('click', () => {
    // Example: niche wale section par scroll
    // document.querySelector('#next-section')?.scrollIntoView({ behavior: 'smooth' });
    alert('Next button clicked!');
  });
});
// Elements
const wrapper = document.querySelector(".wrapper");
const loginBtn = document.querySelector(".btnlogin-pop");
const closeBtn = document.querySelector(".icon-close");

// Open login card
loginBtn.addEventListener("click", () => {
  wrapper.classList.add("active");
});

// Close login card
closeBtn.addEventListener("click", () => {
  wrapper.classList.remove("active");
});

