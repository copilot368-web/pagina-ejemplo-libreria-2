const products = [
  { id:1, title:'Don Quijote de la Mancha', author:'Miguel de Cervantes Saavedra', price:25000, genres:['Clásicos'], formats:['Tapa blanda'], genre:'Clásicos', format:'Tapa blanda', img:'visuales/quijote.jpg', synopsis:'Una obra maestra de la literatura española que sigue las aventuras del ingenioso hidalgo Don Quijote y su escudero Sancho Panza.', year:1605 },
  { id:2, title:'La metamorfosis', author:'Franz Kafka', price:25000, genres:['Clásicos'], formats:['Tapa blanda'], genre:'Clásicos', format:'Tapa blanda', img:'visuales/metamorfosis.jpg', synopsis:'La transformación de Gregor Samsa y las consecuencias psicológicas y sociales para su familia.', year:1915 },
  { id:3, title:'1984', author:'George Orwell', price:25000, genres:['Clásicos','Ciencia ficción'], formats:['Tapa dura'], genre:'Clásicos', format:'Tapa dura', img:'visuales/1984.jpg', synopsis:'Distopía que explora la vigilancia totalitaria, la manipulación de la verdad y la represión estatal.', year:1949 },
  { id:4, title:'Cien años de soledad', author:'Gabriel García Márquez', price:25000, genres:['Clásicos','Realismo mágico'], formats:['Tapa blanda'], genre:'Clásicos', format:'Tapa blanda', img:'visuales/cien años de soledad.jpg', synopsis:'La emblemática novela que narra la historia multigeneracional de la familia Buendía en el mítico pueblo de Macondo, mezcla de realismo mágico y memoria histórica.', year:1967 },
  { id:5, title:'El Principito', author:'Antoine de Saint-Exupéry', price:15000, genres:['Infantil','Filosófico'], formats:['Tapa blanda'], genre:'Infantil', format:'Tapa blanda', img:'visuales/el principito.jpg', synopsis:'Historia poética y filosófica sobre la amistad, la soledad y la mirada de un niño que viaja por planetas y encuentra verdades universales.', year:1943 },
  { id:6, title:'Crimen y castigo', author:'Fiódor Dostoievski', price:27000, genres:['Clásicos','Psicológico'], formats:['Tapa blanda'], genre:'Clásicos', format:'Tapa blanda', img:'visuales/crimen y castigo.jpg', synopsis:'La novela sigue a Rodion Raskólnikov tras cometer un asesinato y explora la culpa, la redención y la psicología del crimen.', year:1866 },
  { id:7, title:'Un mundo feliz', author:'Aldous Huxley', price:20000, genres:['Clásicos','Ciencia ficción'], formats:['Tapa blanda'], genre:'Clásicos', format:'Tapa blanda', img:'visuales/un mundo feliz.jpg', synopsis:'Distopía que presenta una sociedad tecnocrática donde condicionamiento y control suplen a la libertad individual, explorando las consecuencias éticas y humanas.', year:1932 },
  { id:8, title:'El señor de los anillos', author:'J. R. R. Tolkien', price:35000, genres:['Fantasía','Aventura'], formats:['Tapa dura'], genre:'Fantasía', format:'Tapa dura', img:'visuales/el señor de los anillos.jpg', synopsis:'Trilogía épica que sigue la aventura de Frodo Bolsón para destruir el Anillo Único y derrotar a Sauron, explorando la amistad, el coraje y la lucha contra el mal.', year:1954 },
  { id:9, title:'Matar a un ruiseñor', author:'Harper Lee', price:23000, genres:['Clásicos','Realismo social'], formats:['Tapa blanda'], genre:'Clásicos', format:'Tapa blanda', img:'visuales/matar a un ruiseñor.jpg', synopsis:'Una joven crece en Alabama mientras su padre, un abogado íntegro, defiende a un hombre negro acusado injustamente, cuestionando prejuicios y justicia.', year:1960 },
  { id:10, title:'Harry Potter y la piedra filosofal', author:'J.K. Rowling', price:28000, genres:['Fantasía','Aventura'], formats:['Tapa blanda'], genre:'Fantasía', format:'Tapa blanda', img:'visuales/harry potter y la piedra filosofal.jpg', synopsis:'El joven Harry descubre que es mago y comienza su primera aventura en Hogwarts, donde encuentra amigos leales y oscurece un misterio antiguo.', year:1997 },
  { id:11, title:'El código Da Vinci', author:'Dan Brown', price:24000, genres:['Thriller','Misterio'], formats:['Tapa blanda'], genre:'Thriller', format:'Tapa blanda', img:'visuales/codigo da vinci.jpg', synopsis:'Un profesor de simbología y una criptóloga descifran pistas secretas tras el asesinato de un conservador en el Louvre, revelando un misterio religioso global.', year:2003 },
  { id:12, title:'El alquimista', author:'Paulo Coelho', price:22000, genres:['Filosófico','Aventura'], formats:['Tapa blanda'], genre:'Filosófico', format:'Tapa blanda', img:'visuales/el alquimista.jpg', synopsis:'Santiago, un pastor andaluz, inicia un viaje en busca de un tesoro personal, aprendiendo lecciones sobre el destino, el amor y la sabiduría del alma.', year:1988 },
  { id:13, title:'Orgullo y prejuicio', author:'Jane Austen', price:21000, genres:['Romance','Clásicos'], formats:['Tapa blanda'], genre:'Romance', format:'Tapa blanda', img:'visuales/orgullo y prejuicio.jpg', synopsis:'La inteligente Elizabeth Bennet navega la sociedad inglesa del siglo XIX y enfrenta orgullo, prejuicio y tensión romántica con el señor Darcy.', year:1813 },
  { id:14, title:'Los juegos del hambre', author:'Suzanne Collins', price:26000, genres:['Ciencia ficción','Aventura'], formats:['Tapa blanda'], genre:'Ciencia ficción', format:'Tapa blanda', img:'visuales/los juegos del hambre.jpg', synopsis:'En una distopía opresiva, Katniss Everdeen se ofrece voluntaria para participar en los mortales Juegos del Hambre y desafía la crueldad del Capitolio.', year:2008 },
  { id:15, title:'La sombra del viento', author:'Carlos Ruiz Zafón', price:24000, genres:['Misterio','Clásicos'], formats:['Tapa blanda'], genre:'Misterio', format:'Tapa blanda', img:'visuales/la sombra del viento.jpg', synopsis:'En la Barcelona de posguerra, un joven descubre un autor olvidado y desentraña un misterio literario que cambia su vida para siempre.', year:2001 }
];

const formatter = new Intl.NumberFormat('es-CL', { style: 'currency', currency: 'CLP', maximumFractionDigits: 0 });

let cart = JSON.parse(localStorage.getItem('cart')) || {};

function saveCart(){ localStorage.setItem('cart', JSON.stringify(cart)); updateCartUI(); }

function updateCartUI(){
  const count = Object.values(cart).reduce((s,i)=>s+i.qty,0);
  document.getElementById('cartCount').textContent = count;
}

function renderProducts(list){
  const container = document.getElementById('products');
  container.innerHTML = '';
  list.forEach(p=>{
    const div = document.createElement('div'); div.className='card';
    div.innerHTML = `
      <img src="${p.img}" alt="${p.title}" />
      <h4>${p.title}</h4>
      <p class="author">${p.author}</p>
      <div class="price">${formatter.format(p.price)}</div>
      <button class="add-btn" data-id="${p.id}">Añadir al carrito</button>
    `;
    container.appendChild(div);
  });
}

function addToCart(id, overridePrice, discount){
  const p = products.find(x=>x.id===id); if(!p) return;
  const price = overridePrice !== undefined ? overridePrice : p.price;
  const key = discount ? `${id}-d${discount}` : `${id}`;
  if(cart[key]) cart[key].qty += 1;
  else cart[key] = {...p, price: price, discount: discount, id: id, qty:1};
  saveCart();
}

function openCart(){
  document.getElementById('cartModal').classList.remove('hidden');
  renderCartItems();
}

function closeCart(){ document.getElementById('cartModal').classList.add('hidden'); }

function renderCartItems(){
  const container = document.getElementById('cartItems'); container.innerHTML='';
  const keys = Object.keys(cart);
  let total = 0;
  if(keys.length===0){ container.innerHTML='<p>Tu carrito está vacío.</p>'; }
  keys.forEach(k=>{
    const it = cart[k]; total += it.price * it.qty;
    const row = document.createElement('div'); row.className='cart-item';
    row.innerHTML = `
      <img src="${it.img}"/>
      <div style="flex:1">
        <div>${it.title}</div>
        <div class="author">${it.author}</div>
        <div class="price-small">${formatter.format(it.price)} ${it.discount?`<span class="old-price">${formatter.format(Math.round(it.price/(1 - it.discount/100)))}</span>`:''}</div>
      </div>
      <div class="qty">
        <input type="number" min="1" value="${it.qty}" data-id="${k}" />
        <button data-remove="${k}">Eliminar</button>
      </div>
    `;
    container.appendChild(row);
  });
  document.getElementById('cartTotal').textContent = formatter.format(total);
  attachCartEvents();
}

function attachCartEvents(){
  document.querySelectorAll('.cart-item input[type=number]').forEach(inp=>{
    inp.addEventListener('change',e=>{
      const key = e.target.dataset.id; const v = Math.max(1, +e.target.value);
      cart[key].qty = v; saveCart(); renderCartItems();
    });
  });
  document.querySelectorAll('[data-remove]').forEach(btn=>btn.addEventListener('click',e=>{
    const key = e.target.dataset.remove; delete cart[key]; saveCart(); renderCartItems();
  }));
}

document.addEventListener('click',e=>{
  if(e.target.matches('.add-btn')){
    const id = +e.target.dataset.id;
    const overridePrice = e.target.dataset.price ? +e.target.dataset.price : undefined;
    const discount = e.target.dataset.discount ? +e.target.dataset.discount : undefined;
    addToCart(id, overridePrice, discount);
  }
});

document.getElementById('cartBtn').addEventListener('click',openCart);
document.getElementById('closeCart').addEventListener('click',closeCart);
document.getElementById('checkoutBtn').addEventListener('click',()=>{
  alert('Proceso de pago simulado. Total: ' + document.getElementById('cartTotal').textContent);
  cart = {}; saveCart(); closeCart();
});

document.getElementById('searchInput').addEventListener('input',e=>{
  const q = e.target.value.toLowerCase(); renderProducts(products.filter(p=>p.title.toLowerCase().includes(q)||p.author.toLowerCase().includes(q)));
});

// Inicializar
renderProducts(products);
updateCartUI();

// Hero rotation (muestra cada libro guardado con sinopsis y año)
let heroIndex = 0;
const HERO_INTERVAL = 5000;
let heroTimer = null;
let heroFadeTimer = null;

function buildHeroDots(){
  const dots = document.getElementById('heroDots'); dots.innerHTML='';
  products.forEach((p,i)=>{
    const b = document.createElement('button'); b.className='hero-dot'; b.dataset.index = i; b.title = p.title;
    b.innerText = '○';
    b.addEventListener('click',()=>{ setHero(i); resetHeroTimer(); });
    dots.appendChild(b);
  });
}

function setHero(i){
  heroIndex = i % products.length;
  const p = products[heroIndex];
  const heroEl = document.querySelector('.hero');
  const title = document.getElementById('heroTitle');
  const author = document.getElementById('heroAuthor');
  const img = document.getElementById('heroImg');
  const synopsis = document.getElementById('heroSynopsis');
  const year = document.getElementById('heroYear');
  // fade out, update content, fade in
  if(heroEl) heroEl.classList.add('is-fading');
  if(heroFadeTimer) clearTimeout(heroFadeTimer);
  heroFadeTimer = setTimeout(()=>{
    if(title) title.textContent = p.title;
    if(author) author.textContent = p.author;
    if(img) img.src = p.img;
    if(synopsis) synopsis.textContent = p.synopsis;
    if(year) year.textContent = p.year;
    // update dots (visual)
    document.querySelectorAll('#heroDots .hero-dot').forEach((d,idx)=>{
      d.classList.toggle('active', idx===heroIndex);
      d.innerText = idx===heroIndex? '●':'○';
    });
    if(heroEl) heroEl.classList.remove('is-fading');
  }, 240);
}

function nextHero(){ setHero((heroIndex+1)%products.length); }

function resetHeroTimer(){ if(heroTimer) clearInterval(heroTimer); heroTimer = setInterval(nextHero, HERO_INTERVAL); }

buildHeroDots(); setHero(0); resetHeroTimer();

// --- Ofertas: seleccionar 4 libros al azar y aplicar descuento aleatorio ---
function getRandomSample(arr, n){
  const copy = arr.slice();
  for(let i = copy.length -1; i>0; i--){
    const j = Math.floor(Math.random()*(i+1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0,n);
}

function renderOffers(list){
  const container = document.getElementById('products'); container.innerHTML='';
  const src = list && Array.isArray(list) ? list : products;
  const sample = getRandomSample(src, Math.min(4, src.length));
  sample.forEach(p=>{
    const discount = Math.floor(30 + Math.random() * (65-30+1));
    const discounted = Math.round(p.price * (1 - discount/100));
    const div = document.createElement('div'); div.className='card offer-card';
    div.innerHTML = `
      <div class="offer-badge">-${discount}%</div>
      <img src="${p.img}" alt="${p.title}" />
      <h4>${p.title}</h4>
      <p class="author">${p.author}</p>
      <div class="price-row">
        <div class="old-price">${formatter.format(p.price)}</div>
        <div class="new-price">${formatter.format(discounted)}</div>
      </div>
      <button class="add-btn" data-id="${p.id}" data-price="${discounted}" data-discount="${discount}">Añadir al carrito</button>
    `;
    container.appendChild(div);
  });
}

function setupTabs(){
  const tabs = document.querySelectorAll('.tabs .tab');
  tabs.forEach(t=> t.addEventListener('click', ()=>{
    tabs.forEach(x=>x.classList.remove('active'));
    t.classList.add('active');
    const name = t.textContent.trim();
    if(name === 'Ofertas') renderOffers();
    else if(name === 'Infantiles') renderProducts(products.filter(p=>p.genre && p.genre.toLowerCase().includes('infantil')));
    else renderProducts(products);
  }));
}

setupTabs();

// --- Filtrado por géneros y formato ---
function applyFilters(baseList){
  const list = baseList || products;
  const q = document.getElementById('searchInput').value.trim().toLowerCase();
  const selectedGenres = Array.from(document.querySelectorAll('.genre-filters input[type=checkbox]:checked')).map(ch => ch.value.toLowerCase());
  // formats
  const formats = [];
  if(document.getElementById('formatTapaDura').checked) formats.push('tapa dura');
  if(document.getElementById('formatTapaBlanda').checked) formats.push('tapa blanda');
  if(document.getElementById('formatEbook').checked) formats.push('e-book');

  return list.filter(p=>{
    // search
    if(q){ const inText = (p.title + ' ' + p.author).toLowerCase(); if(!inText.includes(q)) return false; }
    // genre filter (checkboxes multi-selection)
    if(selectedGenres.length>0){
      const productGenres = (p.genres && p.genres.length)? p.genres : (p.genre? [p.genre] : []);
      const productGenresLow = productGenres.map(x=>x.toLowerCase());
      if(!selectedGenres.some(sel => productGenresLow.some(pg => pg.includes(sel)))) return false;
    }
    // format filter (support arrays 'formats' or single 'format')
    if(formats.length>0){
      const productFormats = (p.formats && p.formats.length)? p.formats : (p.format? [p.format] : []);
      const productFormatsLow = productFormats.map(x=>x.toLowerCase());
      if(!formats.some(sel => productFormatsLow.some(f => f.includes(sel)))) return false;
    }
    return true;
  });
}

function applyAndRender(){
  const activeTab = document.querySelector('.tabs .tab.active');
  const name = activeTab ? activeTab.textContent.trim() : '';
  const filtered = applyFilters(products);
  if(name === 'Ofertas') renderOffers(filtered);
  else if(name === 'Infantiles') renderProducts(filtered.filter(p=>p.genre && p.genre.toLowerCase().includes('infantil')));
  else renderProducts(filtered);
}

// attach filter checkbox events
document.querySelectorAll('.filter-item input[type=checkbox]').forEach(ch => ch.addEventListener('change', ()=> applyAndRender()));
// update search to use combined filtering
document.getElementById('searchInput').addEventListener('input', ()=> applyAndRender());

// populate genre checkboxes dynamically from products
function populateGenreCheckboxes(){
  const container = document.getElementById('genreCheckboxes'); if(!container) return;
  const set = new Set();
  products.forEach(p=>{
    if(p.genres && p.genres.length) p.genres.forEach(g=> set.add(g.trim()));
    else if(p.genre) set.add(p.genre.trim());
  });
  const arr = Array.from(set).sort((a,b)=> a.localeCompare(b));

  container.innerHTML = `
    <div class="genre-filters-header">
      <span class="filter-title" style="font-weight:500;margin:0">Seleccionar géneros</span>
      <input id="genreSearch" class="filter-search" type="search" placeholder="Buscar género" />
    </div>
    <div class="genre-list"></div>
    <button id="toggleGenresBtn" class="toggle-genres" type="button">Más géneros</button>
  `;

  const list = container.querySelector('.genre-list');
  const toggleBtn = container.querySelector('#toggleGenresBtn');
  const searchInput = container.querySelector('#genreSearch');
  let genreExpanded = false;

  const buildGenres = () => {
    list.innerHTML = '';
    arr.forEach(g=>{
      const label = document.createElement('label');
      label.className = 'filter-item';
      const input = document.createElement('input');
      input.type = 'checkbox';
      input.value = g.toLowerCase();
      const span = document.createElement('span');
      span.textContent = g;
      label.appendChild(input);
      label.appendChild(span);
      list.appendChild(label);
    });

    document.querySelectorAll('.genre-filters input[type=checkbox]').forEach(ch => ch.addEventListener('change', ()=> applyAndRender()));
  };

  const refreshGenres = () => {
    const term = searchInput.value.trim().toLowerCase();
    const items = Array.from(list.querySelectorAll('.filter-item'));
    let visibleCount = 0;

    items.forEach(item => {
      const matches = item.textContent.toLowerCase().includes(term);
      item.style.display = matches ? '' : 'none';
      if(matches) visibleCount += 1;
    });

    if(term){
      list.classList.remove('collapsed');
      toggleBtn.style.display = visibleCount > 5 ? 'inline-flex' : 'none';
      toggleBtn.textContent = genreExpanded ? 'Mostrar menos' : 'Más géneros';
    } else {
      if(arr.length > 5){
        list.classList.toggle('collapsed', !genreExpanded);
        toggleBtn.style.display = 'inline-flex';
        toggleBtn.textContent = genreExpanded ? 'Mostrar menos' : 'Más géneros';
      } else {
        list.classList.remove('collapsed');
        toggleBtn.style.display = 'none';
      }
    }
  };

  buildGenres();
  if(arr.length > 5){
    list.classList.add('collapsed');
    toggleBtn.style.display = 'inline-flex';
    toggleBtn.textContent = 'Más géneros';
  } else {
    list.classList.remove('collapsed');
    toggleBtn.style.display = 'none';
  }

  searchInput.addEventListener('input', ()=>{
    genreExpanded = false;
    refreshGenres();
  });

  toggleBtn.addEventListener('click', ()=>{
    genreExpanded = !genreExpanded;
    list.classList.toggle('collapsed', !genreExpanded);
    toggleBtn.textContent = genreExpanded ? 'Mostrar menos' : 'Más géneros';
  });

  refreshGenres();
}

populateGenreCheckboxes();

// clear filters button
const clearBtn = document.getElementById('clearFiltersBtn');
if(clearBtn){
  clearBtn.addEventListener('click', ()=>{
    document.querySelectorAll('.filter-item input[type=checkbox]').forEach(ch=> ch.checked = false);
    const si = document.getElementById('searchInput'); if(si) si.value = '';
    const genreSearch = document.getElementById('genreSearch'); if(genreSearch) genreSearch.value = '';
    populateGenreCheckboxes();
    applyAndRender();
  });
}

// Render inicial usando filtros (por si hay filtros activos)
applyAndRender();
