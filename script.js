const products = [
  {
    id: 1,
    name: "Laptop",
    price: 1200.0,
    inStock: true,
    description: "Powerful laptop for work and gaming.",
  },
  {
    id: 2,
    name: "Wireless Mouse",
    price: 25.5,
    inStock: true,
    description: "Ergonomic wireless mouse with long battery life.",
  },
  {
    id: 3,
    name: "Mechanical Keyboard",
    price: 75.0,
    inStock: false,
    description: "RGB mechanical keyboard with satisfying key presses.",
  },
  {
    id: 4,
    name: "Monitor",
    price: 300.0,
    inStock: true,
    description: "27-inch 4K monitor with vibrant colors.",
  },
  {
    id: 5,
    name: "Webcam",
    price: 50.0,
    inStock: true,
    description: "Full HD webcam for clear video calls.",
  },
  {
    id: 6,
    name: "Headphones",
    price: 150.0,
    inStock: false,
    description: "Noise-cancelling over-ear headphones with premium sound.",
  },
];

const cart = {
  items: [],

  addItem: function (product) {
    const result = this.items.find(function (p) {
      return p.id === product.id;
    });

    if (result) {
      this.items = this.items.map(function (p) {
        return p.id === product.id ? { ...p, quantity: p.quantity + 1 } : p;
      });
    } else {
      this.items.push({
        ...product,
        quantity: 1,
      });
    }
  },

  deleteItem: function (id) {},

  clear: function () {},

  totalPrice: function () {},

  displayCart: function () {
    console.log("Cart Items: ", this.items);
  },
};

// add To cart
cart.displayCart();
cart.addItem({
  id: 2,
  name: "Wireless Mouse",
  price: 25.5,
  inStock: true,
  description: "Ergonomic wireless mouse with long battery life.",
});

cart.addItem({
  id: 2,
  name: "Wireless Mouse",
  price: 25.5,
  inStock: true,
  description: "Ergonomic wireless mouse with long battery life.",
});

// cart.addItem({
//   id: 4,
//   name: "Monitor",
//   price: 300.0,
//   inStock: true,
//   description: "27-inch 4K monitor with vibrant colors.",
// });
cart.displayCart();
