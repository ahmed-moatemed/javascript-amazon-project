export const cart = [];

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
        quantity: Number(quantitySelector.value)
      });
    } else {
      cart.push({
        productId,
        quantity: 1
      });
    }
};