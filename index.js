document.querySelector(".play-btn").addEventListener("click", () => {
    document.querySelector(".hero-popup1").classList.add("on-popup");
    document.body.style.overflow = 'hidden';
});

document.querySelector(".popup-close-btn").addEventListener("click", () => {
    document.querySelector(".hero-popup1").classList.remove("on-popup");
    document.body.style.overflow = 'auto';
});

document.querySelector(".hero-popup1").addEventListener("click", () => {
    document.querySelector(".hero-popup1").classList.remove("on-popup");
    document.body.style.overflow = 'auto';
});

document.querySelector(".project-start-btn").addEventListener("click", () => {
    document.querySelector(".hero-popup2").classList.add("on-popup");
    document.body.style.overflow = 'hidden';
});

document.querySelector(".close").addEventListener("click", () => {
    document.querySelector(".hero-popup2").classList.remove("on-popup");
    document.body.style.overflow = 'auto';
});

document.querySelector(".callback-btn").addEventListener("click", () => {
    document.querySelector(".hero-popup2").classList.remove("on-popup");
    document.body.style.overflow = 'auto';
});


const rangeSlider = document.querySelector('.range-slider');
const budgetValue = document.querySelector('.budget-value');

if (rangeSlider && budgetValue) {
    rangeSlider.addEventListener('input', (e) => {
        budgetValue.innerHTML = `<img src="Icons/Wallet.png" class="wallet-icon"> ₹${e.target.value} Cr`;
    });
}

const projectTypes = document.querySelectorAll('.project-types .type');
projectTypes.forEach(type => {
    type.addEventListener('click', () => {
        // Remove active class from all buttons
        projectTypes.forEach(t => t.classList.remove('active'));
        // Add active class to the clicked button
        type.classList.add('active');
    });
});