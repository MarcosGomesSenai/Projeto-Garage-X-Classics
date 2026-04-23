/* ============================================================
   GARAGE X CLASSICS — main.js v2
   Módulos:
   01. Navbar — efeito de sombra ao scroll
   02. Hero Selector — botões de linha no banner
   03. Linha Tabs — abas Retrô / Premium / Esportiva
   04. FAQ — accordion com aria-expanded
   05. Wishlist — favoritos com Set de IDs (sem duplicata)
   06. Toast — notificação flutuante
   07. Quick View Modal — visualização rápida
   08. Carrossel Editorial — slides com pausa no hover
   09. Carrinho — offcanvas com itens, subtotal e badge
   10. Busca por Carro — filtro real nos cards
   11. Chips de Compatibilidade — preenchem selects e rolam
   12. Galeria Lightbox — modal de foto em tamanho maior
   13. localStorage — persiste wishlist e carrinho
============================================================ */


/* ─── UTILITÁRIOS ────────────────────────────────────────────── */

function lsSet(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch (_) {}
}

function lsGet(key, fallback) {
  try {
    const v = localStorage.getItem(key);
    return v !== null ? JSON.parse(v) : fallback;
  } catch (_) { return fallback; }
}


/* ─── 01. NAVBAR SCROLL ──────────────────────────────────────── */
const navbar = document.getElementById('main-navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
});


/* ─── 02. HERO SELECTOR ──────────────────────────────────────── */
document.querySelectorAll('.hero-selector-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.hero-selector-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const linha = btn.dataset.linha;
    const tab = document.querySelector(`.linha-tab[data-tab="${linha}"]`);
    if (tab) {
      tab.click();
      document.getElementById('linha-section').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});


/* ─── 03. LINHA TABS ─────────────────────────────────────────── */
document.querySelectorAll('.linha-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.linha-tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.linha-panel').forEach(p => p.classList.remove('active'));
    tab.classList.add('active');
    document.getElementById('panel-' + tab.dataset.tab).classList.add('active');
  });
});


/* ─── 04. FAQ — ACCORDION com aria-expanded ─────────────────── */
function toggleFaq(btn) {
  const answer = btn.nextElementSibling;
  const isOpen = btn.classList.contains('open');
  document.querySelectorAll('.faq-question').forEach(q => {
    q.classList.remove('open');
    q.setAttribute('aria-expanded', 'false');
  });
  document.querySelectorAll('.faq-answer').forEach(a => a.classList.remove('open'));
  if (!isOpen) {
    btn.classList.add('open');
    btn.setAttribute('aria-expanded', 'true');
    answer.classList.add('open');
  }
}
document.querySelectorAll('.faq-question').forEach(btn => {
  btn.setAttribute('aria-expanded', btn.classList.contains('open') ? 'true' : 'false');
});


/* ─── 05. WISHLIST com Set de IDs ────────────────────────────── */
const wishSet = new Set(lsGet('gx-wish', []));

function getWishId(btn) {
  const card = btn.closest('[data-product-id]');
  return card ? card.dataset.productId : null;
}

function syncWishBadge() {
  const dot = document.getElementById('wish-dot');
  if (dot) dot.style.display = wishSet.size > 0 ? 'block' : 'none';
  lsSet('gx-wish', [...wishSet]);
}

function syncWishButtons(productId, active) {
  document.querySelectorAll(`[data-product-id="${productId}"] .btn-linha-wish,
                             [data-product-id="${productId}"] .prod-btn-wish`).forEach(b => {
    b.classList.toggle('active', active);
    b.setAttribute('aria-label', active ? 'Remover da wishlist' : 'Adicionar à wishlist');
  });
}

function toggleWish(btn) {
  const id = getWishId(btn);
  if (!id) {
    const wasActive = btn.classList.contains('active');
    btn.classList.toggle('active');
    btn.setAttribute('aria-label', wasActive ? 'Adicionar à wishlist' : 'Remover da wishlist');
    showToast(wasActive ? 'Removido da wishlist' : 'Salvo na sua wishlist ♥');
    return;
  }
  if (wishSet.has(id)) {
    wishSet.delete(id);
    syncWishButtons(id, false);
    showToast('Removido da wishlist');
  } else {
    wishSet.add(id);
    syncWishButtons(id, true);
    showToast('Salvo na sua wishlist ♥');
  }
  syncWishBadge();
}

function toggleWishFromModal() {
  const id = document._gxModalProductId;
  if (id && !wishSet.has(id)) {
    wishSet.add(id);
    syncWishButtons(id, true);
    syncWishBadge();
  }
  showToast('Salvo na sua wishlist ♥');
  bootstrap.Modal.getInstance(document.getElementById('quickViewModal')).hide();
}

wishSet.forEach(id => syncWishButtons(id, true));
syncWishBadge();


/* ─── 06. TOAST ──────────────────────────────────────────────── */
let toastTimer = null;

function showToast(msg, icon) {
  icon = icon || 'bi-check-circle-fill';
  const toast = document.getElementById('main-toast');
  const msgEl = document.getElementById('toast-msg');
  const iconEl = toast ? toast.querySelector('i') : null;
  if (msgEl) msgEl.textContent = msg;
  if (iconEl) iconEl.className = 'bi ' + icon;
  if (toast) toast.classList.add('show');
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { if (toast) toast.classList.remove('show'); }, 3000);
}


/* ─── 07. QUICK VIEW MODAL ───────────────────────────────────── */
function openQuickView(name, cat, price, desc, img, productId) {
  document.getElementById('modal-name').textContent  = name;
  document.getElementById('modal-cat').textContent   = cat;
  document.getElementById('modal-price').textContent = price;
  document.getElementById('modal-desc').textContent  = desc;
  document.getElementById('modal-img').src           = img;
  document._gxModalProductId = productId || null;
  const wishBtn = document.getElementById('modal-wish-btn');
  if (wishBtn && productId) {
    const inWish = wishSet.has(productId);
    wishBtn.innerHTML = '<i class="bi bi-heart' + (inWish ? '-fill' : '') + ' me-2"></i>' + (inWish ? 'Na Wishlist' : 'Wishlist');
  }
  new bootstrap.Modal(document.getElementById('quickViewModal')).show();
}


/* ─── 08. CARROSSEL EDITORIAL com pausa no hover ─────────────── */
let edCurrent = 0;
const edTotal = document.querySelectorAll('.editorial-slide').length || 2;

function goToSlide(n) {
  document.getElementById('ed-slide-' + edCurrent).classList.remove('active');
  document.querySelectorAll('.carousel-dot')[edCurrent].classList.remove('active');
  edCurrent = (n + edTotal) % edTotal;
  document.getElementById('ed-slide-' + edCurrent).classList.add('active');
  document.querySelectorAll('.carousel-dot')[edCurrent].classList.add('active');
}

function edNext() { goToSlide(edCurrent + 1); }
function edPrev() { goToSlide(edCurrent - 1); }

let edInterval = setInterval(edNext, 6000);
const carouselEl = document.getElementById('editorial-carousel');
if (carouselEl) {
  carouselEl.addEventListener('mouseenter', () => clearInterval(edInterval));
  carouselEl.addEventListener('mouseleave', () => { edInterval = setInterval(edNext, 6000); });
}


/* ─── 09. CARRINHO FRONTEND ──────────────────────────────────── */
let cartItems = lsGet('gx-cart', []);

function saveCart() { lsSet('gx-cart', cartItems); }

function getCartTotal() {
  return cartItems.reduce(function(sum, item) { return sum + item.price * item.qty; }, 0);
}

function syncCartBadge() {
  const total = cartItems.reduce(function(sum, i) { return sum + i.qty; }, 0);
  let badge = document.getElementById('cart-badge');
  const iconWrap = document.getElementById('cart-nav-icon');
  if (!iconWrap) return;
  if (!badge) {
    badge = document.createElement('span');
    badge.id = 'cart-badge';
    badge.className = 'badge-dot cart-badge-count';
    iconWrap.style.position = 'relative';
    iconWrap.appendChild(badge);
  }
  badge.textContent = total > 9 ? '9+' : (total > 0 ? total : '');
  badge.style.display = total > 0 ? 'flex' : 'none';
}

function renderCartOffcanvas() {
  const list = document.getElementById('cart-items-list');
  const subtotalEl = document.getElementById('cart-subtotal');
  if (!list) return;
  if (cartItems.length === 0) {
    list.innerHTML = '<div class="cart-empty"><i class="bi bi-bag" style="font-size:2.5rem;color:var(--muted)"></i><p style="color:var(--muted);font-family:var(--font-sub);font-size:11px;letter-spacing:2px;text-transform:uppercase;margin-top:12px">Carrinho vazio</p></div>';
  } else {
    list.innerHTML = cartItems.map(function(item) {
      return '<div class="cart-item" data-id="' + item.id + '">' +
        '<div class="cart-item-img"><img src="' + item.img + '" alt="' + item.name + '" onerror="this.style.opacity=0"></div>' +
        '<div class="cart-item-info">' +
          '<p class="cart-item-name">' + item.name + '</p>' +
          '<p class="cart-item-price">R$ ' + (item.price * item.qty).toLocaleString('pt-BR') + '</p>' +
          '<div class="cart-item-qty">' +
            '<button onclick="changeQty(\'' + item.id + '\',-1)" aria-label="Diminuir">−</button>' +
            '<span>' + item.qty + '</span>' +
            '<button onclick="changeQty(\'' + item.id + '\',1)" aria-label="Aumentar">+</button>' +
          '</div>' +
        '</div>' +
        '<button class="cart-item-remove" onclick="removeFromCart(\'' + item.id + '\')" aria-label="Remover"><i class="bi bi-x"></i></button>' +
      '</div>';
    }).join('');
  }
  if (subtotalEl) subtotalEl.textContent = 'R$ ' + getCartTotal().toLocaleString('pt-BR');
}

function addToCart(id, name, priceStr, img) {
  const price = parseInt(priceStr.replace(/\D/g, ''), 10);
  const existing = cartItems.find(function(i) { return i.id === id; });
  if (existing) {
    existing.qty += 1;
  } else {
    cartItems.push({ id: id, name: name, price: price, img: img, qty: 1 });
  }
  saveCart();
  syncCartBadge();
  showToast(name + ' adicionado ao carrinho');
  var offcanvasEl = document.getElementById('cartOffcanvas');
  if (offcanvasEl) { renderCartOffcanvas(); new bootstrap.Offcanvas(offcanvasEl).show(); }
}

function removeFromCart(id) {
  cartItems = cartItems.filter(function(i) { return i.id !== id; });
  saveCart(); syncCartBadge(); renderCartOffcanvas();
}

function changeQty(id, delta) {
  var item = cartItems.find(function(i) { return i.id === id; });
  if (!item) return;
  item.qty = Math.max(1, item.qty + delta);
  saveCart(); syncCartBadge(); renderCartOffcanvas();
}

var cartNavIcon = document.getElementById('cart-nav-icon');
if (cartNavIcon) {
  cartNavIcon.addEventListener('click', function(e) {
    e.preventDefault();
    renderCartOffcanvas();
    var offcanvasEl = document.getElementById('cartOffcanvas');
    if (offcanvasEl) new bootstrap.Offcanvas(offcanvasEl).show();
  });
}
syncCartBadge();


/* ─── 10. BUSCA POR CARRO — filtro real nos cards ────────────── */
var modelosPorMarca = {
  'Chevrolet': ['Opala', 'Camaro', 'Chevette'],
  'Volkswagen': ['Fusca', 'Kombi', 'Variant'],
  'Ford': ['Maverick', 'F100'],
  'Dodge': ['Dodge Dart'],
  'Alfa Romeo': ['Alfa Romeo GTV', 'Spider'],
  'Fiat': []
};

var selectMarca  = document.getElementById('select-marca');
var selectModelo = document.getElementById('select-modelo');
var selectAno    = document.getElementById('select-ano');
var btnBuscar    = document.getElementById('btn-buscar-carro');

if (selectMarca && selectModelo) {
  selectModelo.disabled = true;
  selectMarca.addEventListener('change', function() {
    var marca = selectMarca.value;
    var modelos = modelosPorMarca[marca] || [];
    selectModelo.innerHTML = '<option value="">Selecionar modelo</option>';
    modelos.forEach(function(m) {
      var opt = document.createElement('option');
      opt.value = m; opt.textContent = m;
      selectModelo.appendChild(opt);
    });
    selectModelo.disabled = modelos.length === 0;
  });
}

if (btnBuscar) {
  btnBuscar.addEventListener('click', function() {
    var modelo = selectModelo ? selectModelo.value.trim().toLowerCase() : '';
    if (!modelo) {
      if (selectMarca) { selectMarca.style.outline = '2px solid var(--red)'; setTimeout(function() { selectMarca.style.outline = ''; }, 2000); }
      showToast('Selecione ao menos um modelo', 'bi-exclamation-circle');
      return;
    }
    var found = 0;
    // Resetar todos antes de filtrar
    document.querySelectorAll('.linha-card').forEach(function(card) {
      var col = card.closest('.col-12, .col-sm-6, .col-xl-3');
      if (col) col.style.display = '';
    });
    // Filtrar em todos os painéis
    document.querySelectorAll('.linha-panel').forEach(function(panel) {
      var hasVisible = false;
      panel.querySelectorAll('.linha-card').forEach(function(card) {
        var compatText = (card.querySelector('.linha-card-compat') ? card.querySelector('.linha-card-compat').textContent : '').toLowerCase();
        var match = compatText.includes(modelo) || compatText.includes('universal');
        var col = card.closest('[class*="col-"]');
        if (col) col.style.display = match ? '' : 'none';
        if (match) { found++; hasVisible = true; }
      });
      // Ativa o painel que tiver resultados
      if (hasVisible) {
        var tabName = panel.id.replace('panel-', '');
        var tab = document.querySelector('.linha-tab[data-tab="' + tabName + '"]');
        if (tab) tab.click();
      }
    });
    document.getElementById('linha-section').scrollIntoView({ behavior: 'smooth' });
    showToast(found > 0 ? found + ' peça(s) para ' + selectModelo.value : 'Nenhuma peça encontrada para esse modelo');
  });
}

function resetCarSearch() {
  document.querySelectorAll('.linha-card').forEach(function(card) {
    var col = card.closest('[class*="col-"]');
    if (col) col.style.display = '';
  });
  if (selectMarca)  { selectMarca.value = ''; }
  if (selectModelo) { selectModelo.innerHTML = '<option value="">Selecionar modelo</option>'; selectModelo.disabled = true; }
  if (selectAno)    { selectAno.value = ''; }
}


/* ─── 11. CHIPS DE COMPATIBILIDADE ──────────────────────────── */
document.querySelectorAll('.compat-chip[data-modelo]').forEach(function(chip) {
  chip.addEventListener('click', function(e) {
    e.preventDefault();
    var modelo = chip.dataset.modelo;
    var marca  = chip.dataset.marca || '';
    if (selectMarca && marca) {
      selectMarca.value = marca;
      selectMarca.dispatchEvent(new Event('change'));
    }
    setTimeout(function() {
      if (selectModelo && modelo) selectModelo.value = modelo;
    }, 60);
    document.getElementById('car-search').scrollIntoView({ behavior: 'smooth' });
    showToast('Filtrando peças para ' + modelo);
  });
});


/* ─── 12. GALERIA LIGHTBOX ───────────────────────────────────── */
var lightboxModal = document.getElementById('galleryLightbox');
var lightboxImg   = document.getElementById('lightbox-img');

document.querySelectorAll('.gallery-cell').forEach(function(cell) {
  cell.style.cursor = 'pointer';
  cell.setAttribute('role', 'button');
  cell.setAttribute('tabindex', '0');
  cell.addEventListener('click', function() {
    var img = cell.querySelector('img');
    if (!img || !lightboxModal || !lightboxImg) return;
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    new bootstrap.Modal(lightboxModal).show();
  });
  cell.addEventListener('keydown', function(e) {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); cell.click(); }
  });
});


/* ─── 13. FILTRO MOBILE OFFCANVAS ────────────────────────────── */
function filterMobile(linha, btn) {
  document.querySelectorAll('.filter-chip').forEach(function(c) { c.classList.remove('active'); });
  btn.classList.add('active');
  var tab = document.querySelector('.linha-tab[data-tab="' + linha + '"]');
  if (tab) tab.click();
}
