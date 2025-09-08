function Cart(localStorageKey){

    const cart = {
  cartItems: undefined,

  loadFromStorage() {
    this.cartItems = JSON.parse(localStorage.getItem(localStorageKey));

    if (!this.cartItems) {
      this.cartItems = [
        {
          productId: 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
          quantity: 2,
          deliveryOptionId: '1'
        },
        {
          productId: '15b6fc6f-327a-4ec4-896f-486349e85a3d',
          quantity: 1,
          deliveryOptionId: '2'
        }
      ];
    }
  },

  saveToStorage() {
    localStorage.setItem(localStorageKey, JSON.stringify(this.cartItems));
  },

  addToCart(productId) {
    let matchingItem = this.cartItems.find(item => item.productId === productId);

    if (matchingItem) {
      matchingItem.quantity += 1;
    } else {
      this.cartItems.push({
        productId: productId,
        quantity: 1,
        deliveryOptionId: '1'
      });
    }

    this.saveToStorage();
  },

  removeFromCart(productId) {
    const index = this.cartItems.findIndex(item => item.productId === productId);
    if (index !== -1) {
      this.cartItems.splice(index, 1);
      this.saveToStorage();
    }
  },

  updateDeliveryOption(productId, deliveryOptionId) {
    let matchingItem = this.cartItems.find(item => item.productId === productId);
    if (matchingItem) {
      matchingItem.deliveryOptionId = deliveryOptionId;
      this.saveToStorage();
    }
  }
};

return cart;
}
const cart= Cart('cart-oop');
const businessCart=Cart('cart-business');k

cart.loadFromStorage();

businessCart.loadFromStorage();

console.log(cart);
console.log(businessCart);