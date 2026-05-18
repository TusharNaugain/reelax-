/* ─── script.js ─── */

// ──────────────────────────────────────────────────
// 1. Coupon Accordion Toggle
// ──────────────────────────────────────────────────
const couponToggle = document.getElementById('coupon-toggle');
const couponBody   = document.getElementById('coupon-body');
const couponChevron = couponToggle?.querySelector('.coupon-chevron');

if (couponToggle && couponBody) {
  // Set initial max-height so transition works
  couponBody.style.maxHeight = couponBody.scrollHeight + 'px';
  couponBody.style.opacity   = '1';

  couponToggle.addEventListener('click', () => {
    const isOpen = couponToggle.getAttribute('aria-expanded') === 'true';

    if (isOpen) {
      // Collapse
      couponBody.style.maxHeight = '0px';
      couponBody.style.opacity   = '0';
      couponBody.style.paddingTop    = '0';
      couponBody.style.paddingBottom = '0';
      couponBody.style.borderTop = 'none';
      couponToggle.setAttribute('aria-expanded', 'false');
      couponChevron?.classList.add('collapsed');
    } else {
      // Expand
      couponBody.style.maxHeight     = couponBody.scrollHeight + 'px';
      couponBody.style.opacity       = '1';
      couponBody.style.paddingTop    = '';
      couponBody.style.paddingBottom = '16px';
      couponBody.style.borderTop     = '';
      couponToggle.setAttribute('aria-expanded', 'true');
      couponChevron?.classList.remove('collapsed');
    }
  });
}

// ──────────────────────────────────────────────────
// 2. Coupon Radio Selection (visual)
// ──────────────────────────────────────────────────
const couponOptions = document.querySelectorAll('.coupon-option');

couponOptions.forEach(option => {
  option.addEventListener('click', () => {
    // Remove selected state from all
    couponOptions.forEach(o => {
      o.classList.remove('coupon-option--selected');
      const radio = o.querySelector('.radio-custom');
      if (radio) {
        radio.classList.remove('radio-custom--selected');
      }
    });

    // Apply selected to clicked
    option.classList.add('coupon-option--selected');
    const radio = option.querySelector('.radio-custom');
    if (radio) radio.classList.add('radio-custom--selected');

    // Check the actual radio input
    const radioInput = option.querySelector('.radio-input');
    if (radioInput) radioInput.checked = true;
  });
});

// ──────────────────────────────────────────────────
// 3. Apply Coupon Button (code input)
// ──────────────────────────────────────────────────
const btnApplyCoupon = document.getElementById('btn-apply-coupon');
const couponInput    = document.getElementById('coupon-input');

if (btnApplyCoupon && couponInput) {
  btnApplyCoupon.addEventListener('click', () => {
    const code = couponInput.value.trim().toUpperCase();
    const validCodes = ['WELCOME20', 'ANNUAL50'];

    if (!code) {
      couponInput.style.borderColor = '#EF4444';
      couponInput.placeholder = 'Please enter a coupon code';
      setTimeout(() => {
        couponInput.style.borderColor = '';
        couponInput.placeholder = 'Enter coupon code';
      }, 2000);
      return;
    }

    if (validCodes.includes(code)) {
      // Find matching option and select it
      couponOptions.forEach(option => {
        const codeEl = option.querySelector('.coupon-code');
        if (codeEl && codeEl.textContent === code) {
          option.click();
        }
      });
      couponInput.value = '';
      showToast(`Coupon "${code}" applied!`, 'success');
    } else {
      couponInput.style.borderColor = '#EF4444';
      showToast('Invalid coupon code', 'error');
      setTimeout(() => couponInput.style.borderColor = '', 2000);
    }
  });
}

// ──────────────────────────────────────────────────
// 4. Apply Wallet Button
// ──────────────────────────────────────────────────
const btnApplyWallet = document.getElementById('btn-apply-wallet');
let walletApplied = false;

if (btnApplyWallet) {
  btnApplyWallet.addEventListener('click', () => {
    walletApplied = !walletApplied;
    if (walletApplied) {
      btnApplyWallet.textContent = 'Remove';
      btnApplyWallet.style.color = '#EF4444';
      btnApplyWallet.style.borderColor = '#EF4444';
      showToast('₹500.00 wallet balance applied!', 'success');
    } else {
      btnApplyWallet.textContent = 'Apply';
      btnApplyWallet.style.color = '';
      btnApplyWallet.style.borderColor = '';
      showToast('Wallet balance removed', 'info');
    }
  });
}

// ──────────────────────────────────────────────────
// 5. Save Details / Form Submit
// ──────────────────────────────────────────────────
const billingForm = document.getElementById('billing-form');

if (billingForm) {
  billingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    showToast('Details saved successfully!', 'success');
  });
}

const btnCancel = document.getElementById('btn-cancel');
if (btnCancel) {
  btnCancel.addEventListener('click', () => {
    window.history.back();
  });
}

// ──────────────────────────────────────────────────
// 6. Proceed to Payment
// ──────────────────────────────────────────────────
const btnProceed = document.getElementById('btn-proceed');
if (btnProceed) {
  btnProceed.addEventListener('click', () => {
    btnProceed.textContent = 'Redirecting…';
    btnProceed.disabled = true;
    setTimeout(() => {
      btnProceed.textContent = 'Proceed to Payment';
      btnProceed.disabled = false;
      showToast('Payment gateway integration pending.', 'info');
    }, 1800);
  });
}

// ──────────────────────────────────────────────────
// 7. Upgrade to Growth Plan
// ──────────────────────────────────────────────────
const btnUpgradePlan = document.getElementById('btn-upgrade-plan');
if (btnUpgradePlan) {
  btnUpgradePlan.addEventListener('click', () => {
    showToast('Redirecting to Growth Plan…', 'info');
  });
}

// ──────────────────────────────────────────────────
// 8. Toast notification helper
// ──────────────────────────────────────────────────
function showToast(message, type = 'info') {
  // Remove existing toast
  const existing = document.getElementById('toast');
  if (existing) existing.remove();

  const colors = {
    success: { bg: '#F0FDF4', border: '#86EFAC', text: '#15803D', icon: '✓' },
    error:   { bg: '#FEF2F2', border: '#FCA5A5', text: '#DC2626', icon: '✕' },
    info:    { bg: '#EFF6FF', border: '#93C5FD', text: '#1D4ED8', icon: 'ℹ' },
  };

  const c = colors[type] || colors.info;

  const toast = document.createElement('div');
  toast.id = 'toast';
  toast.innerHTML = `<span style="font-weight:700;margin-right:6px">${c.icon}</span>${message}`;

  Object.assign(toast.style, {
    position: 'fixed',
    bottom: '28px',
    right: '28px',
    display: 'flex',
    alignItems: 'center',
    padding: '12px 18px',
    background: c.bg,
    border: `1px solid ${c.border}`,
    color: c.text,
    borderRadius: '8px',
    fontSize: '13.5px',
    fontFamily: 'Inter, sans-serif',
    fontWeight: '500',
    boxShadow: '0 4px 12px rgba(0,0,0,0.12)',
    zIndex: '9999',
    opacity: '0',
    transform: 'translateY(10px)',
    transition: 'opacity 0.2s, transform 0.2s',
    maxWidth: '320px',
  });

  document.body.appendChild(toast);
  requestAnimationFrame(() => {
    toast.style.opacity = '1';
    toast.style.transform = 'translateY(0)';
  });

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(8px)';
    setTimeout(() => toast.remove(), 250);
  }, 3000);
}

// ──────────────────────────────────────────────────
// 9. Navbar buttons
// ──────────────────────────────────────────────────
document.getElementById('btn-upgrade')?.addEventListener('click', () => {
  showToast('Upgrade page coming soon!', 'info');
});

document.getElementById('btn-create-campaign')?.addEventListener('click', () => {
  showToast('Create Campaign modal coming soon!', 'info');
});
