const CART_STORAGE_KEY = 'citricas_fruits_cart_v1';

const frutas = [
    {
        id: 'limao-taiti',
        nome: 'Limão Taiti',
        descricao: 'Perfeito para receitas e bebidas.',
        preco: 4.99,
        unidade: 'kg',
        imagem: './imagens/limao.jpg',
        alt: 'Limão Taiti fresco'
    },
    {
        id: 'kiwi-fresco',
        nome: 'Kiwi Fresco',
        descricao: 'Doce e levemente azedo.',
        preco: 12.99,
        unidade: 'kg',
        imagem: './imagens/kiwi.jpg',
        alt: 'Kiwi fresco cortado'
    },
    {
        id: 'laranja',
        nome: 'Laranja',
        descricao: 'Ideal para sucos naturais.',
        preco: 5.49,
        unidade: 'kg',
        imagem: './imagens/laranja.jpg',
        alt: 'Laranjas maduras'
    },
    {
        id: 'tangerina',
        nome: 'Tangerina',
        descricao: 'Doce e muito suculenta.',
        preco: 7.99,
        unidade: 'kg',
        imagem: './imagens/tangerina.jpg',
        alt: 'Tangerinas frescas'
    },
    {
        id: 'abacaxi',
        nome: 'Abacaxi',
        descricao: 'Sabor tropical refrescante.',
        preco: 6.50,
        unidade: 'unidade',
        imagem: './imagens/abacaxi.jpg',
        alt: 'Abacaxi tropical'
    }
];

function formatPrice(valor) {
    return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

function loadCart() {
    try {
        const raw = localStorage.getItem(CART_STORAGE_KEY);
        return raw ? JSON.parse(raw) : [];
    } catch {
        return [];
    }
}

function saveCart(cart) {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
}

let toastTimer = null;
function showToast(message) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
        toast.classList.add('hidden');
    }, 2500);
}

function addToCart(frutaId) {
    const fruta = frutas.find((item) => item.id === frutaId);
    if (!fruta) return;

    const cart = loadCart();
    const existing = cart.find((item) => item.id === fruta.id);
    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({
            id: fruta.id,
            nome: fruta.nome,
            preco: fruta.preco,
            unidade: fruta.unidade,
            qty: 1
        });
    }

    saveCart(cart);
    renderCart();
    showToast(`${fruta.nome} adicionado ao carrinho!`);
}

function updateQty(index, delta) {
    const cart = loadCart();
    if (!cart[index]) return;

    cart[index].qty += delta;
    if (cart[index].qty <= 0) {
        cart.splice(index, 1);
    }

    saveCart(cart);
    renderCart();
}

function renderCart() {
    const cart = loadCart();
    const countEl = document.getElementById('cart-count');
    const itemsEl = document.getElementById('cart-items');
    const totalEl = document.getElementById('cart-total');

    const totalItems = cart.reduce((acc, item) => acc + item.qty, 0);
    const totalPrice = cart.reduce((acc, item) => acc + item.preco * item.qty, 0);

    if (countEl) countEl.textContent = String(totalItems);
    if (totalEl) totalEl.textContent = formatPrice(totalPrice);
    if (!itemsEl) return;

    itemsEl.replaceChildren();

    if (cart.length === 0) {
        const empty = document.createElement('p');
        empty.style.color = '#666';
        empty.textContent = 'Seu carrinho está vazio. Escolha suas frutas favoritas!';
        itemsEl.appendChild(empty);
        return;
    }

    cart.forEach((item, index) => {
        const row = document.createElement('div');
        row.className = 'cart-item';

        const info = document.createElement('div');
        info.className = 'cart-item-info';

        const title = document.createElement('strong');
        title.textContent = item.nome;

        const details = document.createElement('small');
        details.textContent = `${formatPrice(item.preco)} / ${item.unidade}`;

        info.append(title, details);

        const actions = document.createElement('div');
        actions.className = 'cart-item-actions';

        const minusBtn = document.createElement('button');
        minusBtn.type = 'button';
        minusBtn.textContent = '-';
        minusBtn.setAttribute('aria-label', `Remover uma unidade de ${item.nome}`);
        minusBtn.addEventListener('click', () => updateQty(index, -1));

        const qtySpan = document.createElement('span');
        qtySpan.textContent = String(item.qty);

        const plusBtn = document.createElement('button');
        plusBtn.type = 'button';
        plusBtn.textContent = '+';
        plusBtn.setAttribute('aria-label', `Adicionar uma unidade de ${item.nome}`);
        plusBtn.addEventListener('click', () => updateQty(index, 1));

        actions.append(minusBtn, qtySpan, plusBtn);
        row.append(info, actions);
        itemsEl.appendChild(row);
    });
}

function renderProducts() {
    const container = document.getElementById('grid-produtos');
    if (!container) return;

    container.replaceChildren();

    frutas.forEach((item) => {
        const card = document.createElement('article');
        card.className = 'card';

        const img = document.createElement('img');
        img.src = item.imagem;
        img.alt = item.alt;
        img.loading = 'lazy';

        const content = document.createElement('div');
        content.className = 'card-content';

        const title = document.createElement('h3');
        title.textContent = item.nome;

        const desc = document.createElement('p');
        desc.textContent = item.descricao;

        const price = document.createElement('span');
        price.className = 'preco';
        price.textContent = `${formatPrice(item.preco)} / ${item.unidade}`;

        const buyBtn = document.createElement('button');
        buyBtn.type = 'button';
        buyBtn.textContent = 'Comprar';
        buyBtn.addEventListener('click', () => addToCart(item.id));

        content.append(title, desc, price, buyBtn);
        card.append(img, content);
        container.appendChild(card);
    });
}

function setupNavigation() {
    const menuToggle = document.getElementById('menu-toggle');
    const navLinks = document.getElementById('nav-links');
    if (!menuToggle || !navLinks) return;

    function closeMenu() {
        navLinks.classList.remove('active');
        menuToggle.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
    }

    menuToggle.addEventListener('click', () => {
        const isOpen = navLinks.classList.toggle('active');
        menuToggle.classList.toggle('open', isOpen);
        menuToggle.setAttribute('aria-expanded', String(isOpen));
    });

    document.querySelectorAll('.nav-links a').forEach((link) => {
        link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') closeMenu();
    });
}

function setupCartDrawer() {
    const openBtn = document.getElementById('open-cart-btn');
    const closeBtn = document.getElementById('close-cart-btn');
    const backdrop = document.getElementById('cart-backdrop');
    const drawer = document.getElementById('cart-drawer');
    const checkoutBtn = document.getElementById('checkout-btn');
    const ctaOrderBtn = document.getElementById('cta-order-btn');

    function openCart() {
        backdrop?.classList.remove('hidden');
        drawer?.classList.remove('hidden');
    }

    function closeCart() {
        backdrop?.classList.add('hidden');
        drawer?.classList.add('hidden');
    }

    openBtn?.addEventListener('click', openCart);
    closeBtn?.addEventListener('click', closeCart);
    backdrop?.addEventListener('click', closeCart);

    ctaOrderBtn?.addEventListener('click', () => {
        const cart = loadCart();
        if (cart.length > 0) {
            openCart();
        } else {
            document.getElementById('produtos')?.scrollIntoView({ behavior: 'smooth' });
            showToast('Escolha suas frutas para iniciar o pedido.');
        }
    });

    checkoutBtn?.addEventListener('click', () => {
        const cart = loadCart();
        if (cart.length === 0) {
            showToast('Seu carrinho está vazio.');
            return;
        }
        saveCart([]);
        renderCart();
        closeCart();
        showToast('Pedido realizado com sucesso! Obrigado pela preferência.');
    });
}

document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    renderCart();
    setupNavigation();
    setupCartDrawer();
});
