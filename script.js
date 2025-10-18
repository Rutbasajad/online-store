const products = [
  {name: "Laptop", price: "$800", img: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=150&q=80"},
  {name: "Headphones", price: "$50", img: "https://images.unsplash.com/photo-1511376777868-611b54f68947?auto=format&fit=crop&w=150&q=80"},
  {name: "Watch", price: "$120", img: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&w=150&q=80"},
  {name: "Shoes", price: "$70", img: "https://images.unsplash.com/photo-1528701800489-20d132f090d7?auto=format&fit=crop&w=150&q=80"}
];

const productsContainer = document.getElementById("products");
const cartCount = document.getElementById("cart-count");
let cart = 0;

// Display products
products.forEach((p, index) => {
  const div = document.createElement("div");
  div.classList.add("product");
  div.innerHTML = `
    <img src="${p.img}" alt="${p.name}">
    <h3>${p.name}</h3>
    <p>${p.price}</p>
    <button onclick="addToCart(${index})">Add to Cart</button>
  `;
  productsContainer.appendChild(div);
});

// Add to cart
function addToCart(index) {
  cart++;
  cartCount.textContent = cart;
}

// AI Suggestion
document.getElementById("ai-btn").addEventListener("click", () => {
  const random = Math.floor(Math.random() * products.length);
  document.getElementById("ai-suggestion").textContent = `Try buying: ${products[random].name}!`;
});
