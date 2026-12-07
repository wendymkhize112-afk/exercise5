// TODO: Create a multiline string using template literals 

const addressBlock = `123 Main Street
Apt 4B
Cape Town, 8001`;

console.log(addressBlock);

// Multiline string with embedded expressions (${...}) and logic
const user = { name: "Sipho", role: "Developer", items: 3 };
const summaryCard = `
User Profile: ${user.name}
Role: ${user.role.toUpperCase()}
Status: ${user.items > 0 ? `${user.items} active tasks` : "No active tasks"}
`.trim(); // .trim() removes the leading/trailing newline from the backticks

console.log(summaryCard);


const buildSqlQuery = (table, limit) => {
  return `
    SELECT id, created_at
    FROM ${table}
    WHERE active = true
    LIMIT ${limit};
  `
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .join("\n");
}

console.log(buildSqlQuery("orders", 10));

// 4. Multiline HTML template fragment
const badgeHtml = `
<div class="badge" data-count="${user.items}">
  <span>${user.name}</span>
  <strong>${user.items}</strong>
</div>
`.trim();

console.log(badgeHtml);


// TODO: Create a function that uses template literals for HTML generation 
function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function renderProductCard(product) {
  const tagsMarkup = (product.tags || [])
    .map((tag) => `<li class="tag">${escapeHtml(tag)}</li>`)
    .join("");

  const saleBadge = product.onSale
    ? `<span class="badge badge--sale">Sale</span>`
    : "";

  return `
    <article class="product-card" data-id="${escapeHtml(product.id)}">
      <header class="product-card__header">
        <h3 class="product-card__title">${escapeHtml(product.title)}</h3>
        ${saleBadge}
      </header>
      <p class="product-card__price">$${Number(product.price).toFixed(2)}</p>
      ${
        tagsMarkup
          ? `<ul class="product-card__tags">${tagsMarkup}</ul>`
          : ""
      }
    </article>
  `.trim();
}



// TODO: Convert regular functions to arrow functions 

function add(a, b) {
  return a + b;
}
// Arrow equivalent:
const addArrow = (a, b) => a + b;


function double(n) {
  return n * 2;
}
// Arrow equivalent:
const doubleArrow = n => n * 2;

// No parameters -> empty parentheses are required
function getTimestamp() {
  return Date.now();
}
// Arrow equivalent:
const getTimestampArrow = () => Date.now();


function formatPrice(amount, currency = "$") {
  const rounded = Number(amount).toFixed(2);
  return `${currency}${rounded}`;
}

const formatPriceArrow = (amount, currency = "$") => {
  const rounded = Number(amount).toFixed(2);
  return `${currency}${rounded}`;
};


function createUser(name, role) {
  return { name: name, role: role };
}

const createUserArrow = (name, role) => ({ name, role });


const numbers = [1, 2, 3, 4, 5];
const evens = numbers.filter(function (num) {
  return num % 2 === 0;
});

const evensArrow = numbers.filter(num => num % 2 === 0);

// TODO: Use arrow functions with array methods 

const orders = [
  { id: 1, customer: "Sipho", item: "Keyboard", qty: 1, price: 120, delivered: true },
  { id: 2, customer: "Nadia", item: "Monitor", qty: 2, price: 350, delivered: false },
  { id: 3, customer: "Sipho", item: "Mouse", qty: 1, price: 45, delivered: true },
  { id: 4, customer: "Tariq", item: "Desk Lamp", qty: 3, price: 30, delivered: true }
];


const orderSummaries = orders.map(order => ({
  label: `${order.item} (x${order.qty})`,
  total: order.qty * order.price
}));

const deliveredOrders = orders.filter(order => order.delivered);


const siphoDeliveredItems = orders
  .filter(order => order.customer === "Sipho" && order.delivered)
  .map(order => order.item);


const pendingOrder = orders.find(order => !order.delivered);


const hasExpensiveItem = orders.some(order => order.price >= 300);
const allDelivered = orders.every(order => order.delivered);


const totalRevenue = orders.reduce(
  (sum, order) => sum + order.qty * order.price,
  0
);


orders.forEach(order => {
  console.log(`Order #${order.id}: ${order.customer} - ${order.item}`);
});





