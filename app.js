
const PRODUCTS = [
  { id:'b1', title:'Хлеб ремесленный', price:180, cat:'bread', img:'hleb.jpg', kcal:220, p:7, f:2, c:44, ing:'мука, вода, соль, закваска' },
  { id:'b2', title:'Чиабатта', price:160, cat:'bread', img:'ciabatta.jpg', kcal:210, p:6, f:2, c:42, ing:'мука, вода, дрожжи, соль, оливковое масло' },
  { id:'c1', title:'Круассан классический', price:140, cat:'croissants', img:'croissant_classic.jpg', kcal:310, p:6, f:17, c:32, ing:'пшеничная мука, масло сливочное, молоко, дрожжи, сахар, соль' },
  { id:'c2', title:'Круассан миндальный', price:190, cat:'croissants', img:'croissant_almond.jpg', kcal:360, p:7, f:22, c:33, ing:'круассан, миндальный крем, миндальные лепестки, сахарная пудра' },
  { id:'k1', title:'Торт «Шоколадный» (кусок)', price:450, cat:'cakes', img:'tort_shokolad.jpg', kcal:420, p:6, f:24, c:45, ing:'шоколад, масло сливочное, яйца, сахар, мука, какао' },
  { id:'k2', title:'Торт «Наполеон» (кусок)', price:480, cat:'cakes', img:'napoleon.jpg', kcal:460, p:7, f:28, c:44, ing:'слоёные коржи, заварной крем, сахар, молоко, ваниль' },
  { id:'p1', title:'Пирог яблочный (кусок)', price:230, cat:'pies', img:'pirog_yablochny.jpg', kcal:280, p:3, f:9, c:45, ing:'яблоки, корица, сахар, тесто песочное' },
  { id:'p2', title:'Пирог ягодный (кусок)', price:260, cat:'pies', img:'pirog_yagodny.jpg', kcal:265, p:3, f:8, c:44, ing:'ягоды сезонные, сахар, крахмал, тесто песочное' },
  { id:'u1', title:'Кекс лимонный', price:180, cat:'cupcakes', img:'keks_limonny.jpg', kcal:330, p:5, f:12, c:49, ing:'мука, масло, сахар, яйца, лимонная цедра' },
  { id:'u2', title:'Кекс ванильный', price:170, cat:'cupcakes', img:'keks_vanilny.jpg', kcal:320, p:5, f:11, c:49, ing:'мука, масло, сахар, яйца, ваниль' },
  { id:'t1', title:'Корзинка с кремом', price:160, cat:'tarts', img:'korsinka_krem.jpg', kcal:300, p:5, f:14, c:38, ing:'песочное тесто, заварной крем' },
  { id:'t2', title:'Корзинка с ягодами', price:190, cat:'tarts', img:'korsinka_yagody.jpg', kcal:290, p:4, f:12, c:40, ing:'песочное тесто, крем, ягоды' }
];

const state = { cat:'all', cart: JSON.parse(localStorage.getItem('cart')||'{}') };
const fmt = n => `${n.toLocaleString('ru-RU')}₽`;

document.addEventListener('DOMContentLoaded', () => {
  const grid = document.getElementById('productGrid');
  const cartDrawer = document.getElementById('cartDrawer');
  const cartCount = document.getElementById('cartCount');
  const cartItems = document.getElementById('cartItems');
  const cartTotal = document.getElementById('cartTotal');
  const checkoutBtn = document.getElementById('checkoutBtn');
  const checkoutModal = document.getElementById('checkoutModal');
  const closeModal = document.getElementById('closeModal');
  const checkoutForm = document.getElementById('checkoutForm');

  function renderGrid(){
    grid.innerHTML = '';
    const list = PRODUCTS.filter(p => state.cat==='all' ? true : p.cat === state.cat);
    list.forEach(p => {
      const card = document.createElement('article');
      card.className = 'card';
      card.innerHTML = `
        <div class="card-img" style="background-image:url('./images/${p.img}')"></div>
        <div class="card-body">
          <h3>${p.title}</h3>
          <button class="btn" data-more="${p.id}">Подробнее</button>
          <div class="details" id="details-${p.id}" style="display:none">
            <div class="nutri">${p.kcal} ккал · Б${p.p} Ж${p.f} У${p.c}</div>
            <div class="nutri"><strong>Состав:</strong> ${p.ing}</div>
          </div>
          <div class="price-row">
            <strong>${fmt(p.price)}</strong>
            <button class="btn" data-add="${p.id}">В корзину</button>
          </div>
        </div>
      `;
      grid.appendChild(card);
    });
  }

  function toggleDetails(id){
    const el = document.getElementById('details-'+id);
    const btn = document.querySelector(`[data-more="${id}"]`);
    if(!el || !btn) return;
    const open = el.style.display !== 'none';
    el.style.display = open ? 'none' : 'block';
    btn.textContent = open ? 'Подробнее' : 'Свернуть';
  }

  function saveCart(){ localStorage.setItem('cart', JSON.stringify(state.cart)); }
  const getCartCount = () => Object.values(state.cart).reduce((a,b)=>a+b.qty,0);
  const getCartTotal = () => Object.values(state.cart).reduce((a,b)=>a + b.qty*b.price,0);
  function updateCartBadge(){ cartCount.textContent = getCartCount(); }

  function renderCart(){
    cartItems.innerHTML = '';
    const entries = Object.values(state.cart);
    if(entries.length === 0){
      cartItems.innerHTML = '<p>Корзина пуста. Добавьте что-нибудь вкусное 😊</p>';
    } else {
      entries.forEach(item => {
        const row = document.createElement('div');
        row.className = 'cart-item';
        row.innerHTML = `
          <img src="./images/${item.img}" alt="${item.title}" style="width:56px;height:56px;object-fit:cover;border-radius:8px"/>
          <div>
            <div style="font-weight:600">${item.title}</div>
            <div class="qty">
              <button data-dec="${item.id}" aria-label="Убавить">-</button>
              <span>${item.qty}</span>
              <button data-inc="${item.id}" aria-label="Добавить">+</button>
            </div>
          </div>
          <div style="text-align:right">
            <div>${fmt(item.price)}</div>
            <div style="color:#7a6a57">${fmt(item.price*item.qty)}</div>
          </div>
        `;
        cartItems.appendChild(row);
      });
    }
    cartTotal.textContent = fmt(getCartTotal());
    const kcal = Object.values(state.cart).reduce((a,b)=>a + (b.kcal||0)*b.qty,0);
    let kcalEl = document.getElementById('cartKcal');
    if(!kcalEl){
      kcalEl = document.createElement('div');
      kcalEl.id = 'cartKcal';
      kcalEl.className = 'hint';
      cartTotal.parentElement.appendChild(kcalEl);
    }
    kcalEl.textContent = `~ ${kcal.toLocaleString('ru-RU')} ккал всего`;
    updateCartBadge();
  }

  function addToCart(id){
    const p = PRODUCTS.find(x=>x.id===id);
    if(!p) return;
    if(!state.cart[id]) state.cart[id] = { id, title:p.title, price:p.price, qty:0, img:p.img, kcal:p.kcal };
    state.cart[id].qty += 1;
    saveCart(); renderCart();
  }

  function changeQty(id, delta){
    if(!state.cart[id]) return;
    state.cart[id].qty += delta;
    if(state.cart[id].qty <= 0) delete state.cart[id];
    saveCart(); renderCart();
  }

  function openDrawer(){ cartDrawer.setAttribute('aria-hidden','false'); document.body.classList.add('no-scroll'); }
  function closeDrawerFn(){ cartDrawer.setAttribute('aria-hidden','true'); document.body.classList.remove('no-scroll'); }

  document.addEventListener('click', (e)=>{
    const t = e.target;
    if(t.closest('.tab')){
      const btn = t.closest('.tab');
      document.querySelectorAll('.tab').forEach(tb => tb.classList.remove('active'));
      btn.classList.add('active');
      state.cat = btn.getAttribute('data-cat') || 'all';
      renderGrid(); return;
    }
    if(t.closest('[data-more]')){ toggleDetails(t.closest('[data-more]').getAttribute('data-more')); return; }
    if(t.closest('[data-add]')){ addToCart(t.closest('[data-add]').getAttribute('data-add')); return; }
    if(t.closest('[data-inc]')){ changeQty(t.closest('[data-inc]').getAttribute('data-inc'), +1); return; }
    if(t.closest('[data-dec]')){ changeQty(t.closest('[data-dec]').getAttribute('data-dec'), -1); return; }
    if(t.closest('#cartButton')){ openDrawer(); return; }
    if(t.closest('#closeDrawer')){ closeDrawerFn(); return; }
  });

  cartDrawer.addEventListener('click', (e)=>{ if(e.target === cartDrawer){ closeDrawerFn(); } });
  document.addEventListener('keydown', (e)=>{
    if(e.key === 'Escape'){
      if(cartDrawer.getAttribute('aria-hidden') === 'false') closeDrawerFn();
      if(checkoutModal.getAttribute('aria-hidden') === 'false') checkoutModal.setAttribute('aria-hidden','true');
    }
  });

  checkoutBtn.addEventListener('click', ()=>{
    if(getCartCount() === 0){ alert('Корзина пуста'); return; }
    checkoutModal.setAttribute('aria-hidden', 'false');
  });
  closeModal.addEventListener('click', ()=>{ checkoutModal.setAttribute('aria-hidden', 'true'); });
  checkoutForm.addEventListener('submit', (e)=>{
    e.preventDefault();
    if(getCartCount() === 0){ alert('Корзина пуста'); return; }
    const form = new FormData(checkoutForm);
    const order = {
      name: form.get('name'),
      phone: form.get('phone'),
      pickup: form.get('pickup'),
      comment: form.get('comment') || '',
      items: Object.values(state.cart),
      total: Object.values(state.cart).reduce((a,b)=>a + b.qty*b.price,0)
    };
    const summary = [
      `Новый предзаказ`,
      `Имя: ${order.name}`,
      `Тел: ${order.phone}`,
      `Самовывоз: ${order.pickup}`,
      `Комментарий: ${order.comment}`,
      `Состав:`,
      ...order.items.map(i=>` - ${i.title} ×${i.qty} = ${fmt(i.price*i.qty)}`),
      `Итого: ${fmt(order.total)}`
    ].join('\\n');
    alert(summary);
    state.cart = {}; localStorage.setItem('cart', JSON.stringify(state.cart));
    renderCart(); checkoutModal.setAttribute('aria-hidden','true');
  });

  renderGrid(); renderCart(); updateCartBadge();
});
