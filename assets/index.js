// Just Start Shopify Theme - Main JavaScript

document.addEventListener('DOMContentLoaded', function() {
  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // Handle form submissions with basic validation
  const forms = document.querySelectorAll('form');
  forms.forEach(form => {
    form.addEventListener('submit', function(e) {
      const requiredFields = this.querySelectorAll('[required]');
      let isValid = true;

      requiredFields.forEach(field => {
        if (!field.value.trim()) {
          isValid = false;
          field.classList.add('error');
        } else {
          field.classList.remove('error');
        }
      });

      if (!isValid) {
        e.preventDefault();
      }
    });
  });

  // Mobile menu toggle
  const menuButton = document.querySelector('[data-menu-toggle]');
  const mobileMenu = document.querySelector('[data-mobile-menu]');
  
  if (menuButton && mobileMenu) {
    menuButton.addEventListener('click', function() {
      mobileMenu.classList.toggle('active');
    });

    document.querySelectorAll('[data-mobile-menu] a').forEach(link => {
      link.addEventListener('click', function() {
        mobileMenu.classList.remove('active');
      });
    });
  }

  // Cart count update
  function updateCartCount() {
    fetch('/cart.json')
      .then(response => response.json())
      .then(data => {
        const cartCount = document.querySelector('.cart-count');
        if (cartCount) {
          cartCount.textContent = data.item_count;
          cartCount.style.display = data.item_count > 0 ? 'flex' : 'none';
        }
      });
  }

  // Listen for cart changes
  document.querySelectorAll('[data-cart-add]').forEach(button => {
    button.addEventListener('click', function() {
      setTimeout(updateCartCount, 500);
    });
  });
});

// Add to cart functionality
function addToCart(variantId, quantity = 1) {
  fetch('/cart/add.js', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      items: [
        {
          id: variantId,
          quantity: quantity
        }
      ]
    })
  })
  .then(response => response.json())
  .then(data => {
    console.log('Added to cart:', data);
    updateCartCount();
  })
  .catch(error => console.error('Error:', error));
}

// Quantity selector
function updateQuantity(input) {
  const quantity = parseInt(input.value);
  if (quantity < 1) {
    input.value = 1;
  }
  if (quantity > 999) {
    input.value = 999;
  }
}
