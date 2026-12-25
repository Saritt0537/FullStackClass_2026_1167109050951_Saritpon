const productForm = document.getElementById('product-form');
const categoryFilter = document.getElementById('category-filter');
const productList = document.getElementById('product-list');
const cartList = document.getElementById('cart-list');
const cartTotal = document.getElementById('cart-total');
const currencyFormatter = new Intl.NumberFormat('th-TH', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2
});

const products = [];
const cart = new Map();
let nextProductId = 1;

function formatPrice(price) {
  return `${currencyFormatter.format(price)} บาท`;
}

function renderProducts() {
  productList.replaceChildren();
  const selectedCategory = categoryFilter.value;
  const visibleProducts = products.filter((product) =>
    !selectedCategory || product.category === selectedCategory
  );

  if (visibleProducts.length === 0) {
    const emptyMessage = document.createElement('p');
    emptyMessage.textContent = products.length === 0
      ? 'ยังไม่มีสินค้า'
      : 'ไม่มีสินค้าในประเภทนี้';
    productList.append(emptyMessage);
    return;
  }

  visibleProducts.forEach((product) => {
    const card = document.createElement('article');
    const name = document.createElement('h3');
    const category = document.createElement('p');
    const price = document.createElement('p');
    const addButton = document.createElement('button');

    name.textContent = product.name;
    category.textContent = `ประเภท: ${product.category}`;
    price.textContent = `ราคา: ${formatPrice(product.price)}`;
    addButton.type = 'button';
    addButton.textContent = 'เพิ่มลงตะกร้า';
    addButton.addEventListener('click', () => {
      cart.set(product.id, (cart.get(product.id) || 0) + 1);
      renderCart();
    });

    card.append(name, category, price, addButton);
    productList.append(card);
  });
}

function renderCart() {
  cartList.replaceChildren();
  let total = 0;

  cart.forEach((quantity, productId) => {
    const product = products.find((item) => item.id === productId);
    if (!product) {
      return;
    }

    const subtotal = product.price * quantity;
    total += subtotal;

    const item = document.createElement('li');
    item.textContent = `${product.name} x ${quantity} - ${formatPrice(subtotal)}`;
    cartList.append(item);
  });

  cartTotal.textContent = formatPrice(total);
}

productForm.addEventListener('submit', (event) => {
  event.preventDefault();

  if (!productForm.reportValidity()) {
    return;
  }

  const formData = new FormData(productForm);
  const name = formData.get('name').trim();
  const price = Number(formData.get('price'));

  if (!name || !Number.isFinite(price) || price < 0) {
    return;
  }

  products.push({
    id: nextProductId++,
    name,
    category: formData.get('category'),
    price
  });

  productForm.reset();
  renderProducts();
});

categoryFilter.addEventListener('change', renderProducts);

renderProducts();
renderCart();
