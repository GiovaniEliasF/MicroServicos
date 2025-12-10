const PRODUCT_API = 'http://localhost:3001/products';
const ORDER_API = 'http://localhost:3002/orders';

// Carregar dados ao iniciar
document.addEventListener('DOMContentLoaded', () => {
    fetchProducts();
    fetchOrders();
});

// --- Funções de Produtos ---

async function fetchProducts() {
    try {
        const res = await fetch(PRODUCT_API);
        const products = await res.json();
        const tbody = document.querySelector('#productsTable tbody');
        tbody.innerHTML = products.map(p => `
            <tr>
                <td>${p.id}</td>
                <td>${p.name}</td>
                <td>R$ ${p.price.toFixed(2)}</td>
            </tr>
        `).join('');
    } catch (err) {
        console.error('Erro ao buscar produtos:', err);
    }
}

async function createProduct() {
    const name = document.getElementById('prodName').value;
    const price = document.getElementById('prodPrice').value;

    if (!name || !price) return alert('Preencha nome e preço');

    try {
        await fetch(PRODUCT_API, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, price: parseFloat(price) })
        });
        document.getElementById('prodName').value = '';
        document.getElementById('prodPrice').value = '';
        fetchProducts(); // Atualiza a lista
    } catch (err) {
        alert('Erro ao criar produto');
    }
}

// --- Funções de Pedidos ---

async function fetchOrders() {
    try {
        const res = await fetch(ORDER_API);
        const orders = await res.json();
        const tbody = document.querySelector('#ordersTable tbody');
        tbody.innerHTML = orders.map(o => `
            <tr>
                <td>${o.id}</td>
                <td>${o.productId}</td>
                <td>R$ ${o.total.toFixed(2)}</td>
            </tr>
        `).join('');
    } catch (err) {
        console.error('Erro ao buscar pedidos:', err);
    }
}

async function createOrder() {
    const productId = document.getElementById('orderProdId').value;

    if (!productId) return alert('Informe o ID do produto');

    try {
        const res = await fetch(ORDER_API, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ productId: parseInt(productId) })
        });

        if (!res.ok) {
            const error = await res.json();
            throw new Error(error.error || 'Erro desconhecido');
        }

        document.getElementById('orderProdId').value = '';
        fetchOrders(); // Atualiza a lista de pedidos
    } catch (err) {
        alert('Erro ao criar pedido: ' + err.message);
    }
}
