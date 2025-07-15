class Cart {
  cartItems; // this is a public field in JavaScript
  #localStorageKey; //# is a private field in JavaScript

  constructor(localStorageKey) {
    this.#localStorageKey = localStorageKey;
    this.#loadFromStorage();
  }

  #loadFromStorage() { // private method
    this.cartItems = JSON.parse (localStorage.getItem(this.#localStorageKey)); 
  
    if (!this.cartItems) {
      this.cartItems = [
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

  saveToStorage() {
    localStorage.setItem(this.#localStorageKey, JSON.stringify(this.cartItems));
  }

  calculateCartQuantity() {
    let quantity = 0;
    this.cartItems.forEach((cartItem) => {
      quantity += cartItem.quantity;
    });
    document.querySelector('.js-cart-quantity').innerHTML = quantity;
  }

  updateQuantity(productId, newQuantity) {

    // cart.forEach((cartItem) =>
    // cartItem.productId === productId ? cartItem.quantity = newQuantity : cartItem.quantity
    // );
  
    this.cartItems.forEach((cartItem) => {
      if(cartItem.productId === productId) {
        cartItem.quantity = newQuantity;
        document.querySelector(`.js-quantity-label-${productId}`).innerHTML = newQuantity;
      }
    });
    this.saveToStorage();
    this.calculateCartQuantity();
  }

  addToCart(productId) {
    const quantitySelector = document.querySelector(`.js-quantity-selector-${productId}`);
  
    let matchingItem;
    
    this.cartItems.forEach((cartItem) => {
      if (productId === cartItem.productId) {
        matchingItem = cartItem;
      }
    });
  
    if (matchingItem) {
      // if (quantitySelector.value >1){
      //   matchingItem.quantity += Number(quantitySelector.value);
      // }else
      {
        matchingItem.quantity += 1;
      }
    }
    //  else if (quantitySelector.value > 1) {
    //   this.cartItems.push({
    //     productId: productId,
    //     quantity: Number(quantitySelector.value),
    //     deliveryOptionsId: '1'
    //   });
    // } 
    else {
      this.cartItems.push({
        productId: productId,
        quantity: 1,
        deliveryOptionsId: '1'
      });
    }
    this.saveToStorage();
  }

  removeFromCart(productId) {
    const newCart = [];
  
    this.cartItems.forEach((cartItem) => {
      if (cartItem.productId !== productId) {
        newCart.push(cartItem);
      }
    });
  
    this.cartItems = newCart;
    this.saveToStorage();
    this.calculateCartQuantity();
  }

  updateDeliveryOption (productId, deliveryOptionsId) {
    let matchingItem;
  
    this.cartItems.forEach((cartItem) => {
      if (productId === cartItem.productId) {
        matchingItem = cartItem;
      }
    });
  
    matchingItem.deliveryOptionsId = deliveryOptionsId;
  
    this.saveToStorage();
  }

}

const cart = new Cart('cart-oop');
const businessCart = new Cart('cart-business');

console.log(cart);
console.log(businessCart);
console.log(businessCart instanceof Cart); // true