import { products } from './products.js';
import { cart } from './cart.js';
import formatCurrency from '../scripts/utils/money.js';

export const orders = JSON.parse(localStorage.getItem('orders')) || [];

export function addOrder(order) {
  orders.unshift(order);
  saveToStorage();
}

function saveToStorage() {
  localStorage.setItem('orders', JSON.stringify(orders));
}

console.log(orders);

export function getOrder(productId) {
  let orderHtml= '';

  let matchingItemProduct;
  
  products.forEach((productItem) => {
    if (productId === productItem.id) {
      matchingItemProduct = productItem;
    }
  });

  let matchingItemCart;
  cart.forEach((cartItem) => {
    if (productId === cartItem.productId) {
      matchingItemCart = cartItem;
    }
  });

  orders.forEach((order) => {
    orderHtml += `
      <div class="order-container">
            
      <div class="order-header">
        <div class="order-header-left-section">
          <div class="order-date">
            <div class="order-header-label">Order Placed:</div>
            <div>August 12</div>
          </div>
          <div class="order-total">
            <div class="order-header-label">Total:</div>
            <div>$${formatCurrency(matchingItemProduct.priceCents * matchingItemCart.quantity)}</div>
          </div>
        </div>

        <div class="order-header-right-section">
          <div class="order-header-label">Order ID:</div>
          <div>${order.id}</div>
        </div>
      </div>

      <div class="order-details-grid">
        <div class="product-image-container">
          <img src=${matchingItemProduct.image}>
        </div>

        <div class="product-details">
          <div class="product-name">
            ${matchingItemProduct.name}
          </div>
          <div class="product-delivery-date">
            Arriving on: August 15
          </div>
          <div class="product-quantity">
            Quantity: ${matchingItemCart.quantity}
          </div>
          <button class="buy-again-button button-primary">
            <img class="buy-again-icon" src="images/icons/buy-again.png">
            <span class="buy-again-message">Buy it again</span>
          </button>
        </div>

        <div class="product-actions">
          <a href='tracking.html?${order.id}&${matchingItemProduct.id}'>
            <button class="track-package-button button-secondary">
              Track package
            </button>
          </a>
        </div>
      </div>
    </div>
    `
  });

  console.log(orderHtml);

}
getOrder('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');