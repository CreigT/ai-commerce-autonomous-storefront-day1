// Simulated premium status (in real system, check backend / Stripe)
let isPremium = localStorage.getItem("premium") === "true";

function updateUI() {
  const upgradeBtns = document.querySelectorAll("#upgradeBtn, #premiumBtn, .free-btn");
  upgradeBtns.forEach(btn => {
    if (isPremium) {
      btn.textContent = "Premium Active ✓";
      btn.disabled = true;
      btn.classList.remove("btn-primary");
      btn.classList.add("btn-secondary");
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  updateUI();

  const modal = document.getElementById("paywallModal");
  const closeBtn = document.querySelector(".close");
  const upgradeBtn = document.getElementById("upgradeBtn");
  const premiumBtn = document.getElementById("premiumBtn");
  const startBtn = document.getElementById("startBtn");
  const simulatePay = document.getElementById("simulatePay");

  function openPaywall() {
    if (!isPremium) modal.style.display = "block";
  }

  upgradeBtn?.addEventListener("click", openPaywall);
  premiumBtn?.addEventListener("click", openPaywall);
  startBtn?.addEventListener("click", () => {
    alert("Free trial started! Agents are now researching products in the background.");
    // In full system: trigger Product Research Agent via API
  });

  closeBtn?.addEventListener("click", () => modal.style.display = "none");
  window.addEventListener("click", (e) => { if (e.target === modal) modal.style.display = "none"; });

  simulatePay?.addEventListener("click", () => {
    isPremium = true;
    localStorage.setItem("premium", "true");
    modal.style.display = "none";
    updateUI();
    alert("Premium unlocked! In production, this would charge via Stripe using your keys in CONFIG.");
  });

  // Placeholder for real Stripe Checkout
  // When ready: use Stripe.js with CONFIG.STRIPE_PUBLISHABLE_KEY
  console.log("System ready. Add real Stripe keys in config.js for live payments.");
  console.log("CONFIG:", typeof CONFIG !== 'undefined' ? CONFIG : 'Load config.js first');
});