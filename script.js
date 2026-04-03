// script.js - Pro Layout & Filtering

const menuData = {
    pizzas: {
        title: "Pizzas Premium", desc: "Nuestros 3 estilos de masa exclusivos.", icon: "🍕", theme: "theme-pizzas",
        items: [
            { id: "p_f_1", name: "Humita", price: 420, tag: "Fugazzeta", desc: "Pizza rellena de elote desgranado, mezcla de quesos y epazote, bañada en chimichurri, cebolla morada, parmesano y chipotle.", img: "https://images.unsplash.com/photo-1541745537411-b8046bc6e662?q=80&w=800&auto=format&fit=crop" },
            { id: "p_f_2", name: "6", price: 465, tag: "Fugazzeta", desc: "Mezcla de queso mozzarella, provolone ahumado, requesón, holandés, parmesano y cabra.", img: "https://images.unsplash.com/photo-1573821663912-569905455b1c?q=80&w=800&auto=format&fit=crop" },
            { id: "p_f_3", name: "Chorizo Argentino", price: 465, tag: "Fugazzeta", desc: "Pizza rellena de mezcla de quesos y chorizo argentino, cubierta con cebolla morada, chimichurri y parmesano.", img: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?q=80&w=800&auto=format&fit=crop" },
            { id: "p_f_4", name: "Pepperoni (Fugazzeta)", price: 410, tag: "Fugazzeta", desc: "Pizza rellena de pepperoni, mezcla de quesos, cubierta de chimichurri y parmesano.", img: "https://images.unsplash.com/photo-1628840042765-356cda07504e?q=80&w=800&auto=format&fit=crop" },
            { id: "p_f_5", name: "Dante", price: 465, tag: "Fugazzeta", desc: "Pizza rellena de pesto de tomate deshidratado, mezcla de 4 quesos, camarones, tocino, jalapeño, miel, y chimichurri.", img: "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=800&auto=format&fit=crop" },
            { id: "p_n_1", name: "Maggie", price: 185, tag: "Napolitana", desc: "Queso mozzarella, tomate, albahaca y aceite de oliva.", img: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?q=80&w=800&auto=format&fit=crop" },
            { id: "p_n_2", name: "Pistachio", price: 275, tag: "Napolitana", desc: "Queso parmesano, aceite de oliva, cebolla morada, pistaches y miel.", img: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=800&auto=format&fit=crop" },
            { id: "p_n_3", name: "Eureka", price: 275, tag: "Napolitana", desc: "Queso mozzarella, salsa de limón eureka, queso requesón, arúgula, tocino crujiente y ralladura de limón.", img: "https://images.unsplash.com/photo-1593504049359-74330189a345?q=80&w=800&auto=format&fit=crop" },
            { id: "p_n_4", name: "Cuore", price: 310, tag: "Napolitana", desc: "Queso mozzarella, pesto de albahaca, aceitunas verdes, corazón de alcachofa, alcaparras y queso parmesano.", img: "https://images.unsplash.com/photo-1600028068383-ea11a7a101f3?q=80&w=800&auto=format&fit=crop" },
            { id: "p_n_5", name: "Formaggi", price: 355, tag: "Napolitana", desc: "Queso mozzarella, salsa de tomate, queso ahumado, queso de cabra, queso parmesano y queso requesón.", img: "https://images.unsplash.com/photo-1517686469429-8bdb88b9f907?q=80&w=800&auto=format&fit=crop" },
            { id: "p_n_6", name: "Pepperoni (Napolitana)", price: 275, tag: "Napolitana", desc: "Queso mozzarella, salsa de tomate y pepperoni.", img: "https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?q=80&w=800&auto=format&fit=crop" },
            { id: "p_n_7", name: "Clementina", price: 285, tag: "Napolitana", desc: "Masa con ralladura de mandarina, queso mozzarella fresco, arúgula, pistaches, y tomate cherry.", img: "https://images.unsplash.com/photo-1613564834361-9436948817d1?q=80&w=800&auto=format&fit=crop" },
            { id: "p_r_1", name: "Pomodoro", price: 235, tag: "Romana", desc: "Queso mozzarella en casa, tomate, cherry albahaca y aceite de oliva.", img: "https://images.unsplash.com/photo-1564936281291-2945514f7b6c?q=80&w=800&auto=format&fit=crop" },
            { id: "p_r_2", name: "Romero", price: 285, tag: "Romana", desc: "Aceite de oliva, parmesano, romero fresco, arugula, aceitunas verdes, miel de abeja y salami.", img: "https://images.unsplash.com/photo-1528137871618-79d2761e3fd5?q=80&w=800&auto=format&fit=crop" },
            { id: "p_r_3", name: "Sunny", price: 310, tag: "Romana", desc: "Queso provolone ahumado, alcaparras, cangrejo, camarones, perejil, pimiento morrón y aceitunas verdes.", img: "https://images.unsplash.com/photo-1458642849426-cfb724f15ef7?q=80&w=800&auto=format&fit=crop" },
            { id: "p_r_4", name: "Rustique", price: 195, tag: "Romana", desc: "Clásica receta romana con los sabores rústicos del campo artesanal.", img: "https://images.unsplash.com/photo-1605478235282-eeb19c22e44d?q=80&w=800&auto=format&fit=crop" }
        ]
    },
    icecreams: {
        title: "Helados Premium", desc: "Gelato italiano denso, cremoso y lleno de sabor.", icon: "🍦", theme: "theme-icecreams",
        items: [
            { id: "i1", name: "Vainilla Bourbon", price: 110, tag: "Clásico", desc: "Gelato artesanal preparado con auténticas vainas de vainilla Bourbon de Madagascar.", img: "https://images.unsplash.com/photo-1563805042-7684c8e9e1cb?q=80&w=800&auto=format&fit=crop" },
            { id: "i2", name: "Pistacho Siciliano", price: 140, tag: "Premium", desc: "Hecho 100% con pistachos importados de Bronte, Sicilia.", img: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?q=80&w=800&auto=format&fit=crop" },
            { id: "i3", name: "Mio Cuore", price: 160, tag: "Fusión", desc: "Tiramisu clásico, soletas, cafe, mascarpone y cocoa.", img: "https://images.unsplash.com/photo-1571407921768-3de77ab0a720?q=80&w=800&auto=format&fit=crop" },
        ]
    },
    ramen: {
        title: "Neo Ramen", desc: "Caldos cocinados a baja temperatura (24h) y fideos elaborados a mano.", icon: "🍜", theme: "theme-ramen",
        items: [
            { id: "r1", name: "Tonkotsu Clásico", price: 230, tag: "Bowl Corto", desc: "Rico y cremoso caldo de cerdo, chashu de panza derretido, huevo ajitama.", img: "https://images.unsplash.com/photo-1557872943-16a5ac26437e?q=80&w=800&auto=format&fit=crop" },
            { id: "r2", name: "Spicy Miso Ramen", price: 245, tag: "Bowl Fuerte", desc: "Base de caldo mezclado con pasta de miso picante, maíz asado y cerdo picado picante.", img: "https://images.unsplash.com/photo-1623366302587-bcaef8f8d951?q=80&w=800&auto=format&fit=crop" }
        ]
    }
};

const STORAGE_KEY = 'gourmet_app_cart_v2';
let cart = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
let currentCategory = null;
let activeProduct = null;
let isAudioEnabled = true;
let activeTabFilter = 'Todos';

const els = {
    landingView: document.getElementById('view-landing'), menuView: document.getElementById('view-menu'),
    btnBack: document.getElementById('btn-back'), btnLogo: document.getElementById('btn-logo'),
    quickNav: document.getElementById('quick-nav'),
    catTitle: document.getElementById('category-title'), catDesc: document.getElementById('category-desc'),
    catIcon: document.getElementById('category-icon'), productsGrid: document.getElementById('products-grid'),
    skeletonGrid: document.getElementById('skeleton-grid'), subsContainer: document.getElementById('subcategories-container'),
    
    modal: document.getElementById('product-modal'), modalContent: document.getElementById('modal-content'),
    modalBg: document.getElementById('modal-overlay-bg'), modalImg: document.getElementById('modal-img'),
    modalTitle: document.getElementById('modal-title'), modalDesc: document.getElementById('modal-desc'),
    modalPrice: document.getElementById('modal-price'), modalTag: document.getElementById('modal-tag'),
    btnCloseModal: document.getElementById('btn-close-modal'), btnAddToCart: document.getElementById('btn-add-to-cart'),
    
    btnCartToggle: document.getElementById('btn-cart-toggle'), cartIconSvg: document.getElementById('cart-icon-svg'),
    cartBadge: document.getElementById('cart-badge'), cartSidebar: document.getElementById('cart-sidebar'),
    cartOverlay: document.getElementById('cart-overlay-bg'), btnCloseCart: document.getElementById('btn-close-cart'),
    cartItems: document.getElementById('cart-items'), cartEmptyState: document.getElementById('cart-empty-state'),
    cartSubtotal: document.getElementById('cart-subtotal'), cartTotal: document.getElementById('cart-total'),
    btnCheckout: document.getElementById('btn-checkout'), btnStartOrder: document.getElementById('btn-start-order'),
    audioClick: document.getElementById('audio-click')
};

// --- INTERSECTION OBSERVER ---
const observerOptions = { root: null, rootMargin: '0px', threshold: 0.1 };
const scrollObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const customDelay = entry.target.style.getPropertyValue('--reveal-delay');
            if (customDelay) entry.target.style.transitionDelay = customDelay;
            requestAnimationFrame(() => entry.target.classList.add('is-visible'));
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

function observeElements() {
    document.querySelectorAll('.reveal-item, .reveal-header').forEach(el => {
        el.classList.remove('is-visible');
        scrollObserver.unobserve(el);
        scrollObserver.observe(el);
    });
}

function init() {
    setupRippleEffect();
    observeElements();
    
    document.querySelectorAll('.category-card').forEach(card => card.addEventListener('click', (e) => {
        playPop(); openCategory(e.currentTarget.dataset.category);
    }));

    document.querySelectorAll('.quick-nav-btn').forEach(btn => btn.addEventListener('click', (e) => {
        playPop();
        const cat = e.currentTarget.dataset.category;
        if(currentCategory !== cat) openCategory(cat);
    }));

    els.btnBack.addEventListener('click', goToLanding);
    els.btnLogo.addEventListener('click', goToLanding);
    els.btnCloseModal.addEventListener('click', closeModal);
    els.modalBg.addEventListener('click', closeModal);
    
    els.btnAddToCart.addEventListener('click', () => {
        if(activeProduct) {
            playPop(); addToCart(activeProduct); flyToCartAnim(els.modalImg); closeModal();
        }
    });

    els.btnCartToggle.addEventListener('click', openCart);
    els.btnCloseCart.addEventListener('click', closeCart);
    els.cartOverlay.addEventListener('click', closeCart);
    els.btnStartOrder.addEventListener('click', () => { closeCart(); goToLanding(); });
    els.btnCheckout.addEventListener('click', () => {
        if(cart.length > 0) {
            alert('¡Orden Confirmada! Transición animada...');
            cart = []; saveCart(); updateCartUI(); closeCart();
        }
    });

    updateCartUI();
}

function setupRippleEffect() {
    document.body.addEventListener('mousedown', function (e) {
        let el = e.target.closest('.group');
        if(!el && e.target.id === 'btn-cart-toggle') el = e.target;
        if (!el) return;
        
        let container = el.querySelector('.ripple-container');
        if (!container) return;

        let rect = container.getBoundingClientRect();
        let size = Math.max(rect.width, rect.height);
        let x = e.clientX - rect.left - size / 2;
        let y = e.clientY - rect.top - size / 2;

        let ripple = document.createElement('span');
        ripple.style.width = ripple.style.height = `${size}px`;
        ripple.style.left = `${x}px`;
        ripple.style.top = `${y}px`;
        ripple.className = 'ripple ' + (el.id === 'btn-add-to-cart' ? 'ripple' : 'ripple-dark');
        
        container.appendChild(ripple);
        setTimeout(() => ripple.remove(), 600);
    });
}

function playPop() {
    if(!isAudioEnabled) return;
    try { els.audioClick.currentTime = 0; els.audioClick.play().catch(()=>{}); } catch(e){}
}

function openCategory(categoryId) {
    const data = menuData[categoryId];
    if (!data) return;
    
    // Reset filters
    activeTabFilter = 'Todos';
    const isNewSection = currentCategory === null;
    currentCategory = categoryId;
    
    document.body.className = `bg-brandBase text-gray-200 font-sans antialiased overflow-x-hidden min-h-screen transition-colors duration-700 ease-in-out selection:bg-pizza selection:text-white ${data.theme}`;

    els.catTitle.textContent = data.title;
    els.catDesc.textContent = data.desc;
    els.catIcon.textContent = data.icon;

    // Trigger visual refresh
    els.productsGrid.innerHTML = '';
    els.skeletonGrid.innerHTML = '';
    els.subsContainer.innerHTML = '';
    els.skeletonGrid.classList.remove('hidden');
    els.productsGrid.classList.add('hidden');
    
    for(let i=0; i<6; i++) {
        els.skeletonGrid.innerHTML += `
            <div class="rounded-3xl overflow-hidden bg-surface border border-white/5 shadow-soft flex flex-col h-72">
                <div class="h-44 w-full skeleton skeleton-dark"></div>
                <div class="p-5">
                    <div class="h-6 w-3/4 rounded-md mb-3 skeleton skeleton-dark"></div>
                    <div class="h-4 w-1/2 rounded-md skeleton skeleton-dark"></div>
                </div>
            </div>`;
    }

    if(isNewSection) {
        els.landingView.classList.remove('active-view');
        
        setTimeout(() => {
            els.landingView.style.display = 'none';
            els.menuView.style.display = 'block';
            els.quickNav.classList.remove('hidden');
            els.btnBack.classList.remove('hidden');
            
            requestAnimationFrame(() => {
                els.menuView.classList.add('active-view');
                els.btnBack.classList.remove('-translate-x-4', 'opacity-0');
                els.quickNav.classList.remove('translate-x-4', 'opacity-0');
                window.scrollTo({ top: 0, behavior: 'smooth' });
            });
        }, 500);
    } else {
        // Just jumping between categories
        els.btnBack.classList.remove('-translate-x-4', 'opacity-0');
        els.btnBack.classList.remove('hidden');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    // Highlight active quick nav button
    document.querySelectorAll('.quick-nav-btn').forEach(btn => {
        btn.classList.toggle('ring-2', btn.dataset.category === categoryId);
        btn.classList.toggle('ring-pizza', btn.dataset.category === categoryId);
        btn.classList.toggle('bg-white/10', btn.dataset.category === categoryId);
    });

    setTimeout(() => {
        buildCategoryPills(data);
        renderProducts(data.items);
        els.skeletonGrid.classList.add('hidden');
        els.productsGrid.classList.remove('hidden');
        observeElements();
    }, 600);
}

function goToLanding() {
    if(!currentCategory) return;
    playPop();
    currentCategory = null;
    document.body.className = "bg-brandBase text-gray-200 font-sans antialiased overflow-x-hidden min-h-screen transition-colors duration-700 ease-in-out selection:bg-pizza selection:text-white";
    
    els.menuView.classList.remove('active-view');
    els.btnBack.classList.add('-translate-x-4', 'opacity-0');
    els.quickNav.classList.add('translate-x-4', 'opacity-0');
    
    setTimeout(() => {
        els.menuView.style.display = 'none';
        els.landingView.style.display = 'flex';
        els.btnBack.classList.add('hidden');
        els.quickNav.classList.add('hidden');
        requestAnimationFrame(() => {
            els.landingView.classList.add('active-view');
            window.scrollTo({ top: 0, behavior: 'smooth' });
            observeElements(); 
        });
    }, 500);
}

function buildCategoryPills(data) {
    const tags = ["Todos", ...new Set(data.items.map(i => i.tag))];
    if(tags.length > 2) {
        els.subsContainer.innerHTML = tags.map((tag, idx) => {
            const isActive = tag === activeTabFilter;
            const activeClasses = isActive 
                ? "bg-pizza text-white border-pizza/50 shadow-[0_5px_15px_rgba(255,77,0,0.3)]" 
                : "bg-surface border-white/5 text-gray-400 hover:text-white shadow-soft hover:shadow-[0_5px_15px_rgba(0,0,0,0.5)]";
                
            return `<button 
                    class="reveal-item shrink-0 px-6 py-2 rounded-full transition-all duration-300 transform active:scale-95 text-sm font-bold tracking-wide border ${activeClasses}" 
                    style="--reveal-delay: ${idx * 0.05}s"
                    onclick="filterItems('${tag}', this)"
                >${tag}</button>`;
        }).join('');
    } else {
        els.subsContainer.innerHTML = '';
    }
}

// Attach to window so onclick inside raw HTML string works
window.filterItems = function(tag, btnElem) {
    if(!currentCategory) return;
    playPop();
    activeTabFilter = tag;
    
    // Update active UI classes for pills
    const allBtns = els.subsContainer.querySelectorAll('button');
    allBtns.forEach(b => {
        b.className = "reveal-item shrink-0 px-6 py-2 rounded-full transition-all duration-300 transform active:scale-95 text-sm font-bold tracking-wide border bg-surface border-white/5 text-gray-400 hover:text-white shadow-soft hover:shadow-[0_5px_15px_rgba(0,0,0,0.5)] is-visible";
    });
    btnElem.className = "reveal-item shrink-0 px-6 py-2 rounded-full transition-all duration-300 transform active:scale-95 text-sm font-bold tracking-wide border bg-pizza text-white border-pizza/50 shadow-[0_5px_15px_rgba(255,77,0,0.3)] is-visible";

    // Filter logic
    const data = menuData[currentCategory];
    const filteredArray = tag === 'Todos' ? data.items : data.items.filter(i => i.tag === tag);
    
    // Re-render
    els.productsGrid.innerHTML = '';
    renderProducts(filteredArray);
    observeElements();
};

function renderProducts(items) {
    items.forEach((item, index) => {
        const delay = (index % 6) * 0.05; 

        const card = document.createElement('div');
        card.className = "bg-surface border border-white/5 shadow-soft hover-lift rounded-[2rem] overflow-hidden cursor-pointer group flex flex-col h-full reveal-item focus-within:ring-4 focus-within:ring-pizza/20";
        card.style.setProperty('--reveal-delay', `${delay}s`);
        card.tabIndex = 0;
        
        card.innerHTML = `
            <div class="relative h-48 sm:h-52 overflow-hidden flex-shrink-0">
                <img src="${item.img}" alt="${item.name}" loading="lazy" class="w-full h-full object-cover transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110">
                <div class="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center backdrop-blur-[2px]">
                    <span class="text-white font-bold tracking-wide bg-black/80 backdrop-blur-md px-5 py-2.5 rounded-2xl transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 ease-spring shadow-xl border border-white/10">Ver detalles</span>
                </div>
            </div>
            <div class="p-6 flex flex-col justify-between flex-grow">
                <div>
                    <span class="text-[10px] font-bold uppercase tracking-wider text-gray-500 mb-1.5 block">${item.tag}</span>
                    <h3 class="text-xl font-bold font-heading mb-1 text-white leading-tight">${item.name}</h3>
                    <p class="text-sm line-clamp-2 mt-2 leading-relaxed text-gray-400">${item.desc}</p>
                </div>
                <div class="mt-5 pt-4 border-t border-white/5 flex justify-between items-center">
                    <span class="font-bold text-xl font-heading text-pizza">$${item.price.toFixed(2)}</span>
                    <button class="w-10 h-10 rounded-full bg-surfaceLight border border-white/5 flex items-center justify-center text-gray-300 group-hover:bg-pizza group-hover:text-white transition-colors duration-300 transform group-hover:scale-110 shadow-sm" aria-label="Añadir a pedido">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" /></svg>
                    </button>
                </div>
            </div>
        `;

        card.addEventListener('click', () => openModal(item));
        card.addEventListener('keypress', (e) => { if(e.key==='Enter') openModal(item); });
        els.productsGrid.appendChild(card);
    });
}

function openModal(item) {
    activeProduct = item;
    els.modalImg.src = item.img;
    els.modalTitle.textContent = item.name;
    els.modalDesc.textContent = item.desc;
    els.modalTag.textContent = item.tag;
    els.modalPrice.textContent = `$${item.price.toFixed(2)}`;
    
    els.modal.classList.remove('pointer-events-none');
    els.modal.classList.add('opacity-100');
    
    requestAnimationFrame(() => {
        els.modalContent.classList.remove('translate-y-full', 'sm:translate-y-[40px]', 'sm:scale-95');
        els.modalContent.classList.add('translate-y-0', 'sm:scale-100');
    });
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    els.modal.classList.add('pointer-events-none');
    els.modal.classList.remove('opacity-100');

    els.modalContent.classList.remove('translate-y-0', 'sm:scale-100');
    els.modalContent.classList.add('translate-y-full', 'sm:translate-y-[40px]', 'sm:scale-95');
    
    if(!els.cartSidebar.classList.contains('translate-x-0')) document.body.style.overflow = '';
    setTimeout(() => { activeProduct = null; }, 500); 
}

function saveCart() { localStorage.setItem(STORAGE_KEY, JSON.stringify(cart)); }

function addToCart(item) {
    const existingIdx = cart.findIndex(cItem => cItem.id === item.id);
    if(existingIdx >= 0) cart[existingIdx].qty += 1;
    else cart.push({ ...item, qty: 1 });
    saveCart(); updateCartUI();
}

function changeQty(id, delta) {
    playPop();
    const idx = cart.findIndex(i => i.id === id);
    if(idx >= 0) {
        cart[idx].qty += delta;
        if(cart[idx].qty <= 0) cart.splice(idx, 1);
        saveCart(); updateCartUI();
    }
}

function updateCartUI() {
    const totalItems = cart.reduce((acc, item) => acc + item.qty, 0);
    els.cartBadge.textContent = totalItems;
    
    if(totalItems > 0) {
        els.cartBadge.classList.replace('scale-0', 'scale-100');
        els.btnCheckout.disabled = false;
        els.cartEmptyState.style.display = 'none';
        els.btnCartToggle.classList.add('badge-pop');
        setTimeout(() => els.btnCartToggle.classList.remove('badge-pop'), 400);
    } else {
        els.cartBadge.classList.replace('scale-100', 'scale-0');
        els.btnCheckout.disabled = true;
        els.cartEmptyState.style.display = 'flex';
    }

    const existingRows = document.querySelectorAll('.cart-item-row');
    existingRows.forEach(n => n.remove());

    cart.forEach(item => {
        const el = document.createElement('div');
        el.className = 'cart-item-row flex gap-4 bg-surface p-3 sm:p-4 rounded-2xl shadow-[0_5px_15px_rgba(0,0,0,0.5)] border border-white/5 hover:border-pizza/40 transition-colors group';
        el.innerHTML = `
            <img src="${item.img}" class="w-16 h-16 sm:w-20 sm:h-20 object-cover rounded-xl shadow-sm">
            <div class="flex-1 flex flex-col justify-between py-0.5">
                <div>
                    <h4 class="font-bold text-white text-sm sm:text-base leading-none mb-1">${item.name}</h4>
                    <span class="text-pizza text-sm font-bold font-heading">$${(item.price * item.qty).toFixed(2)}</span>
                </div>
                <div class="flex items-center gap-2 bg-surfaceLight rounded-lg p-1 w-max border border-white/5">
                    <button class="w-7 h-7 flex justify-center items-center rounded-md bg-surface text-gray-400 shadow-sm font-bold text-lg hover:text-white transition-transform active:scale-90 btn-dec">-</button>
                    <span class="w-6 text-center font-bold text-sm text-gray-200">${item.qty}</span>
                    <button class="w-7 h-7 flex justify-center items-center rounded-md bg-surface text-gray-400 shadow-sm font-bold text-lg hover:text-white transition-transform active:scale-90 btn-inc">+</button>
                </div>
            </div>
        `;
        el.querySelector('.btn-dec').addEventListener('click', () => changeQty(item.id, -1));
        el.querySelector('.btn-inc').addEventListener('click', () => changeQty(item.id, 1));
        els.cartItems.appendChild(el);
    });

    const totalAmt = cart.reduce((acc, item) => acc + (item.price * item.qty), 0);
    els.cartSubtotal.textContent = `$${totalAmt.toFixed(2)}`;
    els.cartTotal.textContent = `$${totalAmt.toFixed(2)}`;
}

function flyToCartAnim(sourceElem) {
    if(!sourceElem) return;
    const clone = sourceElem.cloneNode();
    const rect = sourceElem.getBoundingClientRect();
    const cartRect = els.cartIconSvg.getBoundingClientRect();

    clone.classList.remove('w-full', 'h-full', 'group-hover:scale-105');
    clone.classList.add('flying-product');
    
    clone.style.width = `${rect.width}px`; clone.style.height = `${rect.height}px`;
    clone.style.left = `${rect.left}px`; clone.style.top = `${rect.top}px`;
    clone.style.transition = 'all 0.8s cubic-bezier(0.2, -0.6, 0.4, 1.4)'; 
    
    document.body.appendChild(clone);

    requestAnimationFrame(() => {
        clone.style.left = `${cartRect.left - 10}px`;
        clone.style.top = `${cartRect.top - 10}px`;
        clone.style.width = `30px`; clone.style.height = `30px`;
        clone.style.opacity = '0.3';
        clone.style.transform = `rotate(360deg) scale(0.2)`;
    });

    setTimeout(() => {
        clone.remove();
        els.btnCartToggle.classList.add('badge-pop');
        setTimeout(() => els.btnCartToggle.classList.remove('badge-pop'), 400);
    }, 800);
}

function openCart() {
    playPop();
    els.cartOverlay.classList.remove('opacity-0', 'pointer-events-none');
    els.cartSidebar.classList.remove('translate-x-full');
    els.cartSidebar.classList.add('translate-x-0');
    document.body.style.overflow = 'hidden';
}

function closeCart() {
    els.cartOverlay.classList.add('opacity-0', 'pointer-events-none');
    els.cartSidebar.classList.remove('translate-x-0');
    els.cartSidebar.classList.add('translate-x-full');
    if(els.modal.classList.contains('pointer-events-none')) document.body.style.overflow = '';
}

document.addEventListener('DOMContentLoaded', init);
