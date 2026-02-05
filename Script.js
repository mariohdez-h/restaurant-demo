// =============================================
// CONFIGURACIÓN DEL RESTAURANTE
// =============================================
const RESTAURANT_PHONE = "573146001217";
const RESTAURANT_NAME = "Brasa Caribe 1995";

// =============================================
// FUNCIONES DE WHATSAPP
// =============================================
function openWhatsApp(customMessage) {
  const defaultMsg = `Hola ${RESTAURANT_NAME}, vengo del sitio web y quiero información.`;
  const message = customMessage || defaultMsg;
  const url = `https://wa.me/${RESTAURANT_PHONE}?text=${encodeURIComponent(message)}`;
  window.open(url, '_blank');
}

function addToOrder(productName) {
  const message = `Hola! 👋 Me gustaría pedir: *${productName}*

¿Qué disponibilidad tienen y cuál sería el tiempo de entrega?`;
  openWhatsApp(message);
}

// =============================================
// SISTEMA DE TABS DEL MENÚ
// =============================================
function switchTab(event, tabId) {
  // Ocultar todos los contenidos
  document.querySelectorAll('.tab-content').forEach(content => {
    content.classList.remove('active');
  });
  
  // Desactivar todos los botones
  document.querySelectorAll('.tab-btn').forEach(button => {
    button.classList.remove('active');
  });
  
  // Activar el tab seleccionado
  const selectedTab = document.getElementById(tabId);
  if (selectedTab) {
    selectedTab.classList.add('active');
  }
  
  // Activar el botón clickeado
  event.currentTarget.classList.add('active');
}

// =============================================
// NAVEGACIÓN SUAVE
// =============================================
function scrollToSection(id) {
  const element = document.getElementById(id);
  if (element) {
    const headerHeight = 80;
    const elementPosition = element.offsetTop - headerHeight;
    
    window.scrollTo({
      top: elementPosition,
      behavior: 'smooth'
    });
  }
}

// Enlaces de navegación suaves
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const targetId = this.getAttribute('href').substring(1);
      scrollToSection(targetId);
    });
  });
});

// =============================================
// EFECTOS DEL HEADER AL HACER SCROLL
// =============================================
let lastScroll = 0;
const header = document.querySelector('.header');

window.addEventListener('scroll', () => {
  const currentScroll = window.pageYOffset;
  
  // Agregar sombra al header cuando se hace scroll
  if (currentScroll > 50) {
    header.style.boxShadow = '0 4px 20px rgba(0,0,0,.1)';
  } else {
    header.style.boxShadow = '0 1px 0 rgba(0,0,0,.05)';
  }
  
  // En móvil, ocultar header al hacer scroll hacia abajo
  if (window.innerWidth <= 768) {
    if (currentScroll > lastScroll && currentScroll > 100) {
      header.style.transform = 'translateY(-100%)';
    } else {
      header.style.transform = 'translateY(0)';
    }
  }
  
  lastScroll = currentScroll;
});

// =============================================
// ANIMACIONES AL APARECER (SCROLL REVEAL)
// =============================================
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const fadeInObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, observerOptions);

// Aplicar animaciones cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
  // Animar cards de platos
  const dishCards = document.querySelectorAll('.dish-card');
  dishCards.forEach((card, index) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = `all 0.6s ease ${index * 0.1}s`;
    fadeInObserver.observe(card);
  });
  
  // Animar cards de beneficios
  const benefitCards = document.querySelectorAll('.benefit-card');
  benefitCards.forEach((card, index) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = `all 0.6s ease ${index * 0.1}s`;
    fadeInObserver.observe(card);
  });
  
  // Animar testimonios
  const testimonials = document.querySelectorAll('.testimonial');
  testimonials.forEach((testimonial, index) => {
    testimonial.style.opacity = '0';
    testimonial.style.transform = 'translateY(30px)';
    testimonial.style.transition = `all 0.6s ease ${index * 0.1}s`;
    fadeInObserver.observe(testimonial);
  });
});

// =============================================
// TRACKING DE EVENTOS (OPCIONAL - ANALYTICS)
// =============================================
function trackEvent(eventName, eventData = {}) {
  // Aquí puedes integrar Google Analytics, Facebook Pixel, etc.
  console.log('📊 Event:', eventName, eventData);
  
  // Ejemplo para Google Analytics (descomenta si lo configuras):
  // if (typeof gtag !== 'undefined') {
  //   gtag('event', eventName, eventData);
  // }
}

// Track clicks en WhatsApp
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('[onclick*="openWhatsApp"]').forEach(btn => {
    btn.addEventListener('click', () => {
      trackEvent('whatsapp_click', {
        button_text: btn.textContent.trim(),
        button_location: btn.className
      });
    });
  });
  
  // Track clicks en botones de añadir
  document.querySelectorAll('[onclick*="addToOrder"]').forEach(btn => {
    btn.addEventListener('click', () => {
      const productMatch = btn.getAttribute('onclick').match(/'([^']+)'/);
      const productName = productMatch ? productMatch[1] : 'Unknown';
      trackEvent('add_to_order', {
        product_name: productName
      });
    });
  });
});

// =============================================
// MENSAJE DE BIENVENIDA EN CONSOLA
// =============================================
console.log(
  '%c🔥 Brasa Caribe 1995 🔥',
  'font-size: 24px; font-weight: bold; color: #B8311F; text-shadow: 2px 2px 4px rgba(0,0,0,0.2);'
);
console.log(
  '%cSitio web profesional desarrollado con las mejores prácticas de diseño moderno.',
  'font-size: 14px; color: #6b6560;'
);
console.log(
  '%c¿Quieres un sitio así para tu negocio? ¡Contáctanos!',
  'font-size: 12px; color: #D4AF37; font-weight: bold;'
);