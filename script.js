// Shared JavaScript Logic

document.addEventListener('DOMContentLoaded', () => {
  
  // Initialize AOS (Animate On Scroll)
  if (typeof AOS !== 'undefined') {
    AOS.init({
      duration: 800,
      easing: 'ease-out-cubic',
      once: true,
      offset: 50
    });
  }

  // Navbar Scroll Effect
  const navbar = document.querySelector('.navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // Mobile Menu Toggle
  const mobileBtn = document.getElementById('mobile-menu-btn');
  const navLinks = document.getElementById('nav-links');
  
  if (mobileBtn && navLinks) {
    mobileBtn.addEventListener('click', () => {
      navLinks.classList.toggle('active');
    });
  }

  // Active Link Highlighting
  const currentPath = window.location.pathname.split('/').pop();
  const navItems = document.querySelectorAll('.nav-links a');
  navItems.forEach(item => {
    const itemPath = item.getAttribute('href');
    if (itemPath === currentPath || (currentPath === '' && itemPath === 'index.html')) {
      item.classList.add('active');
    }
  });

  // Simple Form Validation with Enhanced UI
  const forms = document.querySelectorAll('.validate-form');
  forms.forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      
      let isValid = true;
      const inputs = form.querySelectorAll('input[required]');
      
      inputs.forEach(input => {
        if (!input.value.trim()) {
          isValid = false;
          input.style.borderColor = '#ef4444'; // Red-500
          const errorMsg = input.nextElementSibling;
          if (errorMsg && errorMsg.classList.contains('error-text')) {
            errorMsg.style.display = 'block';
          }
        } else {
          input.style.borderColor = '#e2e8f0';
          const errorMsg = input.nextElementSibling;
          if (errorMsg && errorMsg.classList.contains('error-text')) {
            errorMsg.style.display = 'none';
          }
        }
      });

      // Confirm Password Logic
      const pwd = form.querySelector('input[name="password"]');
      const confirmPwd = form.querySelector('input[name="confirm_password"]');
      if (pwd && confirmPwd) {
        if (pwd.value !== confirmPwd.value) {
          isValid = false;
          confirmPwd.style.borderColor = '#ef4444';
          showNotification('كلمتا المرور غير متطابقتين', 'error');
        }
      }

      if (isValid) {
        const btn = form.querySelector('button[type="submit"]');
        const originalText = btn.innerHTML;
        btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> جاري المعالجة...';
        btn.disabled = true;
        
        setTimeout(() => {
          showNotification('تمت العملية بنجاح! جاري التوجيه...', 'success');
          setTimeout(() => {
            window.location.href = 'index.html';
          }, 1500);
        }, 1500);
      }
    });
  });

  // Back to Top functionality
  const backToTopBtn = document.createElement('button');
  backToTopBtn.className = 'back-to-top';
  backToTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
  document.body.appendChild(backToTopBtn);

  window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
      backToTopBtn.classList.add('show');
    } else {
      backToTopBtn.classList.remove('show');
    }
  });

  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // Append Toast Container
  const toastContainer = document.createElement('div');
  toastContainer.className = 'toast-container';
  toastContainer.id = 'toast-container';
  document.body.appendChild(toastContainer);
});

// Advanced Notification System (Toast)
function showNotification(message, type = 'success') {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = 'toast';
  
  const iconClass = type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle';
  const iconColor = type === 'success' ? 'var(--primary-light)' : '#ef4444';
  
  if (type === 'error') {
    toast.style.borderRightColor = '#ef4444';
  }

  toast.innerHTML = `
    <div class="toast-icon" style="color: ${iconColor}; background: ${type === 'success' ? 'rgba(76, 175, 80, 0.1)' : 'rgba(239, 68, 68, 0.1)'}">
      <i class="fas ${iconClass}"></i>
    </div>
    <div class="toast-content" style="font-weight: 600;">
      ${message}
    </div>
  `;
  
  container.appendChild(toast);
  
  // Trigger animation
  setTimeout(() => {
    toast.classList.add('show');
  }, 10);
  
  // Remove after delay
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 500);
  }, 3500);
}

// Global Add to Cart Function
function addToCart(productName, price) {
  let cart = JSON.parse(localStorage.getItem('zeraei_cart')) || [];
  cart.push({ name: productName, price: price });
  localStorage.setItem('zeraei_cart', JSON.stringify(cart));
  
  showNotification(`تم إضافة "${productName}" للسلة بنجاح!`, 'success');
}

// --- Crop Guide Modal Logic ---
function openCropModal(title, time, soil, irrigation, disease) {
  const modal = document.getElementById('crop-modal');
  if(modal) {
    document.getElementById('modal-title').innerText = title;
    document.getElementById('modal-time').innerText = time;
    document.getElementById('modal-soil').innerText = soil;
    document.getElementById('modal-irrigation').innerText = irrigation;
    document.getElementById('modal-disease').innerText = disease;
    modal.style.display = 'flex';
  }
}

function closeCropModal() {
  const modal = document.getElementById('crop-modal');
  if(modal) {
    // Add small scale out animation
    modal.querySelector('.modal-content').style.transform = 'scale(0.95)';
    modal.querySelector('.modal-content').style.opacity = '0';
    setTimeout(() => {
      modal.style.display = 'none';
      modal.querySelector('.modal-content').style.transform = '';
      modal.querySelector('.modal-content').style.opacity = '';
    }, 200);
  }
}

window.addEventListener('click', (e) => {
  const modal = document.getElementById('crop-modal');
  if (e.target == modal) {
    closeCropModal();
  }
});

// --- Enhanced Chatbot Logic ---
function sendMessage() {
  const input = document.getElementById('chat-input');
  if(!input) return;
  const message = input.value.trim();
  if(!message) return;

  const chatMessages = document.getElementById('chat-messages');

  // User Message
  const userDiv = document.createElement('div');
  userDiv.className = 'chat-message user-message';
  userDiv.innerHTML = `<div class="message-bubble">${message}</div>`;
  chatMessages.appendChild(userDiv);
  
  input.value = '';
  chatMessages.scrollTop = chatMessages.scrollHeight;

  // Modern Typing Indicator
  const typingDiv = document.createElement('div');
  typingDiv.className = 'chat-message bot-message typing-indicator';
  typingDiv.innerHTML = `
    <div class="message-bubble" style="display: flex; gap: 4px; padding: 15px 20px;">
      <span class="dot" style="animation: bounce 1.4s infinite ease-in-out both;">.</span>
      <span class="dot" style="animation: bounce 1.4s infinite ease-in-out both 0.16s;">.</span>
      <span class="dot" style="animation: bounce 1.4s infinite ease-in-out both 0.32s;">.</span>
    </div>
    <style>
      @keyframes bounce { 0%, 80%, 100% { transform: scale(0); } 40% { transform: scale(1); } }
      .dot { background-color: var(--primary-light); width: 8px; height: 8px; border-radius: 50%; display: inline-block; }
    </style>
  `;
  chatMessages.appendChild(typingDiv);
  chatMessages.scrollTop = chatMessages.scrollHeight;

  setTimeout(() => {
    chatMessages.removeChild(typingDiv);
    
    let responseText = "مرحباً، أنا المساعد الذكي. كيف يمكنني مساعدتك اليوم؟ يمكنك سؤالي عن الآفات، الري، أو أمراض النبات.";
    
    if(message.includes('يصفر') || message.includes('اصفر') || message.includes('أصفر')) {
      responseText = "اصفرار الأوراق قد يكون بسبب نقص النيتروجين أو كثرة الري. <br><br><b>العلاج:</b> تنظيم الري وإضافة سماد متوازن (NPK).";
    } else if(message.includes('حشرات') || message.includes('دودة') || message.includes('دود') || message.includes('من') || message.includes('حشايش')) {
      responseText = "وجود حشرات يتطلب تدخلاً سريعاً! <br><br><b>أنصح بـ:</b> استخدام مبيد حشري شامل ورشه في الصباح الباكر أو قبل الغروب لتجنب احتراق الأوراق.";
    } else if(message.includes('مياه') || message.includes('عطش') || message.includes('جفاف') || message.includes('ميه')) {
      responseText = "نقص المياه يؤدي إلى ذبول النبات. <br><br><b>نصيحة:</b> يجب ري النبات بانتظام في الصباح الباكر وتجنب الري وقت الظهيرة، مع التأكد من جودة التصريف.";
    }

    const botDiv = document.createElement('div');
    botDiv.className = 'chat-message bot-message';
    botDiv.style.opacity = '0';
    botDiv.style.transform = 'translateY(10px)';
    botDiv.style.transition = 'all 0.3s ease';
    botDiv.innerHTML = `<div class="message-bubble">${responseText}</div>`;
    
    chatMessages.appendChild(botDiv);
    
    // Trigger fade in animation
    setTimeout(() => {
      botDiv.style.opacity = '1';
      botDiv.style.transform = 'translateY(0)';
      chatMessages.scrollTop = chatMessages.scrollHeight;
    }, 10);
  }, 1200);
}

document.addEventListener('DOMContentLoaded', () => {
    const chatInput = document.getElementById('chat-input');
    if(chatInput) {
        chatInput.addEventListener('keypress', function (e) {
            if (e.key === 'Enter') {
                sendMessage();
            }
        });
    }
});

// --- Marketplace Filter Logic ---
function filterProducts(category, btnElement) {
    // Update active button state
    if (btnElement) {
        document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
        btnElement.classList.add('active');
    }

    // Filter cards
    const products = document.querySelectorAll('.product-card');
    products.forEach(product => {
        if (category === 'all' || product.getAttribute('data-category') === category) {
            product.style.display = 'flex';
            // Re-trigger animation
            product.classList.remove('aos-animate');
            void product.offsetWidth; // trigger reflow
            product.classList.add('aos-animate');
        } else {
            product.style.display = 'none';
        }
    });
}


// Extracted from checkout.html

// Tab Switching Logic
        function switchTab(method) {
            document.getElementById('btn-visa').classList.remove('active');
            document.getElementById('btn-vodafone').classList.remove('active');
            document.getElementById('form-visa').style.display = 'none';
            document.getElementById('form-vodafone').style.display = 'none';

            document.getElementById('btn-' + method).classList.add('active');
            document.getElementById('form-' + method).style.display = 'block';
        }

        // Read URL Parameters to populate order summary
        window.onload = () => {
            const urlParams = new URLSearchParams(window.location.search);
            const product = urlParams.get('product');
            const price = urlParams.get('price');
            
            if (product && price) {
                document.getElementById('product-name').innerText = product;
                document.getElementById('product-price').innerText = price + ' ج.م';
                document.getElementById('total-price').innerText = price + ' ج.م';
            } else {
                document.getElementById('product-name').innerText = 'منتج تجريبي 1';
                document.getElementById('product-price').innerText = '150 ج.م';
                document.getElementById('total-price').innerText = '150 ج.م';
            }
        };

