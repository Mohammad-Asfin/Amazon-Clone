/**
 * Amazon Clone — script.js
 * Author: Mohammad Asfin
 * Features: Cart counter, Back-to-top button, Toast notifications,
 *           Search interactions, Keyboard accessibility
 */

'use strict';

/* ============================================================
   UTILITY
   ============================================================ */

/**
 * Show a toast notification message
 * @param {string} message - Text to display
 * @param {number} duration - Duration in ms (default 2500)
 */
function showToast(message, duration = 2500) {
    const toast = document.getElementById('toast');
    if (!toast) return;

    toast.textContent = message;
    toast.classList.add('show');

    clearTimeout(toast._timeout);
    toast._timeout = setTimeout(() => {
        toast.classList.remove('show');
    }, duration);
}

/* ============================================================
   CART COUNTER
   ============================================================ */
let cartCount = 0;

function updateCartCount() {
    const badge = document.getElementById('cart-count');
    if (!badge) return;
    cartCount++;
    badge.textContent = cartCount;

    // Bump animation
    badge.classList.remove('bump');
    void badge.offsetWidth; // force reflow
    badge.classList.add('bump');

    setTimeout(() => badge.classList.remove('bump'), 300);
}

// Add item when clicking "See more" on any product box
document.querySelectorAll('.see-more').forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.stopPropagation();
        updateCartCount();
        const boxTitle = btn.closest('.box-content')?.querySelector('h2')?.textContent || 'Item';
        showToast(`✅ "${boxTitle}" added to cart!`);
    });
});

// Also allow clicking the cart to show total
const navCart = document.getElementById('nav-cart');
if (navCart) {
    navCart.addEventListener('click', () => {
        if (cartCount === 0) {
            showToast('🛒 Your cart is empty.');
        } else {
            showToast(`🛒 You have ${cartCount} item${cartCount > 1 ? 's' : ''} in your cart.`);
        }
    });
}

/* ============================================================
   BACK TO TOP BUTTON
   ============================================================ */
const backToTopBtn = document.getElementById('back-to-top-btn');
const backToTopBanner = document.getElementById('back-to-top-banner');

// Show / hide floating button on scroll
window.addEventListener('scroll', () => {
    if (!backToTopBtn) return;
    if (window.scrollY > 300) {
        backToTopBtn.classList.add('visible');
    } else {
        backToTopBtn.classList.remove('visible');
    }
}, { passive: true });

// Floating button scroll action
if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// Footer banner scroll action
if (backToTopBanner) {
    backToTopBanner.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    backToTopBanner.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    });
}

/* ============================================================
   SEARCH BAR
   ============================================================ */
const searchInput = document.getElementById('search-input');
const searchBtn = document.getElementById('search-btn');

if (searchBtn && searchInput) {
    searchBtn.addEventListener('click', () => {
        const query = searchInput.value.trim();
        if (query.length === 0) {
            showToast('⚠️ Please enter a search term.');
            searchInput.focus();
        } else {
            showToast(`🔍 Searching for "${query}"…`);
        }
    });

    // Also trigger on Enter key inside the input
    searchInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            searchBtn.click();
        }
    });
}

/* ============================================================
   PANEL — "ALL" MENU CLICK
   ============================================================ */
const panelAll = document.getElementById('panel-all');
if (panelAll) {
    panelAll.addEventListener('click', () => {
        showToast('📂 All categories menu coming soon!');
    });
    panelAll.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            panelAll.click();
        }
    });
}

/* ============================================================
   PANEL OPS — links click feedback
   ============================================================ */
document.querySelectorAll('.panel-ops p').forEach(item => {
    item.addEventListener('click', () => {
        showToast(`📌 "${item.textContent}" coming soon!`);
    });
    item.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            item.click();
        }
    });
});

/* ============================================================
   SIGN IN BUTTON
   ============================================================ */
const navSignin = document.getElementById('nav-signin');
if (navSignin) {
    navSignin.addEventListener('click', () => {
        showToast('🔐 Sign in functionality coming soon!');
    });
    navSignin.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            navSignin.click();
        }
    });
}

/* ============================================================
   RETURNS & ORDERS BUTTON
   ============================================================ */
const navReturn = document.getElementById('nav-return');
if (navReturn) {
    navReturn.addEventListener('click', () => {
        showToast('📦 Orders & Returns coming soon!');
    });
    navReturn.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            navReturn.click();
        }
    });
}

/* ============================================================
   PRODUCT BOX — keyboard accessibility
   ============================================================ */
document.querySelectorAll('.box').forEach(box => {
    box.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            const seeMore = box.querySelector('.see-more');
            if (seeMore) seeMore.click();
        }
    });
});

/* ============================================================
   DOM READY
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
    console.log('✅ Amazon Clone script loaded successfully.');
});
