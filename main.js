var swiper = new Swiper(".mySwiper", {
  loop: true,
  speed: 600,
  effect: "slide",
  navigation: {
    nextEl: "#next",
    prevEl: "#prev",
  },
});


const cartIcon = document.querySelector('.cart-icon');
const cartTab = document.querySelector('.cart-tab');
const closeBtn = document.querySelector('.close-btn');
const cardList = document.querySelector('.card-list');
const cartList = document.querySelector('.cart-list');
const cartTotal = document.querySelector('.cart-total');
const cartValue = document.querySelector('.cart-value');
const bars = document.querySelector('.fa-bars')
const hamburger = document.querySelector('.hamburger');
const navList = document.querySelector('.navlist');

const openModal = document.querySelector('.open-modal');
const modalOverlay = document.querySelector('.modal-overlay');
const closeModal = document.querySelector('.close-modal');

openModal.addEventListener('click', (e) => {
  e.preventDefault();
  modalOverlay.style.display = 'flex';
});

closeModal.addEventListener('click', () => {
  modalOverlay.style.display = 'none';
});

// Close modal when clicking outside
window.addEventListener('click', (e) => {
  if (e.target === modalOverlay) {
    modalOverlay.style.display = 'none';
  }
});

hamburger.addEventListener('click', () => {
  navList.classList.toggle('mobile-active-menu');
  bars.classList.toggle('fa-xmark');
});

window.addEventListener('scroll', () => {
  const header = document.querySelector('.navbar');
  if (window.scrollY > 0) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
});



cartIcon.addEventListener('click', () => cartTab.classList.add('cart-tab-active'))
closeBtn.addEventListener('click', () => cartTab.classList.remove('cart-tab-active'))



let productList = [];
let cartProduct = [];

const showCards = () => {
  productList.forEach(product => {

    const orderCards = document.createElement('div');
    orderCards.classList.add('order-card');

    orderCards.innerHTML = `
            <div class="card-image">
              <img src="${product.image}">
            </div>
            <h4>${product.name}</h4>
            <h4 class="price">${product.price}</h4>
            <a href="#" class="btn card-btn">Add to Cart</a>
        `;
    cardList.appendChild(orderCards)

    const cardBtn = orderCards.querySelector('.card-btn');
    cardBtn.addEventListener('click', (e) => {
      e.preventDefault();
      addToCart(product);
    })
  })
}

const updateTotals = () => {
  let totalPrice = 0;
  let totalQuantity = 0;
  document.querySelectorAll('.item').forEach((item) => {
    const quantity = parseInt(item.querySelector('.quantity-value').textContent)
    const price = parseFloat(item.querySelector('.item-total').textContent.replace('$', ''));
    totalPrice += price
    totalQuantity += quantity
  })
  cartTotal.textContent = `$${totalPrice.toFixed(2)}`;
  cartValue.textContent = totalQuantity
}

const addToCart = (product) => {

  const existingProduct = cartProduct.find(item => item.id === product.id);
  if (existingProduct) {
    alert("Item already in your cart!");
    return;
  }
  cartProduct.push(product)

  let quantity = 1;
  let price = parseFloat(product.price.replace('$', ''));


  const cartItem = document.createElement('div');
  cartItem.classList.add('item');

  cartItem.innerHTML = `
        <div class="flex">
        <div class="item-image">
        <img src="${product.image}">
      </div>
      <div>
          <h4>${product.name}</h4>
          <h4 class="item-total">${product.price}</h4>
      </div>
        </div>
        <div class="flex">
            <a href="#" class="quantity-btn minus">
                <i class="fa-solid fa-minus"></i>
            </a>
            <h4 class="quantity-value">${quantity}</h4>
            <a href="#" class="quantity-btn plus">
                <i class="fa-solid fa-plus"></i>
            </a>
        </div>
      `;
  cartList.appendChild(cartItem);
  updateTotals();

  const plusBtn = cartItem.querySelector('.plus');
  const quantityValue = cartItem.querySelector('.quantity-value');
  const itemTotal = cartItem.querySelector('.item-total');
  const minusBtn = cartItem.querySelector('.minus');

  plusBtn.addEventListener('click', (e) => {
    e.preventDefault();
    quantity++;
    quantityValue.textContent = quantity;
    itemTotal.textContent = `$${(price * quantity).toFixed(2)}`;
    updateTotals();
  })

  minusBtn.addEventListener('click', (e) => {
    e.preventDefault();
    if (quantity > 1) {
      quantity--;
      quantityValue.textContent = quantity;
      itemTotal.textContent = `$${(price * quantity).toFixed(2)}`;
      updateTotals();
    } else {
      cartItem.classList.add('slide-out')
      setTimeout(() => {
        cartItem.remove();
        cartProduct = cartProduct.filter(item => item.id !== product.id);
        updateTotals();
      }, 300)
    }
  })
};


const initApp = () => {

  fetch('products.json')
    .then(response => response.json())
    .then(data => {

      productList = data;
      showCards()

    })
}

initApp()

