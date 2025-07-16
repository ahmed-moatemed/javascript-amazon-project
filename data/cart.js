export let cart ;

loadFromStorage();

export function loadFromStorage() {
  cart = JSON.parse (localStorage.getItem('cart')); 

  if (!cart) {
    cart = [
      {
      productId: 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
      quantity: 2,
      deliveryOptionsId: '1'
      },
      {
      productId: '15b6fc6f-327a-4ec4-896f-486349e85a3d',
      quantity: 1,
      deliveryOptionsId: '2'
      }
    ];
  };
}

function saveToStorage() {
  localStorage.setItem('cart', JSON.stringify(cart));
};

export function calculateCartQuantity() {
  let quantity = 0;
  cart.forEach((cartItem) => {
    quantity += cartItem.quantity;
  });
  document.querySelector('.js-cart-quantity').innerHTML = quantity;
};

export function updateQuantity(productId, newQuantity) {

  // cart.forEach((cartItem) =>
  // cartItem.productId === productId ? cartItem.quantity = newQuantity : cartItem.quantity
  // );

  cart.forEach((cartItem) => {
    if(cartItem.productId === productId) {
      cartItem.quantity = newQuantity;
      document.querySelector(`.js-quantity-label-${productId}`).innerHTML = newQuantity;
    }
  });
  saveToStorage();
  calculateCartQuantity();
};

export function addToCart (productId) {
  const quantitySelector = document.querySelector(`.js-quantity-selector-${productId}`);

  let matchingItem;
  
  cart.forEach((cartItem) => {
    if (productId === cartItem.productId) {
      matchingItem = cartItem;
    }
  });

  if (matchingItem) {
    if (quantitySelector.value >1){
      matchingItem.quantity += Number(quantitySelector.value);
    }else{
      matchingItem.quantity += 1;
    }
  } else if (quantitySelector.value > 1) {
    cart.push({
      productId: productId,
      quantity: Number(quantitySelector.value),
      deliveryOptionsId: '1'
    });
  } else {
    cart.push({
      productId: productId,
      quantity: 1,
      deliveryOptionsId: '1'
    });
  }
  saveToStorage();
};

export function removeFromCart(productId) {
  const newCart = [];

  cart.forEach((cartItem) => {
    if (cartItem.productId !== productId) {
      newCart.push(cartItem);
    }
  });

  cart = newCart;
  saveToStorage();
  calculateCartQuantity();
};

export function updateDeliveryOption (productId, deliveryOptionsId) {
  let matchingItem;

  cart.forEach((cartItem) => {
    if (productId === cartItem.productId) {
      matchingItem = cartItem;
    }
  });

  matchingItem.deliveryOptionsId = deliveryOptionsId;

  saveToStorage();
};

export function loadCart(fun) {
  const xhr = new XMLHttpRequest();

  xhr.addEventListener('load', () => {
    console.log(xhr.response);
    fun();

  });

  xhr.open('GET', 'https://supersimplebackend.dev/cart');
  xhr.send();
};