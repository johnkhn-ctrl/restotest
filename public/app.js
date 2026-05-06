const state = {
  language: localStorage.getItem('language') || 'en',
  menu: null,
  activeCategory: 'popular',
  search: '',
  cart: loadCart(),
  selectedItem: null,
  selectedQuantity: 1,
  selectedOptions: {},
  currentOrder: null
};

const translations = {
  en: {
    tableExperience: 'Table experience',
    premiumDigitalMenu: 'Premium digital menu',
    heroTitle: 'Order smoothly from your table.',
    freshDaily: 'Fresh daily',
    waiterReady: 'Waiter-ready summary',
    rtlReady: 'Arabic RTL ready',
    todaySpecial: 'Today’s special',
    tapCustomize: 'Tap any dish to customize it',
    browseMenu: 'Browse menu',
    chooseItems: 'Choose your items',
    search: 'Search',
    searchPlaceholder: 'Search dishes, drinks, tags...',
    cart: 'Cart',
    yourTableOrder: 'Your table order',
    cartSummary: 'Cart summary',
    clear: 'Clear',
    tableNumber: 'Table number',
    tablePlaceholder: 'e.g. 12',
    emptyCartTitle: 'Your cart is empty.',
    emptyCartText: 'Add a dish to build an order the waiter can read quickly.',
    subtotal: 'Subtotal',
    tax: 'Tax',
    total: 'Total',
    showToWaiter: 'Show to Waiter',
    viewCart: 'View cart',
    waiterScreen: 'Waiter screen',
    orderSummary: 'Order summary',
    waiterInstruction: 'Show this screen to your waiter. The layout is intentionally large and easy to scan.',
    keepEditing: 'Keep editing',
    sendOrder: 'Send order',
    addToCart: 'Add to cart',
    updateQuantity: 'Quantity',
    specialInstructions: 'Special instructions',
    notesPlaceholder: 'Allergies, no onion, sauce on the side...',
    required: 'Required',
    optional: 'Optional',
    itemAdded: 'Item added to cart.',
    cartCleared: 'Cart cleared.',
    remove: 'Remove',
    qty: 'Qty',
    items: 'items',
    item: 'item',
    noResults: 'No items match your search.',
    table: 'Table',
    orderId: 'Order ID',
    pending: 'Not sent yet',
    sent: 'Sent',
    customizations: 'Customizations',
    notes: 'Notes',
    noNotes: 'No notes',
    orderSent: 'Order sent successfully.',
    orderFailed: 'Could not send order. You can still show the waiter this screen.',
    languageToggle: 'العربية',
    priceFrom: 'From',
    prep: 'Prep',
    taxLabel: 'Tax',
    grandTotal: 'Grand total',
    close: 'Close'
  },
  ar: {
    tableExperience: 'تجربة الطاولة',
    premiumDigitalMenu: 'قائمة رقمية فاخرة',
    heroTitle: 'اطلب بسهولة من طاولتك.',
    freshDaily: 'طازج يومياً',
    waiterReady: 'ملخص واضح للنادل',
    rtlReady: 'يدعم العربية',
    todaySpecial: 'طبق اليوم',
    tapCustomize: 'اضغط على أي طبق لتخصيصه',
    browseMenu: 'تصفح القائمة',
    chooseItems: 'اختر طلبك',
    search: 'بحث',
    searchPlaceholder: 'ابحث عن أطباق أو مشروبات أو وسوم...',
    cart: 'السلة',
    yourTableOrder: 'طلب طاولتك',
    cartSummary: 'ملخص السلة',
    clear: 'مسح',
    tableNumber: 'رقم الطاولة',
    tablePlaceholder: 'مثلاً 12',
    emptyCartTitle: 'السلة فارغة.',
    emptyCartText: 'أضف طبقاً لبناء طلب واضح وسريع القراءة للنادل.',
    subtotal: 'المجموع الفرعي',
    tax: 'الضريبة',
    total: 'الإجمالي',
    showToWaiter: 'اعرض للنادل',
    viewCart: 'عرض السلة',
    waiterScreen: 'شاشة النادل',
    orderSummary: 'ملخص الطلب',
    waiterInstruction: 'اعرض هذه الشاشة للنادل. التصميم كبير وواضح ليسهل قراءته بسرعة.',
    keepEditing: 'متابعة التعديل',
    sendOrder: 'إرسال الطلب',
    addToCart: 'إضافة للسلة',
    updateQuantity: 'الكمية',
    specialInstructions: 'تعليمات خاصة',
    notesPlaceholder: 'حساسية، بدون بصل، الصوص على الجانب...',
    required: 'إلزامي',
    optional: 'اختياري',
    itemAdded: 'تمت إضافة العنصر للسلة.',
    cartCleared: 'تم مسح السلة.',
    remove: 'إزالة',
    qty: 'الكمية',
    items: 'عناصر',
    item: 'عنصر',
    noResults: 'لا توجد عناصر تطابق البحث.',
    table: 'الطاولة',
    orderId: 'رقم الطلب',
    pending: 'لم يرسل بعد',
    sent: 'تم الإرسال',
    customizations: 'التخصيصات',
    notes: 'الملاحظات',
    noNotes: 'لا توجد ملاحظات',
    orderSent: 'تم إرسال الطلب بنجاح.',
    orderFailed: 'تعذر إرسال الطلب. يمكنك ما زال عرض هذه الشاشة للنادل.',
    languageToggle: 'English',
    priceFrom: 'ابتداءً من',
    prep: 'التحضير',
    taxLabel: 'الضريبة',
    grandTotal: 'الإجمالي النهائي',
    close: 'إغلاق'
  }
};

const els = {
  restaurantName: document.querySelector('#restaurantName'),
  restaurantTagline: document.querySelector('#restaurantTagline'),
  todaySpecial: document.querySelector('#todaySpecial'),
  languageToggle: document.querySelector('#languageToggle'),
  categoryTabs: document.querySelector('#categoryTabs'),
  menuGrid: document.querySelector('#menuGrid'),
  searchInput: document.querySelector('#searchInput'),
  cartPanel: document.querySelector('.cart-panel'),
  desktopCartButton: document.querySelector('#desktopCartButton'),
  desktopCartCount: document.querySelector('#desktopCartCount'),
  mobileCartBar: document.querySelector('#mobileCartBar'),
  mobileCartCount: document.querySelector('#mobileCartCount'),
  mobileCartTotal: document.querySelector('#mobileCartTotal'),
  cartItems: document.querySelector('#cartItems'),
  emptyCart: document.querySelector('#emptyCart'),
  clearCartButton: document.querySelector('#clearCartButton'),
  tableNumber: document.querySelector('#tableNumber'),
  subtotalAmount: document.querySelector('#subtotalAmount'),
  taxAmount: document.querySelector('#taxAmount'),
  totalAmount: document.querySelector('#totalAmount'),
  showWaiterButton: document.querySelector('#showWaiterButton'),
  sheetOverlay: document.querySelector('#sheetOverlay'),
  itemSheet: document.querySelector('#itemSheet'),
  closeItemSheet: document.querySelector('#closeItemSheet'),
  sheetImage: document.querySelector('#sheetImage'),
  sheetPrepTime: document.querySelector('#sheetPrepTime'),
  itemSheetTitle: document.querySelector('#itemSheetTitle'),
  sheetDescription: document.querySelector('#sheetDescription'),
  sheetBadges: document.querySelector('#sheetBadges'),
  itemForm: document.querySelector('#itemForm'),
  orderSheet: document.querySelector('#orderSheet'),
  closeOrderSheet: document.querySelector('#closeOrderSheet'),
  waiterSummary: document.querySelector('#waiterSummary'),
  editOrderButton: document.querySelector('#editOrderButton'),
  submitOrderButton: document.querySelector('#submitOrderButton'),
  toast: document.querySelector('#toast')
};

function t(key) {
  return translations[state.language][key] || translations.en[key] || key;
}

function localized(value) {
  if (!value) return '';
  if (typeof value === 'string') return value;
  return value[state.language] || value.en || value.ar || '';
}

function money(value) {
  const currency = state.menu?.restaurant?.currency || 'USD';
  return new Intl.NumberFormat(state.language === 'ar' ? 'ar-LB' : 'en-US', {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(Number(value) || 0);
}

function loadCart() {
  try {
    return JSON.parse(localStorage.getItem('cart')) || [];
  } catch (error) {
    return [];
  }
}

function saveCart() {
  localStorage.setItem('cart', JSON.stringify(state.cart));
}

function getCartTotals() {
  const subtotal = state.cart.reduce((sum, item) => sum + item.itemTotal, 0);
  const taxRate = Number(state.menu?.restaurant?.taxRate || 0);
  const serviceFee = Number(state.menu?.restaurant?.serviceFee || 0);
  const tax = subtotal * taxRate;
  const total = subtotal + tax + serviceFee;
  return { subtotal, tax, serviceFee, total };
}

function applyLanguage() {
  document.documentElement.lang = state.language;
  document.documentElement.dir = state.language === 'ar' ? 'rtl' : 'ltr';
  document.querySelectorAll('[data-i18n]').forEach(node => {
    node.textContent = t(node.dataset.i18n);
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(node => {
    node.setAttribute('placeholder', t(node.dataset.i18nPlaceholder));
  });
  els.languageToggle.textContent = t('languageToggle');
  els.closeItemSheet.setAttribute('aria-label', t('close'));
  els.closeOrderSheet.setAttribute('aria-label', t('close'));

  if (state.menu) {
    els.restaurantName.textContent = localized(state.menu.restaurant.name);
    els.restaurantTagline.textContent = localized(state.menu.restaurant.tagline);
    const special = state.menu.items.find(item => item.featured) || state.menu.items[0];
    els.todaySpecial.textContent = localized(special.name);
  }
}

async function fetchMenu() {
  const endpoints = ['/api/menu', '/data/menu.json'];
  let lastError = null;

  for (const endpoint of endpoints) {
    try {
      const response = await fetch(endpoint, { cache: 'no-cache' });
      if (!response.ok) throw new Error(`Menu request failed at ${endpoint}`);
      state.menu = await response.json();
      return;
    } catch (error) {
      lastError = error;
    }
  }

  throw lastError || new Error('Menu could not be loaded.');
}

function renderCategories() {
  els.categoryTabs.innerHTML = '';
  state.menu.categories.forEach(category => {
    const button = document.createElement('button');
    button.className = 'category-tab';
    button.type = 'button';
    button.setAttribute('aria-selected', category.id === state.activeCategory ? 'true' : 'false');
    button.dataset.category = category.id;
    button.innerHTML = `<span aria-hidden="true">${category.icon}</span><span>${localized(category.name)}</span>`;
    button.addEventListener('click', () => {
      state.activeCategory = category.id;
      renderCategories();
      renderMenu();
      closeMobileCart();
    });
    els.categoryTabs.appendChild(button);
  });
}

function matchesSearch(item) {
  const query = state.search.trim().toLowerCase();
  if (!query) return true;
  const text = [
    localized(item.name),
    localized(item.description),
    ...(item.badges?.[state.language] || []),
    ...(item.badges?.en || []),
    ...(item.badges?.ar || [])
  ].join(' ').toLowerCase();
  return text.includes(query);
}

function getVisibleItems() {
  return state.menu.items.filter(item => {
    const categoryMatch = state.activeCategory === 'popular'
      ? item.featured || item.category === 'popular'
      : item.category === state.activeCategory;
    return categoryMatch && matchesSearch(item);
  });
}

function renderMenu() {
  const items = getVisibleItems();
  els.menuGrid.innerHTML = '';

  if (!items.length) {
    const empty = document.createElement('div');
    empty.className = 'empty-cart';
    empty.innerHTML = `<strong>${t('noResults')}</strong>`;
    els.menuGrid.appendChild(empty);
    return;
  }

  items.forEach(item => {
    const card = document.createElement('button');
    card.className = 'menu-card';
    card.type = 'button';
    card.setAttribute('aria-label', `${localized(item.name)} ${money(item.price)}`);
    card.innerHTML = `
      <div class="menu-card__image">
        <img src="${item.image}" loading="lazy" alt="${escapeHtml(localized(item.name))}">
      </div>
      <div class="menu-card__body">
        <div class="menu-card__top">
          <h3>${escapeHtml(localized(item.name))}</h3>
          <span class="price">${money(item.price)}</span>
        </div>
        <p>${escapeHtml(localized(item.description))}</p>
        <div class="badges">${renderBadges(item)}</div>
        <div class="menu-card__footer">
          <span>${t('prep')}: ${escapeHtml(item.prepTime)}</span>
          <span class="add-chip">＋ ${t('addToCart')}</span>
        </div>
      </div>
    `;
    card.addEventListener('click', () => openItemSheet(item));
    els.menuGrid.appendChild(card);
  });
}

function renderBadges(item) {
  const badges = item.badges?.[state.language] || [];
  return badges.map(badge => `<span class="badge">${escapeHtml(badge)}</span>`).join('');
}

function escapeHtml(value) {
  return String(value || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function openOverlay() {
  els.sheetOverlay.hidden = false;
  document.body.classList.add('sheet-open');
}

function closeOverlayIfNoSheets() {
  if (els.itemSheet.hidden && els.orderSheet.hidden && !els.cartPanel.classList.contains('mobile-open')) {
    els.sheetOverlay.hidden = true;
    document.body.classList.remove('sheet-open');
  }
}

function openItemSheet(item) {
  state.selectedItem = item;
  state.selectedQuantity = 1;
  state.selectedOptions = buildDefaultOptions(item);
  els.sheetImage.src = item.image;
  els.sheetImage.alt = localized(item.name);
  els.sheetPrepTime.textContent = `${t('prep')}: ${item.prepTime}`;
  els.itemSheetTitle.textContent = localized(item.name);
  els.sheetDescription.textContent = localized(item.description);
  els.sheetBadges.innerHTML = renderBadges(item);
  renderItemForm(item);
  els.itemSheet.hidden = false;
  openOverlay();
  setTimeout(() => els.closeItemSheet.focus(), 0);
}

function buildDefaultOptions(item) {
  const selected = {};
  (item.options || []).forEach(group => {
    if (group.type === 'single') {
      selected[group.id] = group.choices?.[0]?.id || '';
    } else {
      selected[group.id] = [];
    }
  });
  return selected;
}

function renderItemForm(item) {
  els.itemForm.innerHTML = '';

  (item.options || []).forEach(group => {
    const fieldset = document.createElement('fieldset');
    fieldset.className = 'option-group';
    fieldset.innerHTML = `<legend>${escapeHtml(localized(group.name))} · ${group.required ? t('required') : t('optional')}</legend>`;

    (group.choices || []).forEach(choice => {
      const choiceId = `${group.id}-${choice.id}`;
      const label = document.createElement('label');
      label.className = 'option-choice';
      const isChecked = group.type === 'single'
        ? state.selectedOptions[group.id] === choice.id
        : state.selectedOptions[group.id]?.includes(choice.id);
      label.innerHTML = `
        <span>
          <input
            type="${group.type === 'single' ? 'radio' : 'checkbox'}"
            name="${group.id}"
            id="${choiceId}"
            value="${choice.id}"
            ${isChecked ? 'checked' : ''}
            ${group.required ? 'required' : ''}
          >
          <span>${escapeHtml(localized(choice.name))}</span>
        </span>
        <span class="choice-price">${choice.price ? money(choice.price) : ''}</span>
      `;
      label.querySelector('input').addEventListener('change', event => {
        if (group.type === 'single') {
          state.selectedOptions[group.id] = event.target.value;
        } else {
          const current = new Set(state.selectedOptions[group.id] || []);
          if (event.target.checked) current.add(event.target.value);
          else current.delete(event.target.value);
          state.selectedOptions[group.id] = [...current];
        }
        updateAddButtonTotal();
      });
      fieldset.appendChild(label);
    });
    els.itemForm.appendChild(fieldset);
  });

  const note = document.createElement('label');
  note.className = 'item-note';
  note.innerHTML = `
    <span>${t('specialInstructions')}</span>
    <textarea id="itemNotes" maxlength="300" placeholder="${t('notesPlaceholder')}"></textarea>
  `;
  els.itemForm.appendChild(note);

  const footer = document.createElement('div');
  footer.className = 'item-footer';
  footer.innerHTML = `
    <div class="qty-stepper" aria-label="${t('updateQuantity')}">
      <button type="button" id="decreaseQty" aria-label="Decrease quantity">−</button>
      <strong id="modalQty">1</strong>
      <button type="button" id="increaseQty" aria-label="Increase quantity">＋</button>
    </div>
    <button class="primary-button" id="addItemButton" type="submit"></button>
  `;
  els.itemForm.appendChild(footer);

  footer.querySelector('#decreaseQty').addEventListener('click', () => {
    state.selectedQuantity = Math.max(1, state.selectedQuantity - 1);
    updateAddButtonTotal();
  });
  footer.querySelector('#increaseQty').addEventListener('click', () => {
    state.selectedQuantity = Math.min(99, state.selectedQuantity + 1);
    updateAddButtonTotal();
  });

  els.itemForm.onsubmit = event => {
    event.preventDefault();
    addSelectedItemToCart();
  };

  updateAddButtonTotal();
}

function getSelectedOptions(item) {
  const selected = [];
  (item.options || []).forEach(group => {
    const value = state.selectedOptions[group.id];
    const values = group.type === 'single' ? [value] : value || [];
    values.forEach(choiceId => {
      const choice = group.choices.find(entry => entry.id === choiceId);
      if (!choice) return;
      selected.push({
        groupId: group.id,
        choiceId: choice.id,
        group: localized(group.name),
        name: localized(choice.name),
        price: Number(choice.price) || 0
      });
    });
  });
  return selected;
}

function getSelectedItemTotal() {
  const item = state.selectedItem;
  const optionTotal = getSelectedOptions(item).reduce((sum, choice) => sum + choice.price, 0);
  return (Number(item.price) + optionTotal) * state.selectedQuantity;
}

function updateAddButtonTotal() {
  const qty = els.itemForm.querySelector('#modalQty');
  const addButton = els.itemForm.querySelector('#addItemButton');
  if (qty) qty.textContent = state.selectedQuantity;
  if (addButton) addButton.textContent = `${t('addToCart')} · ${money(getSelectedItemTotal())}`;
}

function addSelectedItemToCart() {
  const item = state.selectedItem;
  const options = getSelectedOptions(item);
  const notes = document.querySelector('#itemNotes')?.value.trim() || '';
  const unitPrice = Number(item.price) + options.reduce((sum, choice) => sum + choice.price, 0);
  const cartItem = {
    cartId: cryptoRandomId(),
    id: item.id,
    name: localized(item.name),
    basePrice: Number(item.price),
    quantity: state.selectedQuantity,
    selectedOptions: options,
    notes,
    itemTotal: Number((unitPrice * state.selectedQuantity).toFixed(2))
  };

  state.cart.push(cartItem);
  saveCart();
  renderCart();
  closeItemSheet();
  toast(t('itemAdded'));
}

function cryptoRandomId() {
  if (window.crypto?.randomUUID) return window.crypto.randomUUID();
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function closeItemSheet() {
  els.itemSheet.hidden = true;
  state.selectedItem = null;
  closeOverlayIfNoSheets();
}

function renderCart() {
  const count = state.cart.reduce((sum, item) => sum + item.quantity, 0);
  const totals = getCartTotals();

  els.desktopCartCount.textContent = count;
  els.mobileCartCount.textContent = `${count} ${count === 1 ? t('item') : t('items')}`;
  els.mobileCartTotal.textContent = money(totals.total);
  els.subtotalAmount.textContent = money(totals.subtotal);
  els.taxAmount.textContent = money(totals.tax);
  els.totalAmount.textContent = money(totals.total);
  els.showWaiterButton.disabled = !state.cart.length;

  els.cartItems.innerHTML = '';
  els.emptyCart.hidden = state.cart.length > 0;

  state.cart.forEach(item => {
    const line = document.createElement('article');
    line.className = 'cart-line';
    const optionText = item.selectedOptions.length
      ? item.selectedOptions.map(opt => `${opt.group}: ${opt.name}${opt.price ? ` (${money(opt.price)})` : ''}`).join(' · ')
      : '';
    line.innerHTML = `
      <div>
        <h3>${escapeHtml(item.name)}</h3>
        <p>${t('qty')}: ${item.quantity}${optionText ? ` · ${escapeHtml(optionText)}` : ''}</p>
        ${item.notes ? `<p>${t('notes')}: ${escapeHtml(item.notes)}</p>` : ''}
        <div class="cart-line__actions">
          <button class="qty-button" type="button" data-action="decrease" data-cart-id="${item.cartId}" aria-label="Decrease">−</button>
          <button class="qty-button" type="button" data-action="increase" data-cart-id="${item.cartId}" aria-label="Increase">＋</button>
          <button class="remove-button" type="button" data-action="remove" data-cart-id="${item.cartId}" aria-label="${t('remove')}">×</button>
        </div>
      </div>
      <strong class="cart-line__price">${money(item.itemTotal)}</strong>
    `;
    els.cartItems.appendChild(line);
  });
}

function updateCartQuantity(cartId, delta) {
  const item = state.cart.find(entry => entry.cartId === cartId);
  if (!item) return;
  const unit = item.itemTotal / item.quantity;
  item.quantity = Math.max(1, Math.min(99, item.quantity + delta));
  item.itemTotal = Number((unit * item.quantity).toFixed(2));
  saveCart();
  renderCart();
}

function removeCartItem(cartId) {
  state.cart = state.cart.filter(item => item.cartId !== cartId);
  saveCart();
  renderCart();
}

function clearCart() {
  if (!state.cart.length) return;
  state.cart = [];
  saveCart();
  renderCart();
  toast(t('cartCleared'));
}

function openMobileCart() {
  els.cartPanel.classList.add('mobile-open');
  openOverlay();
}

function closeMobileCart() {
  els.cartPanel.classList.remove('mobile-open');
  closeOverlayIfNoSheets();
}

function buildOrderPayload() {
  const totals = getCartTotals();
  return {
    tableNumber: els.tableNumber.value.trim(),
    language: state.language,
    items: state.cart.map(item => ({
      id: item.id,
      name: item.name,
      basePrice: item.basePrice,
      quantity: item.quantity,
      selectedOptions: item.selectedOptions,
      notes: item.notes
    })),
    totals
  };
}

function openOrderSheet() {
  state.currentOrder = null;
  renderWaiterSummary({ id: t('pending'), ...buildOrderPayload(), totals: getCartTotals() });
  closeMobileCart();
  els.orderSheet.hidden = false;
  openOverlay();
  setTimeout(() => els.closeOrderSheet.focus(), 0);
}

function renderWaiterSummary(order) {
  const table = order.tableNumber || '—';
  const totals = order.totals || getCartTotals();
  const itemsHtml = state.cart.map(item => `
    <section class="waiter-item">
      <div class="waiter-item__main">
        <h3>${item.quantity} × ${escapeHtml(item.name)}</h3>
        <strong>${money(item.itemTotal)}</strong>
      </div>
      ${item.selectedOptions?.length ? `
        <ul>
          ${item.selectedOptions.map(opt => `<li>${escapeHtml(opt.group)}: <strong>${escapeHtml(opt.name)}</strong>${opt.price ? ` · ${money(opt.price)}` : ''}</li>`).join('')}
        </ul>
      ` : ''}
      <div class="waiter-note"><span>${t('notes')}:</span> ${escapeHtml(item.notes || t('noNotes'))}</div>
    </section>
  `).join('');

  els.waiterSummary.innerHTML = `
    <div class="order-meta">
      <div><span>${t('table')}</span><strong>${escapeHtml(table)}</strong></div>
      <div><span>${t('orderId')}</span><strong>${escapeHtml(order.id || t('pending'))}</strong></div>
    </div>
    ${itemsHtml}
    <div class="totals">
      <div><span>${t('subtotal')}</span><strong>${money(totals.subtotal)}</strong></div>
      <div><span>${t('taxLabel')}</span><strong>${money(totals.tax)}</strong></div>
      <div class="totals__grand"><span>${t('grandTotal')}</span><strong>${money(totals.total)}</strong></div>
    </div>
  `;
}

function closeOrderSheet() {
  els.orderSheet.hidden = true;
  closeOverlayIfNoSheets();
}

async function submitOrder() {
  if (!state.cart.length) return;
  els.submitOrderButton.disabled = true;
  els.submitOrderButton.textContent = state.language === 'ar' ? 'جارٍ الإرسال...' : 'Sending...';

  try {
    const response = await fetch('/api/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(buildOrderPayload())
    });
    if (!response.ok) throw new Error('Order failed');
    const order = await response.json();
    state.currentOrder = order;
    renderWaiterSummary(order);
    state.cart = [];
    saveCart();
    renderCart();
    toast(t('orderSent'));
  } catch (error) {
    toast(t('orderFailed'));
  } finally {
    els.submitOrderButton.disabled = false;
    els.submitOrderButton.textContent = t('sendOrder');
  }
}

function toast(message) {
  els.toast.textContent = message;
  els.toast.classList.add('show');
  window.clearTimeout(toast.timer);
  toast.timer = window.setTimeout(() => els.toast.classList.remove('show'), 2300);
}

function bindEvents() {
  els.languageToggle.addEventListener('click', () => {
    state.language = state.language === 'en' ? 'ar' : 'en';
    localStorage.setItem('language', state.language);
    applyLanguage();
    renderCategories();
    renderMenu();
    renderCart();
    if (!els.orderSheet.hidden) renderWaiterSummary(state.currentOrder || { id: t('pending'), ...buildOrderPayload(), totals: getCartTotals() });
  });

  els.searchInput.addEventListener('input', event => {
    state.search = event.target.value;
    renderMenu();
  });

  els.cartItems.addEventListener('click', event => {
    const button = event.target.closest('button[data-action]');
    if (!button) return;
    const cartId = button.dataset.cartId;
    if (button.dataset.action === 'increase') updateCartQuantity(cartId, 1);
    if (button.dataset.action === 'decrease') updateCartQuantity(cartId, -1);
    if (button.dataset.action === 'remove') removeCartItem(cartId);
  });

  els.clearCartButton.addEventListener('click', clearCart);
  els.closeItemSheet.addEventListener('click', closeItemSheet);
  els.closeOrderSheet.addEventListener('click', closeOrderSheet);
  els.showWaiterButton.addEventListener('click', openOrderSheet);
  els.desktopCartButton.addEventListener('click', () => els.cartPanel.scrollIntoView({ behavior: 'smooth', block: 'start' }));
  els.mobileCartBar.addEventListener('click', openMobileCart);
  els.mobileCartBar.addEventListener('keydown', event => {
    if (event.key === 'Enter' || event.key === ' ') openMobileCart();
  });
  document.querySelector('#menuToggle').addEventListener('click', () => {
    document.querySelector('.category-nav').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  els.sheetOverlay.addEventListener('click', () => {
    closeItemSheet();
    closeOrderSheet();
    closeMobileCart();
  });

  els.editOrderButton.addEventListener('click', closeOrderSheet);
  els.submitOrderButton.addEventListener('click', submitOrder);

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      closeItemSheet();
      closeOrderSheet();
      closeMobileCart();
    }
  });
}

async function init() {
  try {
    applyLanguage();
    bindEvents();
    await fetchMenu();
    applyLanguage();
    renderCategories();
    renderMenu();
    renderCart();
  } catch (error) {
    els.menuGrid.innerHTML = `<div class="empty-cart"><strong>Menu could not be loaded.</strong><span>${escapeHtml(error.message)}</span></div>`;
  }
}

init();
