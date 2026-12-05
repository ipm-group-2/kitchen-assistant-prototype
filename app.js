const screen = document.querySelector('#screen');
const modalLayer = document.querySelector('#modalLayer');
const toast = document.querySelector('#toast');
const backButton = document.querySelector('#backButton');

const initialProducts = [
  { id: 1, name: 'Tomatoes', icon: '🍅', qty: '3 units', category: 'Vegetables', days: 2 },
  { id: 2, name: 'Spinach', icon: '🥬', qty: '1 bag', category: 'Vegetables', days: 1 },
  { id: 3, name: 'Onion', icon: '🧅', qty: '2 units', category: 'Vegetables', days: 9 },
  { id: 4, name: 'Rice', icon: '🍚', qty: '3 cups', category: 'Pantry', days: 120 },
  { id: 5, name: 'Eggs', icon: '🥚', qty: '6 units', category: 'Dairy', days: 12 }
];

const recipes = [
  {
    id: 'ratatouille', name: 'Ratatouille', icon: '🍲', art: 'orange', time: 55,
    image: 'images/recipes/Ratatouille.jpg',
    difficulty: 'Medium',
    description: 'A classic Provençal bake made with thinly sliced courgette, aubergine, pepper and ripe tomatoes. The vegetables soften together over a gently cooked onion, garlic and herb base, then finish with olive oil for a rich, fragrant dish. Serve warm as a main course with crusty bread, or as a side alongside grilled fish or chicken.',
    ingredients: [
      { name: 'Courgette', icon: '🥒', quantity: '1 medium' },
      { name: 'Aubergine', icon: '🍆', quantity: '1 medium' },
      { name: 'Tomatoes', icon: '🍅', quantity: '3 medium' },
      { name: 'Red pepper', icon: '🫑', quantity: '1' },
      { name: 'Onion', icon: '🧅', quantity: '1 small' },
      { name: 'Garlic', icon: '🧄', quantity: '2 cloves' },
      { name: 'Fresh herbs', icon: '🌿', quantity: '1 small bunch' },
      { name: 'Olive oil', icon: '🫒', quantity: '2 tbsp' }
    ]
  },
  {
    id: 'spinach-rice', name: 'Spinach rice bowl', icon: '🍛', art: 'green', time: 25,
    image: 'images/recipes/Spinach Rice Bowl.jpg',
    difficulty: 'Easy',
    description: 'A quick, balanced rice bowl with tender spinach folded through fluffy rice, sweet onion and garlic. A squeeze of lemon brightens the greens, while a little olive oil brings the ingredients together. It works as a light lunch on its own or as a simple side for roasted vegetables, fish or chicken.',
    ingredients: [
      { name: 'Spinach', icon: '🥬', quantity: '1 bag' },
      { name: 'Rice', icon: '🍚', quantity: '1 cup' },
      { name: 'Onion', icon: '🧅', quantity: '½ small' },
      { name: 'Garlic', icon: '🧄', quantity: '1 clove' },
      { name: 'Vegetable stock', icon: '🥣', quantity: '250 ml' },
      { name: 'Olive oil', icon: '🫒', quantity: '1 tbsp' },
      { name: 'Lemon', icon: '🍋', quantity: '½' }
    ]
  },
  {
    id: 'omelette', name: 'Garden omelette', icon: '🍳', art: 'yellow', time: 15,
    image: 'images/recipes/garden-omelette.jpg',
    difficulty: 'Easy',
    description: 'A soft, folded omelette filled with chopped spinach, tomato and onion for a fresh, savoury breakfast or light meal. The eggs are cooked gently so the centre stays tender, then finished with grated cheese for a creamy, golden filling. Serve straight from the pan with toast or a crisp green salad.',
    ingredients: [
      { name: 'Eggs', icon: '🥚', quantity: '3' },
      { name: 'Spinach', icon: '🥬', quantity: '1 handful' },
      { name: 'Tomatoes', icon: '🍅', quantity: '1 small' },
      { name: 'Onion', icon: '🧅', quantity: '¼' },
      { name: 'Cheese', icon: '🧀', quantity: '30 g' },
      { name: 'Olive oil', icon: '🫒', quantity: '1 tsp' }
    ]
  },
  {
    id: 'pasta', name: 'Tomato basil pasta', icon: '🍝', art: 'orange', time: 30,
    image: 'images/recipes/tomato-basil-pasta.jpg',
    difficulty: 'Easy',
    description: 'A straightforward pasta supper with a bright sauce of ripe tomatoes, garlic and olive oil. The tomatoes simmer until soft and glossy, coating the pasta without making the dish heavy. Fresh basil adds a sweet, peppery finish, with a little grated cheese and black pepper to serve.',
    ingredients: [
      { name: 'Pasta', icon: '🍝', quantity: '200 g' },
      { name: 'Tomatoes', icon: '🍅', quantity: '3 medium' },
      { name: 'Garlic', icon: '🧄', quantity: '2 cloves' },
      { name: 'Olive oil', icon: '🫒', quantity: '1 tbsp' },
      { name: 'Fresh basil', icon: '🌿', quantity: '1 small bunch' },
      { name: 'Parmesan', icon: '🧀', quantity: 'To serve' }
    ]
  },
  {
    id: 'mushroom-risotto', name: 'Creamy mushroom risotto', icon: '🍄', art: 'green', time: 40,
    image: 'images/recipes/Creamy mushroom risotto.jpg',
    difficulty: 'Medium', catalogOnly: true,
    description: 'A slow-stirred Italian rice dish with earthy mushrooms, softened onion and a savoury stock. Arborio rice releases its starch as it cooks, creating a naturally creamy texture. Finish with butter, Parmesan and black pepper for a warming main course.',
    ingredients: [
      { name: 'Arborio rice', icon: '🍚', quantity: '180 g' },
      { name: 'Mushrooms', icon: '🍄', quantity: '200 g' },
      { name: 'Vegetable stock', icon: '🥣', quantity: '700 ml' },
      { name: 'White wine', icon: '🍷', quantity: '100 ml' },
      { name: 'Parmesan', icon: '🧀', quantity: '40 g' },
      { name: 'Onion', icon: '🧅', quantity: '1 small' },
      { name: 'Butter', icon: '🧈', quantity: '25 g' }
    ]
  },
  {
    id: 'chicken-fajita-bowl', name: 'Chicken fajita bowl', icon: '🥙', art: 'orange', time: 35,
    image: 'images/recipes/Chicken fajita bowl.jpg',
    difficulty: 'Easy', catalogOnly: true,
    description: 'A colourful bowl inspired by fajitas, with spiced chicken, charred peppers and warm rice. Add black beans for extra substance, then finish with avocado, lime and fresh coriander. The components are served separately so everyone can build their own bowl.',
    ingredients: [
      { name: 'Rice', icon: '🍚', quantity: '1 cup' },
      { name: 'Chicken breast', icon: '🍗', quantity: '2 small' },
      { name: 'Bell peppers', icon: '🫑', quantity: '2' },
      { name: 'Black beans', icon: '🫘', quantity: '1 tin' },
      { name: 'Avocado', icon: '🥑', quantity: '1' },
      { name: 'Lime', icon: '🍋', quantity: '1' },
      { name: 'Onion', icon: '🧅', quantity: '1 small' }
    ]
  },
  {
    id: 'pumpkin-soup', name: 'Roasted pumpkin soup', icon: '🎃', art: 'orange', time: 45,
    image: 'images/recipes/Roasted pumpkin soup.webp',
    difficulty: 'Easy', catalogOnly: true,
    description: 'A smooth autumn soup made from roasted pumpkin, garlic and onion. Roasting deepens the pumpkin’s sweetness before it is blended with warm stock and a splash of cream. Serve with black pepper, toasted seeds and crusty bread.',
    ingredients: [
      { name: 'Pumpkin', icon: '🎃', quantity: '600 g' },
      { name: 'Cream', icon: '🥛', quantity: '100 ml' },
      { name: 'Vegetable stock', icon: '🥣', quantity: '500 ml' },
      { name: 'Garlic', icon: '🧄', quantity: '2 cloves' },
      { name: 'Onion', icon: '🧅', quantity: '1' },
      { name: 'Olive oil', icon: '🫒', quantity: '1 tbsp' }
    ]
  },
  {
    id: 'chickpea-curry', name: 'Coconut chickpea curry', icon: '🍛', art: 'green', time: 30,
    image: 'images/recipes/Coconut chickpea curryjpg.jpg',
    difficulty: 'Easy', catalogOnly: true,
    description: 'A comforting one-pot curry with chickpeas simmered in coconut milk, tomatoes and fragrant spices. The sauce becomes rich and gently thick as it cooks. Serve over rice with fresh coriander and a squeeze of lime for brightness.',
    ingredients: [
      { name: 'Chickpeas', icon: '🫘', quantity: '1 tin' },
      { name: 'Coconut milk', icon: '🥥', quantity: '400 ml' },
      { name: 'Curry paste', icon: '🍛', quantity: '2 tbsp' },
      { name: 'Tomatoes', icon: '🍅', quantity: '2 medium' },
      { name: 'Rice', icon: '🍚', quantity: '1 cup' },
      { name: 'Onion', icon: '🧅', quantity: '1' },
      { name: 'Fresh coriander', icon: '🌿', quantity: 'A few sprigs' }
    ]
  },
  {
    id: 'salmon-couscous', name: 'Lemon salmon couscous', icon: '🐟', art: 'yellow', time: 25,
    image: 'images/recipes/Lemon salmon couscous.webp',
    difficulty: 'Medium', catalogOnly: true,
    description: 'A light Mediterranean-style plate of flaky salmon with fluffy couscous, cucumber and herbs. Lemon zest and juice bring freshness, while olive oil ties the grains and vegetables together. It is designed as a quick weeknight meal with bright, clean flavours.',
    ingredients: [
      { name: 'Salmon fillet', icon: '🐟', quantity: '2' },
      { name: 'Couscous', icon: '🍚', quantity: '150 g' },
      { name: 'Cucumber', icon: '🥒', quantity: '½' },
      { name: 'Fresh dill', icon: '🌿', quantity: 'A few sprigs' },
      { name: 'Lemon', icon: '🍋', quantity: '1' },
      { name: 'Olive oil', icon: '🫒', quantity: '1 tbsp' }
    ]
  }
];

function renderRecipeArt(r, extraClass = '') {
  const artClass = r.art || 'orange';
  if (r.image) {
    return `<div class="food-art ${artClass} has-image ${extraClass}">
      <img class="food-art-image" src="${escapeHtml(r.image)}" alt="${escapeHtml(r.name)}" onerror="this.style.display='none';if(this.nextElementSibling)this.nextElementSibling.style.display='block';">
      <span style="display:none;" aria-hidden="true">${r.icon}</span>
    </div>`;
  }
  return `<div class="food-art ${artClass} ${extraClass}"><span>${r.icon}</span></div>`;
}

const cookingGuides = {
  ratatouille: [
    { title: 'Prep the vegetables', icon: '🔪', text: 'Wash the courgette, aubergine, peppers and tomatoes. Trim the ends, then slice everything into even rounds so the vegetables cook at the same pace.', gif:'gifs/prep_vegetables.gif' },
    { title: 'Make the tomato base', icon: '🥫', text: 'Finely chop the onion and garlic. Warm olive oil in a pan, soften the onion, then stir in the garlic and chopped tomatoes. Simmer until the sauce thickens slightly.', gif:'gifs/tomato_base.gif' },
    { title: 'Layer the vegetables', icon: '🥒', text: 'Spread the tomato sauce across the bottom of an ovenproof dish. Arrange the courgette, aubergine, pepper and tomato slices in overlapping rows. Season with salt, pepper and herbs.', gif:'gifs/ratatouille-food.gif' },
    { title: 'Bake until tender', icon: '⏱️', text: 'Cover the dish loosely with foil and place it in a preheated oven at 190°C. Press START to time 25 minutes. The vegetables should become tender without losing their shape.', timer: 25, timerLabel: 'Ratatouille bake', gif:'gifs/oven.gif' },
    { title: 'Prepare the herb oil', icon: '🌿', text: 'While the vegetables bake, finely chop the fresh herbs. Mix them with olive oil, a pinch of salt and a little black pepper.', gif:'gifs/olive_oil.gif' },
    { title: 'Finish and serve', icon: '🍲', text: 'Check that the vegetables are tender. Spoon the herb oil over the top and let the dish rest briefly. Serve warm with crusty bread or as a side.' }
  ],
  'spinach-rice': [
    { title: 'Rinse and prepare', icon: '🍚', text: 'Rinse the rice under cold water until the water looks mostly clear. Finely chop the onion and garlic, wash the spinach, and measure out the vegetable stock.' },
    { title: 'Cook the rice', icon: '⏱️', text: 'Put the rinsed rice and vegetable stock in a saucepan. Bring to a gentle boil, cover, then reduce the heat to low. Press START and simmer for 12 minutes, or until the rice is tender.', timer: 12, timerLabel: 'Rice cooking' },
    { title: 'Soften the aromatics', icon: '🧅', text: 'While the rice cooks, warm olive oil in a wide pan. Add the chopped onion and cook until soft, then stir in the garlic for about 30 seconds.' },
    { title: 'Wilt the spinach', icon: '🥬', text: 'Add the spinach to the pan in handfuls. Toss gently until each handful wilts. Season with a little salt and black pepper.' },
    { title: 'Bring everything together', icon: '🥣', text: 'Fluff the cooked rice with a fork and fold it into the spinach mixture. Add a splash of stock if it looks dry, then squeeze in the lemon juice.' },
    { title: 'Bowl and serve', icon: '🍋', text: 'Taste and adjust the seasoning. Divide the spinach rice between bowls and finish with a little olive oil and lemon zest if available.' }
  ],
  omelette: [
    { title: 'Prepare the filling', icon: '🔪', text: 'Finely chop the onion and tomato. Roughly chop the spinach and grate the cheese. Keep the filling ingredients close to the hob.' },
    { title: 'Whisk the eggs', icon: '🥚', text: 'Crack the eggs into a bowl. Add a pinch of salt and black pepper, then whisk until the yolks and whites are evenly combined.' },
    { title: 'Cook the vegetables', icon: '🧅', text: 'Warm a little olive oil in a non-stick frying pan over medium heat. Soften the onion, add the tomato, then stir through the spinach until just wilted. Transfer the filling to a plate.' },
    { title: 'Set the omelette', icon: '🍳', text: 'Lower the heat and add a little more oil if the pan is dry. Pour in the eggs and gently draw the cooked edges toward the centre, tilting the pan so uncooked egg fills the gaps. Cook until softly set.' },
    { title: 'Add cheese and fold', icon: '🧀', text: 'Scatter the vegetable filling and grated cheese over one half of the omelette. Fold the other half over the filling and cook briefly until the cheese begins to melt.' },
    { title: 'Serve while warm', icon: '🍽️', text: 'Slide the omelette onto a plate. Let it settle for a few seconds, then serve immediately with toast or a fresh salad.' }
  ],
  pasta: [
    { title: 'Prepare the ingredients', icon: '🔪', text: 'Finely chop the garlic and tomatoes. Pick the basil leaves and keep a few aside for garnish. Grate the Parmesan and place a large pot of salted water on the hob.' },
    { title: 'Boil the pasta', icon: '⏱️', text: 'Bring the salted water to a rolling boil. Add the pasta, stir once to prevent sticking, then press START for the packet cooking time (about 9 minutes). Reserve a cup of pasta water before draining.', timer: 9, timerLabel: 'Pasta cooking' },
    { title: 'Start the tomato sauce', icon: '🍅', text: 'While the pasta cooks, warm olive oil in a large pan over medium-low heat. Add the garlic and stir for 30 seconds, taking care not to let it brown.' },
    { title: 'Simmer the tomatoes', icon: '🥫', text: 'Add the chopped tomatoes, season with salt and black pepper, and let them soften into a glossy sauce. Add a splash of pasta water if the pan becomes too dry.' },
    { title: 'Combine with basil', icon: '🌿', text: 'Drain the pasta, reserving a little cooking water. Add the pasta to the sauce and toss until coated. Tear in most of the basil and loosen with pasta water as needed.' },
    { title: 'Finish and plate', icon: '🍝', text: 'Divide the pasta between warm bowls. Finish with Parmesan, the remaining basil and a drizzle of olive oil. Serve straight away.' }
  ]
};

let state;
let route = 'home';
let history = [];
let activeRecipe = null;
let inventoryFilter = 'All';
let inventoryQuery = '';
let recipeQuery = '';
let servings = 2;
let cookStep = 0;
let timerSeconds = 0;
let timerInterval = null;
let timerStatus = 'idle';
let timerStepIndex = null;
let voiceEnabled = false;
let voiceRecognition = null;
let voiceRestartTimeout = null;
let lastVoiceTranscript = '';
let ratChefVoiceMuted = false;
let stepReadOnce = false;


function resetState(showMessage = false) {
  state = {
    products: initialProducts.map(({qty, days, ...item}) => {
      const {amount, unit} = parseShoppingQuantity(qty);
      return {...item, amount, unit: unit.replace(/s$/, ''), expiry:localDate(days)};
    }).concat([
      ['Courgette','🥒',2,'unit'], ['Aubergine','🍆',2,'unit'], ['Red pepper','🫑',2,'unit'],
      ['Garlic','🧄',8,'clove'], ['Fresh herbs','🌿',1,'bunch'], ['Olive oil','🫒',250,'ml'],
      ['Vegetable stock','🥣',500,'ml'], ['Lemon','🍋',2,'unit']
    ].map(([name,icon,amount,unit], i) => ({id:i+10,name,icon,amount,unit,expiry:localDate(10),
      category:['Olive oil','Vegetable stock'].includes(name) ? 'Pantry' : name === 'Lemon' ? 'Fruit' : 'Vegetables'}))),
    shopping: [
      {name:'Milk', amount:1, unit:'litre'},
      {name:'Cheese', amount:1, unit:'pack'},
      {name:'Basil', amount:1, unit:'bunch'}
    ],
    savedRecipes: new Set(),
    recipeSubstitutions: {}
  };
  stopVoiceControl();
  stopTimer();
  quickFilters.clear();
  recipeOptions = {...defaultRecipeOptions};
  inventoryQuery = recipeQuery = '';
  inventoryFilter = 'All';
  route = 'home'; history = []; activeRecipe = null; cookStep = 0; stepReadOnce = false;
  render();
  if (showMessage) showToast('Prototype reset and ready to use.');
}

function go(next, push = true) {
  if (route === 'cooking' && next !== 'cooking') {
    stopVoiceControl();
    if (timerStatus === 'running') pauseTimer(false);
  }
  if (route === 'recipes' && !['recipes','recipe-detail'].includes(next)) recipeQuery = '';
  if (push && route !== next) history.push(route);
  route = next;
  if (modalLayer.firstElementChild) closeModal();
  screen.scrollTop = 0;
  render();
}

function goBack() {
  if (route === 'cooking') {
    const steps = getActiveCookingSteps();
    openModal(`
      <div class="modal-handle"></div>
      <p class="eyebrow">LEAVE COOKING GUIDE?</p>
      <h2>Return to the recipe?</h2>
      <p class="subtitle">Your current guide step will be interrupted. You can start the guide again from the recipe page.</p>
      <p class="guide-availability-note">Current progress: step ${Math.min(cookStep + 1, steps.length)} of ${steps.length}</p>
      <button class="danger" id="confirmLeaveCooking" type="button" style="width:100%;margin-top:12px">Leave cooking guide</button>
    `, 'Stay in cooking guide');
    document.querySelector('#confirmLeaveCooking').onclick = () => {
      closeModal();
      go('recipe-detail', false);
    };
    return;
  }
  if (route === 'missing-ingredients') { go('recipe-detail', false); return; }
  go(history.pop() || 'home', false);
}

function render() {
  screen.classList.toggle('cooking-mode', route === 'cooking');
  document.querySelectorAll('.nav-item').forEach(btn => btn.classList.toggle('active', btn.dataset.route === route));
  backButton.classList.toggle('is-hidden', ['home','recipes','inventory','shopping','other'].includes(route));
  document.querySelector('.bottom-nav').style.display = route === 'cooking' ? 'none' : 'grid';
  const renderers = { home: renderHome, inventory: renderInventory, recipes: renderRecipes, 'recipe-detail': renderRecipeDetail, 'missing-ingredients': renderMissingIngredients, cooking: renderCooking, shopping: renderShopping, other: renderOther };
  (renderers[route] || renderHome)();
  bindRouteButtons();
}

function bindRouteButtons() {
  document.querySelectorAll('[data-route]').forEach(el => el.onclick = () => go(el.dataset.route));
}

function renderHome() {
  const expiringCount = state.products.filter(expiring).length;
  const availableCount = state.products.filter(product => expiryDays(product) >= 0).length;
  screen.innerHTML = `
    <p class="eyebrow">Your kitchen, one step ahead</p>
    <h1>Good evening, Bruno.</h1>
    <p class="subtitle">What shall we cook today?</p>
    <form class="search-row" id="homeSearchForm"><div class="search-wrap"><input class="search" id="homeSearch" placeholder="Search recipes or ingredients…" aria-label="Search recipes or ingredients"></div><button class="primary">Search</button></form>
    <div class="quick-grid">
      <button class="quick-action" data-route="recipes"><svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 3h12l2 2v16H5z M8 8h8 M8 12h8 M8 16h6"/></svg>Find recipes</button>
      <button class="quick-action" id="homeAddProduct"><svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h12v17H6z M6 9h12 M9 6v1 M9 12v3 M8 20v2 M16 20v2"/></svg>Add product</button>
      <button class="quick-action" data-route="shopping"><svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 4h3l3 11h11l3-8H6 M9 20h.01 M18 20h.01"/></svg>Shopping list</button>
      <button class="quick-action" id="expiryShortcut"><svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h12 M6 21h12 M7 3v4l5 5-5 5v4 M17 3v4l-5 5 5 5v4"/></svg>Expiring soon</button>
    </div>
    <div class="section-heading"><h2>Suggested for you</h2><button class="text-button" data-route="recipes">See all</button></div>
    ${featureRecipe(recipes[0])}
    <div class="section-heading"><h2>Your inventory</h2><button class="text-button" data-route="inventory">View all</button></div>
    <div class="stats">
      <div class="stat"><strong>${availableCount}</strong><span>items available</span></div>
      <div class="stat warn"><strong>${expiringCount}</strong><span>expiring soon</span></div>

    </div>
    <div class="home-ratchef-note">
      <img src="RatChef_Mascot.png" alt="" onerror="this.hidden=true;this.nextElementSibling.hidden=false">
      <span class="home-ratchef-fallback" hidden aria-hidden="true">🐀👨‍🍳</span>
      <p>“I can't wait to get started!”</p>
    </div>`;
  const featured = document.querySelector('.recipe-feature');
  featured.onclick = () => openRecipe('ratatouille');
  featured.onkeydown = event => {
    if (['Enter',' '].includes(event.key)) { event.preventDefault(); featured.click(); }
  };
  document.querySelector('#expiryShortcut').onclick = () => { inventoryFilter = 'Expiring'; go('inventory'); };
  document.querySelector('#homeSearchForm').onsubmit = event => {
    event.preventDefault();
    recipeQuery = document.querySelector('#homeSearch').value.trim();
    go('recipes');
  };
  document.querySelector('#homeAddProduct').onclick = () => { go('inventory'); openAddMethod(); };
}

function featureRecipe(r) {
  return `<article class="card recipe-feature" tabindex="0" role="button" aria-label="Open ${r.name}">
    ${renderRecipeArt(r)}
    <div class="recipe-copy"><h3>${r.name}</h3><div class="meta-row"><span class="recipe-meta-pill recipe-time-pill">◷ ${r.time} min</span><span class="recipe-meta-pill difficulty-${String(r.difficulty).toLowerCase()}">◇ ${r.difficulty}</span></div>${recipeBadge(r)}</div>
  </article>`;
}

function renderInventory() {
  let items = [...state.products];
  if (inventoryFilter === 'Expiring') items = items.filter(expiring);
  else if (inventoryFilter !== 'All') items = items.filter(p => p.category === inventoryFilter);
  if (inventoryQuery) items = items.filter(p => p.name.toLowerCase().includes(inventoryQuery.toLowerCase()));
  const sort = window.inventorySort || 'expiry';
  if (sort === 'expiry') items.sort((a,b) => expiryDays(a) - expiryDays(b) || a.name.localeCompare(b.name));
  if (sort === 'name') items.sort((a,b) => a.name.localeCompare(b.name));
  screen.innerHTML = `
    <h1>Inventory</h1><p class="subtitle">Track what you have and use it before it expires.</p>
    <div class="search-wrap"><input class="search" id="inventorySearch" value="${escapeHtml(inventoryQuery)}" placeholder="Search ingredients…"></div>
    <div class="toolbar">
      ${['All', ...Object.keys(categories).filter(category => state.products.some(p => p.category === category)), 'Expiring'].map(x => `<button class="chip ${inventoryFilter===x?'active':''}" data-filter="${x}">${x}</button>`).join('')}
      <select class="sort-select" id="sortProducts" aria-label="Sort products"><option value="expiry" ${sort==='expiry'?'selected':''}>Expiry first</option><option value="name" ${sort==='name'?'selected':''}>A–Z</option></select>
    </div>
    <p class="results-count">${items.length} products · sorted by ${sort === 'expiry' ? 'expiry date' : 'name'}</p>
    <div class="product-list">${items.length ? items.map(productCard).join('') : `<div class="empty-state"><span>🥕</span>No products match this view.</div>`}</div>
    <button class="fab" id="addProduct" aria-label="Add product">+</button>`;
  document.querySelectorAll('[data-filter]').forEach(b => b.onclick = () => { inventoryFilter = b.dataset.filter; renderInventory(); });
  document.querySelector('#sortProducts').onchange = e => { window.inventorySort = e.target.value; renderInventory(); };
  document.querySelector('#inventorySearch').oninput = e => { inventoryQuery = e.target.value; const caret = e.target.selectionStart; renderInventory(); const input = document.querySelector('#inventorySearch'); input.focus(); input.setSelectionRange(caret, caret); };
  document.querySelectorAll('[data-product-menu]').forEach(button => {
    button.onclick = () => openProductMenu(Number(button.dataset.productMenu));
  });
  document.querySelector('#addProduct').onclick = openAddMethod;
}

function productCard(p) {
  return `<article class="card product-card"><div class="product-icon">${p.icon}</div><div><h3>${escapeHtml(p.name)}</h3><p>${quantityText(p.amount,p.unit)}</p><p class="expiry ${expiryDays(p) <= 3 ? 'soon':''}">${expiryLabel(p)}${p.expiry ? ` · <time datetime="${p.expiry}">${p.expiry}</time>` : ''}</p></div><button class="kebab" data-product-menu="${p.id}" aria-label="More options for ${escapeHtml(p.name)}">⋮</button></article>`;
}

function openProductMenu(id) {
  const product = state.products.find(item => item.id === id);
  if (!product) return;
  openModal(`<div class="modal-handle"></div><p class="eyebrow">Inventory item</p><h2>${product.icon} ${escapeHtml(product.name)}</h2><p class="subtitle">${quantityText(product.amount,product.unit)} · ${product.category} · ${expiryLabel(product)}${product.expiry ? ` (${product.expiry})` : ''}</p><div class="form-grid"><button class="primary" id="editProduct">Edit product</button><button class="secondary" id="shopProduct">Add to shopping list</button><button class="danger" id="removeProduct">Remove from inventory</button></div>`);
  document.querySelector('#editProduct').onclick = () => openProductForm(product);
  document.querySelector('#shopProduct').onclick = () => openShoppingForm(product);
  document.querySelector('#removeProduct').onclick = () => confirmProductRemoval(product);
}

function confirmProductRemoval(product) {
  openModal(`<div class="modal-handle"></div><p class="eyebrow">Remove product</p><h2>Remove ${escapeHtml(product.name)}?</h2><p class="subtitle">This item will no longer appear in your inventory.</p><button class="danger" id="confirmRemoveProduct" style="width:100%">Yes, remove product</button>`);
  document.querySelector('#confirmRemoveProduct').onclick = () => {
    state.products = state.products.filter(item => item.id !== product.id);
    closeModal();
    renderInventory();
    showToast(`${product.name} removed from your inventory.`);
  };
}

function openAddMethod() {
  openModal(`<div class="modal-handle"></div><p class="eyebrow">Add to inventory</p><h2>How would you like to add it?</h2><p class="subtitle">Scanning is quickest. You can check the details before saving.</p><div class="method-grid"><button class="method primary-method" id="scanMethod"><span>▥</span>Scan barcode</button><button class="method" id="manualMethod"><span>✎</span>Add manually</button></div>`);
  document.querySelector('#scanMethod').onclick = openScanner;
  document.querySelector('#manualMethod').onclick = () => openProductForm();
}

function openScanner() {
  openModal(`<div class="modal-handle"></div><p class="eyebrow">Scan barcode</p><h2>Point the barcode at the camera</h2><div class="scanner"><div class="scanner-box"><div class="scanner-line"></div></div></div><button class="primary" id="simulateScan" style="width:100%;margin-top:14px">Simulate milk barcode</button><button class="text-button" id="manualInstead" style="width:100%;margin-top:8px">Enter details manually instead</button>`);
  document.querySelector('#simulateScan').onclick = () => openProductForm({name:'Milk', amount:1, unit:'litre', category:'Dairy', scanned:true});
  document.querySelector('#manualInstead').onclick = () => openProductForm();
}

const categories = {Vegetables:'🥕', Fruit:'🍎', Dairy:'🥛', Pantry:'🥫', Other:'📦'};
const units = ['unit','pack','bag','bunch','bottle','jar','tin','head','carton','litre','ml','g','kg','clove','cup','tbsp','tsp'];
const key = name => name.trim().toLowerCase();
const stockKey = name => ({ basil:'fresh basil', tomato:'tomatoes', egg:'eggs' })[key(name)] || key(name);
const quantityText = (amount, unit) => `${Math.round(amount * 1000) / 1000} ${unit}${amount > 1 && units.includes(unit) && !['g','kg','ml','tbsp','tsp'].includes(unit) ? (unit === 'bunch' ? 'es' : 's') : ''}`.trim();

function localDate(offset = 0) {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  return [d.getFullYear(), d.getMonth()+1, d.getDate()].map(n => String(n).padStart(2,'0')).join('-');
}

function expiryDays(product) {
  return product.expiry ? (Date.parse(product.expiry) - Date.parse(localDate())) / 86400000 : Infinity;
}

function expiryLabel(product) {
  const days = expiryDays(product);
  if (!product.expiry) return 'No expiry date';
  if (days < 0) return 'Expired';
  if (days === 0) return 'Expires today';
  if (days === 1) return 'Expires tomorrow';
  return `Expires in ${days} days`;
}

function expiring(product) {
  return expiryDays(product) >= 0 && expiryDays(product) <= 3;
}

function quantityFields(amount = 1, unit = 'unit') {
  return `<label class="field">Quantity<input name="quantity" type="number" min="0.001" max="99999" step="any" required value="${amount}"></label>
    <label class="field">Unit<select name="unit">${units.map(value => `<option ${unit === value ? 'selected' : ''}>${value}</option>`).join('')}</select></label>`;
}

function cleanName(form) {
  const input = form.elements.name;
  const name = input.value.trim();
  input.setCustomValidity(name ? '' : 'Enter a product name.');
  if (!name) input.reportValidity();
  input.oninput = () => input.setCustomValidity('');
  return name;
}

function protectForm(form) {
  const snapshot = () => new URLSearchParams(new FormData(form)).toString();
  const original = snapshot();
  modalLayer.onclick = null;
  document.querySelector('#closeModal').onclick = () => {
    if (snapshot() === original || window.confirm('Discard your changes?')) closeModal();
  };
}

function openProductForm(data = {}) {
  openModal(`<div class="modal-handle"></div><h2>${data.id ? 'Edit product' : data.scanned ? 'Product found' : 'Add a product'}</h2>
    <form class="form-grid" id="productForm">
      <label class="field">Product name<input name="name" required maxlength="60" value="${escapeHtml(data.name || '')}"></label>
      ${quantityFields(data.amount, data.unit)}
      ${data.id ? '<div class="inline-actions"><button class="secondary" type="button" id="lessStock">− Quantity</button><button class="secondary" type="button" id="moreStock">+ Quantity</button></div>' : ''}
      <label class="field">Category<select name="category">${Object.keys(categories).map(category => `<option ${category === (data.category || 'Pantry') ? 'selected' : ''}>${category}</option>`).join('')}</select></label>
      <label class="field">Expiry date (optional)<input name="expiry" type="date" value="${data.expiry || ''}"></label>
      <p class="form-message" id="expiryHint" role="status"></p><button class="primary">${data.id ? 'Save changes' : 'Add to inventory'}</button>
    </form>`);
  const form = document.querySelector('#productForm');
  if (data.id) {
    const adjust = direction => {
      const input = form.elements.quantity;
      const step = quantityStep(form.elements.unit.value);
      const amount = input.valueAsNumber || data.amount;
      input.value = Math.max(0.001, Math.min(99999, Math.round((amount + direction * step) * 1000) / 1000));
    };
    document.querySelector('#lessStock').onclick = () => adjust(-1);
    document.querySelector('#moreStock').onclick = () => adjust(1);
  }
  const updateHint = () => {
    document.querySelector('#expiryHint').textContent = expiryDays({expiry:form.elements.expiry.value}) < 0
      ? 'This date has passed. The product will be marked as expired.' : '';
  };
  form.elements.expiry.oninput = updateHint;
  updateHint();
  protectForm(form);
  form.onsubmit = event => {
    event.preventDefault();
    const fields = new FormData(form);
    const name = cleanName(form);
    if (!name) return;
    const category = fields.get('category');
    const product = {id:data.id || Date.now(), name, category, icon:data.category === category && data.icon || categories[category],
      amount:Number(fields.get('quantity')), unit:fields.get('unit'), expiry:fields.get('expiry')};
    const duplicates = state.products.filter(item => stockKey(item.name) === stockKey(name) && item.id !== data.id);
    if (!duplicates.length || data.id && stockKey(data.name) === stockKey(name)) {
      saveProduct(product);
      return;
    }
    const match = !data.id && duplicates.find(item => item.unit === product.unit && item.expiry === product.expiry && item.category === category);
    openModal(`<h2>Product already in inventory</h2><p class="subtitle">Keep a separate batch to preserve its quantity and expiry date.</p>
      <div class="form-grid"><button class="primary" id="separateBatch">Keep separate</button>
      ${match ? '<button class="secondary" id="mergeBatch">Add to existing stock</button>' : ''}</div>`, 'Back to product details');
    modalLayer.onclick = null;
    document.querySelector('#closeModal').onclick = () => openProductForm({...product, id:data.id});
    document.querySelector('#separateBatch').onclick = () => saveProduct(product);
    if (match) document.querySelector('#mergeBatch').onclick = () => saveProduct({...match, amount:match.amount + product.amount});
  };
}

function saveProduct(product) {
  const index = state.products.findIndex(item => item.id === product.id);
  if (index >= 0) state.products[index] = product;
  else state.products.push(product);
  closeModal();
  inventoryFilter = 'All';
  inventoryQuery = '';
  renderInventory();
  showToast(`${product.name} saved to your inventory.`);
}

const quickFilters = new Set();
const defaultRecipeOptions = { time:'', difficulty:'', diet:'', expiry:false, sort:'expiry' };
let recipeOptions = {...defaultRecipeOptions};
const diets = {
  ratatouille:['Vegan','Vegetarian','Gluten-free'],
  'spinach-rice':['Vegan','Vegetarian','Gluten-free'],
  omelette:['Vegetarian','Gluten-free'],
  'chicken-fajita-bowl':['Gluten-free'],
  'pumpkin-soup':['Vegetarian','Gluten-free'],
  'chickpea-curry':['Vegan','Vegetarian','Gluten-free']
};

function matchingStock(ingredient) {
  return state.products.filter(item => stockKey(item.name) === stockKey(ingredient.name) && expiryDays(item) >= 0);
}

function expiryScore(recipe) {
  return recipe.ingredients.filter(item => matchingStock(item).some(expiring)).length;
}

function getFilteredRecipes(options = recipeOptions) {
  const query = key(recipeQuery);
  return recipes.filter(recipe =>
    (!query || [recipe.name, ...recipe.ingredients.map(item => item.name)].some(name => key(name).includes(query))) &&
    (!quickFilters.has('available') || !getMissingIngredients(recipe).length) &&
    (!quickFilters.has('quick') || recipe.time <= 30) &&
    (!options.time || recipe.time <= Number(options.time)) &&
    (!options.difficulty || recipe.difficulty === options.difficulty) &&
    (!options.diet || diets[recipe.id]?.includes(options.diet)) &&
    (!options.expiry || expiryScore(recipe) > 0) &&
    (!quickFilters.has('saved') || state.savedRecipes.has(recipe.id))
  ).sort((a,b) => {
    if (options.sort === 'time') return a.time - b.time;
    if (options.sort === 'stock') return getMissingIngredients(a).length - getMissingIngredients(b).length;
    return expiryScore(b) - expiryScore(a);
  });
}

function openRecipeFilterOverlay() {
  openModal(`<div class="modal-handle"></div><h2>Recipe filters</h2><form class="form-grid" id="recipeFilters">
    <label class="field">Maximum time<select name="time"><option value="">Any time</option><option value="30">30 min</option><option value="45">45 min</option><option value="60">60 min</option></select></label>
    <label class="field">Difficulty<select name="difficulty"><option value="">Any difficulty</option><option>Easy</option><option>Medium</option></select></label>
    <label class="field">Diet<select name="diet"><option value="">Any diet</option><option>Vegetarian</option><option>Vegan</option><option>Gluten-free</option></select></label>
    <label><input type="checkbox" name="expiry"> Uses ingredients expiring soon</label>
    <label class="field">Sort by<select name="sort"><option value="expiry">Expiring ingredients</option><option value="time">Shortest time</option><option value="stock">Fewest missing ingredients</option></select></label>
    <button class="primary" id="applyRecipeFilters">Apply filters</button>
    <button class="secondary" id="clearRecipeFilters" type="button">Clear all filters</button>
  </form>`);
  const form = document.querySelector('#recipeFilters');
  for (const [name,value] of Object.entries(recipeOptions)) {
    if (name === 'expiry') form.elements[name].checked = value;
    else form.elements[name].value = value;
  }
  const readOptions = () => ({...Object.fromEntries(new FormData(form)), expiry:form.elements.expiry.checked});
  const updateCount = () => {
    const count = getFilteredRecipes(readOptions()).length;
    document.querySelector('#applyRecipeFilters').textContent = `Show ${count} ${count === 1 ? 'recipe' : 'recipes'}`;
  };
  form.onchange = updateCount;
  updateCount();
  form.onsubmit = event => {
    event.preventDefault();
    recipeOptions = readOptions();
    closeModal();
    renderRecipes();
  };
  document.querySelector('#clearRecipeFilters').onclick = () => {
    recipeOptions = {...defaultRecipeOptions};
    quickFilters.clear();
    closeModal();
    renderRecipes();
  };
}

function renderRecipes() {
  const count = ['time','difficulty','diet','expiry'].filter(filter => recipeOptions[filter]).length;
  screen.innerHTML = `
    <h1>Find a recipe</h1><p class="subtitle">Find recipes by name or ingredient.</p>
    <div class="search-row"><div class="search-wrap"><input class="search" id="recipeSearch" value="${escapeHtml(recipeQuery)}" placeholder="Search recipes or ingredients…" aria-label="Search recipes or ingredients"></div>
      <button class="secondary" id="clearRecipeSearch" type="button">Clear</button></div>
    <div class="toolbar">
      ${[['available','I have everything'],['quick','30 min or less'],['saved','Saved']].map(([value,label]) =>
        `<button class="chip ${quickFilters.has(value) ? 'active' : ''}" aria-pressed="${quickFilters.has(value)}" data-recipe-filter="${value}">${label}</button>`).join('')}
      <button class="chip ${count ? 'active' : ''}" id="openRecipeFilters">Filters${count ? ` (${count})` : ''}</button>
    </div>
    <p class="results-count" id="recipeCount" aria-live="polite"></p>
    <div class="recipe-list" id="recipeResults"></div>`;
  const input = document.querySelector('#recipeSearch');
  const clear = document.querySelector('#clearRecipeSearch');
  const update = () => {
    recipeQuery = input.value;
    clear.hidden = !recipeQuery;
    updateRecipeResults();
  };
  input.oninput = update;
  clear.onclick = () => { input.value = ''; update(); input.focus(); };
  document.querySelectorAll('[data-recipe-filter]').forEach(button => button.onclick = () => {
    const filter = button.dataset.recipeFilter;
    if (quickFilters.has(filter)) quickFilters.delete(filter);
    else quickFilters.add(filter);
    renderRecipes();
    document.querySelector(`[data-recipe-filter="${filter}"]`).focus();
  });
  document.querySelector('#openRecipeFilters').onclick = openRecipeFilterOverlay;
  update();
}

function updateRecipeResults() {
  const list = getFilteredRecipes();
  const order = {expiry:'Expiring ingredients first', time:'Shortest time first', stock:'Fewest missing ingredients first'};
  document.querySelector('#recipeCount').textContent = `${list.length} recipes · ${order[recipeOptions.sort]}`;
  document.querySelector('#recipeResults').innerHTML = list.length ? list.map(recipeCard).join('') :
    `<div class="empty-state">No recipes match your search and filters. ${recipeQuery ? '<button class="text-button" id="emptyClearSearch">Clear search</button>' : 'Try adjusting your filters.'}</div>`;
  document.querySelectorAll('[data-recipe]').forEach(card => {
    card.onclick = () => openRecipe(card.dataset.recipe);
    card.onkeydown = event => {
      if (['Enter',' '].includes(event.key)) { event.preventDefault(); card.click(); }
    };
  });
  const clear = document.querySelector('#emptyClearSearch');
  if (clear) clear.onclick = () => document.querySelector('#clearRecipeSearch').click();
}

function recipeBadge(recipe) {
  const missing = getMissingIngredients(recipe).length;
  return `<span class="status-chip ${missing ? 'missing' : ''}">${missing ? `${missing} missing` : '✓ You have everything'}</span>`;
}

function recipeCard(r) {
  const missingCount = getMissingIngredients(r).length;
  const catalogOnly = Boolean(r.catalogOnly);
  const availabilityLabel = missingCount ? `${missingCount} missing · ${catalogOnly ? 'more ingredients needed' : 'review ingredients'}` : 'You have everything';
  return `<article class="card recipe-card ${catalogOnly ? 'is-locked' : ''}" data-recipe="${r.id}" tabindex="0" role="button" aria-label="View ${escapeHtml(r.name)} recipe details${catalogOnly ? ', cooking guide coming soon' : ''}">
    ${renderRecipeArt(r)}
    <div class="recipe-copy"><h3>${escapeHtml(r.name)}</h3>
      <div class="meta-row"><span class="recipe-meta-pill recipe-time-pill">◷ ${r.time} min</span><span class="recipe-meta-pill difficulty-${String(r.difficulty).toLowerCase()}">◇ ${escapeHtml(r.difficulty)}</span></div>
      <span class="status-chip ${missingCount ? 'missing' : ''}">${missingCount ? '!' : '✓'} ${availabilityLabel}</span>
      ${catalogOnly ? '<span class="catalog-coming-soon">Preview available · guide coming soon</span>' : ''}
    </div>
  </article>`;
}

function getMissingIngredients(recipe) {
  return recipe.ingredients.filter(item => !ingredientAvailable(item));
}

function scaledQuantity(text) {
  const parsed = parseShoppingQuantity(text);
  if (!parsed) return text;
  return quantityText(parsed.amount * servings / 2, parsed.unit.replace(/^(clove|cup|bag|bunch|unit)s$/, '$1'));
}

function ingredientAvailable(ingredient) {
  const stock = matchingStock(ingredient);
  if (!stock.length) return false;
  const needed = parseShoppingQuantity(scaledQuantity(ingredient.quantity));
  if (!needed) return true;
  const unit = stockUnit(needed.unit);
  const compatible = stock.filter(item => stockUnit(item.unit) === unit);
  return compatible.length > 0 && compatible.reduce((total,item) => total + comparableAmount(item.amount,item.unit),0) >= comparableAmount(needed.amount,needed.unit);
}

function stockUnit(unit) {
  unit = unit.replace(/^(small|medium|large) /, '');
  if (['','medium','small','large','unit','units'].includes(unit)) return 'unit';
  if (['g','kg'].includes(unit)) return 'g';
  if (['ml','litre','litres','tbsp','tsp'].includes(unit)) return 'ml';
  return unit.replace(/^(clove|cup|bag|bunch|pack|tin|jar)s$/, '$1');
}

function comparableAmount(amount, unit) {
  return amount * ({kg:1000, litre:1000, litres:1000, tbsp:15, tsp:5}[unit] || 1);
}

function openRecipe(id) { servings = 2; activeRecipe = recipes.find(r => r.id === id); if (activeRecipe) go('recipe-detail'); }

function renderRecipeDetail() {
  const r = activeRecipe || recipes[0];
  activeRecipe = r;
  const ingredients = r.ingredients.map(item => ({...item, available:ingredientAvailable(item)}));
  const missingIngredients = getMissingIngredients(r);
  const missingCount = missingIngredients.length;
  const hasMissing = missingCount > 0;
  const hasGuide = Boolean(cookingGuides[r.id]);
  const difficultyClass = `difficulty-${String(r.difficulty).toLowerCase()}`;

  screen.innerHTML = `
    <div class="hero-card">
      ${renderRecipeArt(r)}
    </div>
    <div class="detail-body">
      <p class="eyebrow">Recipe preview</p>
      <h1>${escapeHtml(r.name)}</h1>
      <p class="recipe-description">${escapeHtml(r.description.split(/(?<=[.!?]) /)[0])}</p>
      <details class="recipe-more"><summary>Read more</summary><p>${escapeHtml(r.description.split(/(?<=[.!?]) /).slice(1).join(' '))}</p></details>
      <div class="meta-row recipe-meta-row" aria-label="Recipe details">
        <span class="recipe-meta-pill recipe-time-pill">◷ ${r.time} min</span>
        <span class="recipe-meta-pill ${difficultyClass}">◇ ${escapeHtml(r.difficulty)} difficulty</span>
        <label class="servings-field">Servings <select id="recipeServings">${[1,2,3,4,5,6].map(value => `<option ${value === servings ? 'selected' : ''}>${value}</option>`).join('')}</select></label>
      </div>
      <div class="availability-banner ${hasMissing ? 'is-missing' : 'is-available'}" role="status">
        ${hasMissing
          ? `! You are missing ${missingCount} ${missingCount === 1 ? 'ingredient' : 'ingredients'}. Review ${missingCount === 1 ? 'it' : 'them'} below before cooking.`
          : '✓ You have every required ingredient in your inventory.'}
      </div>
      <div class="section-heading">
        <h2>Ingredients</h2>
        <span class="status-chip ${hasMissing ? 'missing' : ''}">${hasMissing ? `${missingCount} missing` : 'All available'}</span>
      </div>
      <div class="ingredient-list" role="list" aria-label="Recipe ingredients">
        ${ingredients.map(item => `
          <div class="ingredient-row ${item.available ? 'is-available' : 'is-missing'}" role="listitem">
            <span class="ingredient-icon" aria-hidden="true">${item.icon}</span>
            <span class="ingredient-name">${escapeHtml(item.name)}</span>
            <strong class="ingredient-quantity">${escapeHtml(scaledQuantity(item.quantity))}</strong>
            <span class="ingredient-state ${item.available ? 'available' : 'missing'}" aria-label="${item.available ? 'Available' : 'Missing'}">${item.available ? '✓' : '!'}</span>
          </div>`).join('')}
      </div>
      <div class="detail-actions">
        <button class="secondary" id="shoppingFromRecipe">${hasMissing ? 'Add missing ' + (missingCount === 1 ? 'item' : 'items') + ' to shopping list' : (state.savedRecipes.has(r.id) ? 'Unsave recipe' : 'Save recipe')}</button>
        ${hasMissing ? `<button class="secondary" id="saveRecipe">${state.savedRecipes.has(r.id) ? 'Unsave recipe' : 'Save recipe'}</button>` : ''}
        ${hasGuide
          ? '<button class="primary" id="startCooking">Start cooking →</button>'
          : '<button class="primary" id="startCooking" disabled>Guide coming soon</button>'}
      </div>
      <p class="guide-availability-note">${hasGuide ? 'A guided cooking sequence is available for this recipe.' : 'You can explore the full recipe and ingredient list. Its guided cooking sequence is coming soon.'}</p>
    </div>`;

  const servingsSelect = document.querySelector('#recipeServings');
  servingsSelect.onchange = () => {
    servings = Number(servingsSelect.value);
    renderRecipeDetail();
    document.querySelector('#recipeServings').focus();
  };
  const save = () => {
    const saved = state.savedRecipes.has(r.id);
    if (saved) state.savedRecipes.delete(r.id);
    else state.savedRecipes.add(r.id);
    renderRecipeDetail();
    document.querySelector(hasMissing ? '#saveRecipe' : '#shoppingFromRecipe').focus();
    showToast(saved ? 'Recipe removed from Saved.' : 'Recipe added to Saved.');
  };
  const saveButton = document.querySelector('#saveRecipe');
  if (saveButton) saveButton.onclick = save;
  document.querySelector('#shoppingFromRecipe').onclick = () => {
    if (!hasMissing) { save(); return; }
    const items = missingIngredients.map(item => ({name:item.name, ...purchaseQuantity(item)}));
    reviewShoppingItems(items);
  };

  document.querySelector('#startCooking').onclick = () => {
    if (!hasGuide) return;
    activeRecipe = r;
    if (hasMissing) {
      go('missing-ingredients', false);
      return;
    }
    beginCooking();
  };
}

const substituteOptions = {
  cheese: ['Parmesan', 'Feta', 'Nutritional yeast'],
  'fresh basil': ['Fresh parsley', 'Fresh oregano', 'Baby spinach']
};

function getSubstituteOptions(ingredient) {
  return substituteOptions[key(ingredient.name)] || [];
}

function renderMissingIngredients() {
  const recipe = activeRecipe || recipes[0];
  const missing = getMissingIngredients(recipe);
  screen.innerHTML = `
    <div class="missing-ingredients-screen">
      <p class="eyebrow">Before you start cooking</p>
      <h1>One more check</h1>
      <p class="subtitle">${escapeHtml(recipe.name)} is missing ${missing.length} ${missing.length === 1 ? 'ingredient' : 'ingredients'}. Choose how you'd like to continue.</p>
      <div class="missing-screen-list">
        ${missing.map((item, index) => `
          <div class="missing-screen-row">
            <span class="ingredient-icon" aria-hidden="true">${item.icon}</span>
            <div class="missing-screen-item-copy"><strong>${escapeHtml(item.name)}</strong><small>Needed: ${escapeHtml(scaledQuantity(item.quantity))}</small></div>
            <span class="missing-screen-badge">Missing</span>
            <label class="substitute-field" for="substitute-${index}">
              <span>Replace with</span>
              <select id="substitute-${index}" data-substitute-index="${index}">
                <option value="">${getSubstituteOptions(item).length ? 'Choose a substitute…' : 'No substitute available'}</option>
                ${getSubstituteOptions(item).map(option => `<option value="${escapeHtml(option)}">${escapeHtml(option)}</option>`).join('')}
              </select>
            </label>
          </div>`).join('')}
      </div>
      <p class="substitute-help">Substitutions are recorded for this demo.</p>
      <div class="missing-screen-actions">
        <button class="secondary" id="cancelMissing">Cancel</button>
        <button class="secondary" id="cookWithout">Cook without</button>
        <button class="primary" id="replaceAndCook" ${missing.some(item => !getSubstituteOptions(item).length) ? 'disabled' : ''}>Replace &amp; cook</button>
      </div>
    </div>`;

  document.querySelector('#cancelMissing').onclick = () => go('recipe-detail', false);
  document.querySelector('#cookWithout').onclick = beginCooking;
  document.querySelector('#replaceAndCook').onclick = () => {
    const selections = {};
    let incomplete = false;
    missing.forEach((item, index) => {
      const select = document.querySelector(`#substitute-${index}`);
      const choice = select ? select.value : '';
      if (!choice && getSubstituteOptions(item).length) incomplete = true;
      else if (choice) selections[item.name] = choice;
    });
    if (incomplete) {
      showToast('Choose a substitute for each missing ingredient, or use Cook without.');
      return;
    }
    state.recipeSubstitutions[recipe.id] = selections;
    const summary = Object.entries(selections).map(([from, to]) => `${to} for ${from}`).join(', ');
    showToast(`Using ${summary}.`);
    beginCooking();
  };
}

function beginCooking() {
  cookStep = 0;
  stepReadOnce = false;
  stopTimer();
  stopVoiceControl();
  go('cooking', false);
}

function getActiveCookingSteps() {
  const recipe = activeRecipe || recipes[0];
  return cookingGuides[recipe.id] || cookingGuides.ratatouille;
}

function prepareCurrentStepTimer(step) {
  if (step && step.timer) {
    if (timerStepIndex !== cookStep) {
      clearInterval(timerInterval);
      timerInterval = null;
      timerStepIndex = cookStep;
      timerSeconds = step.timer * 60;
      timerStatus = 'idle';
    }
  }
}

function timerControlsMarkup() {
  if (timerStatus === 'done' || timerStatus === 'skipped') {
    return `<button class="timer-action timer-start" id="restartTimer">Restart timer</button>`;
  }
  const primary = timerStatus === 'idle'
    ? '<button class="timer-action timer-start" id="startTimer">START</button>'
    : timerStatus === 'running'
      ? '<button class="timer-action timer-pause" id="pauseTimer">PAUSE</button>'
      : '<button class="timer-action timer-start" id="resumeTimer">RESUME</button>';
  return `${primary}<button class="timer-action timer-skip" id="skipTimer">Skip timer…</button>`;
}

function microphoneIconMarkup(isMuted) {
  return `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="9" y="2" width="6" height="12" rx="3" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M5 10v2a7 7 0 0 0 14 0v-2M12 19v3M8 22h8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>${isMuted ? '<path d="M3 3 21 21" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>' : ''}</svg>`;
}

function renderCooking() {
  clearTimeout(window.videoDemoTimer);
  const recipe = activeRecipe || recipes[0];
  activeRecipe = recipe;
  const steps = getActiveCookingSteps();
  if (cookStep >= steps.length) {
    renderCompletion();
    return;
  }

  const step = steps[cookStep];
  prepareCurrentStepTimer(step);
  const timerStep = timerStepIndex !== null ? steps[timerStepIndex] : null;
  const pct = ((cookStep + 1) / steps.length) * 100;
  const voiceLabel = voiceEnabled ? 'Turn voice commands off' : 'Turn voice commands on';

  screen.innerHTML = `
    <div class="cook-screen">
      <header class="cook-top">
        <div class="cook-heading-line">
          <span class="eyebrow">GUIDED COOKING · ${escapeHtml(recipe.name)}</span>
          <span class="cook-step-counter">STEP ${cookStep + 1} / ${steps.length}</span>
        </div>
        <div class="progress-track" aria-label="Cooking progress">
          <div class="progress-fill" style="width:${pct}%"></div>
        </div>
      </header>

      <section class="cook-video-placeholder" aria-label="Step demonstration">
        <div class="cook-video-frame${step.gif ? ' has-gif' : ''}">
          ${step.gif ? `<img class="cook-video-gif" src="${escapeHtml(step.gif)}" data-gif-src="${escapeHtml(step.gif)}" alt="${escapeHtml(step.title)} demonstration" hidden onerror="this.hidden=true;this.dataset.failed='true'">` : ''}
          <button class="play-button" id="playDemo" type="button" aria-label="Play ${escapeHtml(step.title)} demonstration" aria-pressed="false">${mediaIcon(false)}</button>
        </div>
        <div class="cook-video-copy">
          <strong>${escapeHtml(step.media || `${step.title} demonstration`)}</strong>
        </div>
      </section>

      <main class="cook-main">
        <div class="cook-rat-wrap">
          <img class="cook-rat-logo" src="RatChef_Mascot.png" alt="RatChef, your cooking guide" onerror="this.hidden=true;this.nextElementSibling.hidden=false">
          <span class="cook-rat-fallback" hidden aria-hidden="true">🐀👨‍🍳</span>
          <span class="cook-rat-caption">RatChef</span>
        </div>

        <div class="cook-instructions">
          <section class="cook-speech-bubble" aria-live="polite">
            <p class="cook-speaker-label">RatChef says</p>
            <h1>${escapeHtml(step.title)}</h1>
            <p class="cook-step-description">${escapeHtml(step.text)}</p>
          </section>
          ${timerStep ? `
            <section class="cook-timer-panel" aria-label="Step timer">
              <div class="timer-panel-heading">
                <span class="timer-panel-icon">⏱</span>
                <span>${escapeHtml(timerStep.timerLabel || 'Step timer')}</span>
                <strong class="timer-status-text" id="timerStatusText">${timerStatus === 'idle' ? 'READY' : timerStatus === 'running' ? 'RUNNING' : timerStatus === 'paused' ? 'PAUSED' : timerStatus === 'done' ? 'COMPLETE' : 'SKIPPED'}</strong>
              </div>
              <div class="timer-panel-bottom">
                <strong class="timer-clock" id="largeTimer">${formatTime(timerSeconds)}</strong>
                <div class="timer-actions">${timerControlsMarkup()}</div>
              </div>
            </section>` : ''}
        </div>
      </main>

      <footer class="cook-bottom">
        <div class="cook-controls">
          <button class="secondary cook-control-button" id="previousStep" ${cookStep === 0 ? 'disabled' : ''}>← Previous</button>
          <button class="secondary cook-control-button" id="repeatStep">↻ Repeat</button>
          <button class="primary cook-next-button" id="nextStep">${cookStep === steps.length - 1 ? 'Finish →' : 'Next →'}</button>
        </div>
        <div class="voice-help-row">
          <button class="mic-toggle ${voiceEnabled ? 'is-on is-listening' : ''}" id="voiceControl" type="button" aria-label="${voiceLabel}" aria-pressed="${voiceEnabled}">${microphoneIconMarkup(!voiceEnabled)} ${voiceEnabled ? 'Listening' : 'Microphone off'}</button>
          <button class="text-button" id="voiceHelp" type="button">Voice commands</button>
          <small>Try “RatChef, next”.</small>
        </div>
        ${voiceEnabled ? `
          <div class="voice-status-bar" aria-live="polite">
            <div style="display:flex;align-items:center;gap:6px;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">
              <span class="voice-status-dot"></span>
              <span id="voiceHeardStatus">${lastVoiceTranscript ? `Heard: “${escapeHtml(lastVoiceTranscript)}”` : (stepReadOnce ? 'Listening… say “RatChef, next”' : 'Listening… say “RatChef, read step”')}</span>
            </div>
            <button type="button" class="voice-sim-link" id="openVoiceSim" aria-label="Open voice command simulator">Simulate 💬</button>
          </div>` : ''}
      </footer>
    </div>`;

  document.querySelector('#previousStep').onclick = () => {
    if (cookStep > 0) {
      moveCookingStep(-1);
    }
  };
  document.querySelector('#nextStep').onclick = () => moveCookingStep(1);
  document.querySelector('#repeatStep').onclick = () => {
    stepReadOnce = true;
    showToast(`RatChef says: ${step.text}`);
    speakRatChef(step.text);
  };
  document.querySelector('#voiceControl').onclick = toggleVoiceControl;
  document.querySelector('#voiceHelp').onclick = showVoiceChoices;
  if (document.querySelector('#openVoiceSim')) {
    document.querySelector('#openVoiceSim').onclick = showVoiceChoices;
  }
  document.querySelector('#playDemo').onclick = () => toggleVideoDemo();

  const startButton = document.querySelector('#startTimer');
  const pauseButton = document.querySelector('#pauseTimer');
  const resumeButton = document.querySelector('#resumeTimer');
  const skipButton = document.querySelector('#skipTimer');
  if (startButton) startButton.onclick = startCurrentTimer;
  if (pauseButton) pauseButton.onclick = () => { pauseTimer(); };
  if (resumeButton) resumeButton.onclick = startCurrentTimer;
  if (skipButton) skipButton.onclick = confirmSkipTimer;
  const restartButton = document.querySelector('#restartTimer');
  if (restartButton) restartButton.onclick = restartCurrentTimer;
}

function moveCookingStep(direction) {
  const steps = getActiveCookingSteps();
  const nextStepIndex = cookStep + direction;

  if (nextStepIndex < 0) return false;

  if (nextStepIndex >= steps.length) {
    cookStep = steps.length;
    stepReadOnce = false;
    renderCooking();
    speakRatChef('Recipe complete! Well done.');
    return false;
  }

  cookStep = nextStepIndex;
  stepReadOnce = true;
  renderCooking();

  const step = steps[cookStep];
  speakRatChef(`${step.title}. ${step.text}`);

  if (step.hasVideo !== false || step.gif) toggleVideoDemo('play');
  return true;
}

function renderCompletion() {
  const recipe = activeRecipe || recipes[0];
  stopVoiceControl();
  stopTimer();
  screen.innerHTML = `
    <div class="cook-screen cook-completion-screen">
      <div class="completion-card">
        <img class="completion-rat" src="RatChef_Mascot.png" alt="RatChef">
        <p class="eyebrow">RECIPE COMPLETE</p>
        <h1>${escapeHtml(recipe.name)} is ready.</h1>
        <p class="subtitle">Bon appétit! Your dish is ready to serve.</p>
        <button class="secondary" id="updateCookedInventory">Review inventory used</button>
        <button class="primary" id="finishRecipe">Done — return home</button>
      </div>
    </div>`;
  document.querySelector('#updateCookedInventory').onclick = () => reviewCookedInventory(recipe);
  document.querySelector('#finishRecipe').onclick = () => {
    stopTimer();
    go('home');

  };
}

function reviewCookedInventory(recipe) {
  const candidates = recipe.ingredients.flatMap(ingredient => {
    const needed = parseShoppingQuantity(scaledQuantity(ingredient.quantity));
    return matchingStock(ingredient).map(product => {
      const convertible = needed && stockUnit(needed.unit) === stockUnit(product.unit);
      const proposed = convertible ? comparableAmount(needed.amount, needed.unit) / comparableAmount(1, product.unit) : 0;
      return {product, proposed};
    });
  });
  const remaining = new Map();
  openModal(`<h2>Update inventory</h2><p class="subtitle">Review what you used. Zero leaves a batch unchanged.</p>
    ${candidates.length ? `<form class="form-grid" id="usedStock">${candidates.map(({product, proposed}) => {
      const ingredient = stockKey(product.name);
      const factor = comparableAmount(1, product.unit);
      const left = remaining.get(ingredient) ?? proposed * factor;
      const used = proposed > 0 ? Math.min(product.amount, left / factor) : 0;
      if (proposed > 0) remaining.set(ingredient, Math.max(0, left - used * factor));
      return `<label class="field">${escapeHtml(product.name)} · ${quantityText(product.amount,product.unit)} in stock${product.expiry ? ` · ${product.expiry}` : ''}
        <input type="number" name="${product.id}" min="0" max="${product.amount}" step="any" required value="${Math.round(used * 1000) / 1000}"></label>`;
    }).join('')}<button class="primary">Confirm inventory update</button></form>` : '<p>No matching products are in your inventory.</p>'}`);
  const form = document.querySelector('#usedStock');
  if (!form) return;
  protectForm(form);
  form.onsubmit = event => {
    event.preventDefault();
    for (const [id, used] of new FormData(form)) {
      const item = state.products.find(product => product.id === Number(id));
      item.amount = Math.round((item.amount - Number(used)) * 1000) / 1000;
    }
    state.products = state.products.filter(item => item.amount > 0);
    closeModal();
    document.querySelector('#updateCookedInventory').disabled = true;
    showToast('Inventory updated.');
  };
}

function mediaIcon(paused) {
  return `<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${paused ? '<path d="M7 5h4v14H7zM14 5h4v14h-4z"/>' : '<path d="m8 5 12 7-12 7z"/>'}</svg>`;
}

function toggleVideoDemo(action = 'toggle') {
  const button = document.querySelector('#playDemo');
  const frame = document.querySelector('.cook-video-frame');
  if (!button || !frame) return;

  const steps = getActiveCookingSteps();
  const currentStep = steps[cookStep];
  if (currentStep && currentStep.hasVideo === false && !currentStep.gif) {
    showToast('No demonstration for this step.');
    return;
  }

  const gifImage = frame.querySelector('.cook-video-gif');
  const gif = gifImage && gifImage.dataset.failed !== 'true' ? gifImage : null;
  const gifSource = gif?.dataset.gifSrc;
  const isPlaying = button.getAttribute('aria-pressed') === 'true';

  const showPlayingState = () => {
    button.setAttribute('aria-pressed', 'true');
    button.innerHTML = mediaIcon(true);
    button.setAttribute('aria-label', 'Pause demonstration');
    frame.classList.add('is-playing');
  };

  const showPausedState = () => {
    button.setAttribute('aria-pressed', 'false');
    button.innerHTML = mediaIcon(false);
    button.setAttribute('aria-label', 'Play demonstration');
    frame.classList.remove('is-playing');
  };

  const startPlaceholderPlaybackTimer = () => {
    clearTimeout(window.videoDemoTimer);
    if (gif) return;
    window.videoDemoTimer = setTimeout(() => {
      const currentButton = document.querySelector('#playDemo');
      if (currentButton && currentButton.getAttribute('aria-pressed') === 'true') {
        showPausedState();
      }
    }, 2800);
  };

  if (action === 'pause') {
    if (!isPlaying) {
      showToast('No demonstration is currently playing.');
      return;
    }
    clearTimeout(window.videoDemoTimer);
    showPausedState();
    if (gif) {
      gif.hidden = true;
      gif.dataset.wasPaused = 'true';
    }
    showToast('Demonstration paused.');
    return;
  }

  if (action === 'restart') {
    clearTimeout(window.videoDemoTimer);
    frame.classList.remove('is-playing');
    void frame.offsetWidth;
    if (gif && gifSource) {
      gif.hidden = false;
      delete gif.dataset.wasPaused;

      gif.removeAttribute('src');
      gif.src = gifSource;
    }
    showPlayingState();
    showToast('Restarting demonstration.');
    startPlaceholderPlaybackTimer();
    return;
  }

  if (action === 'play') {
    if (isPlaying) return;
    if (gif && gifSource) {
      gif.hidden = false;

      if (gif.dataset.wasPaused === 'true' || !gif.getAttribute('src')) {
        delete gif.dataset.wasPaused;
        gif.removeAttribute('src');
        gif.src = gifSource;
      }
    }
    showPlayingState();
    showToast(gif ? 'Demonstration playing.' : 'Demonstration playing (placeholder).');
    startPlaceholderPlaybackTimer();
    return;
  }

  if (isPlaying) toggleVideoDemo('pause');
  else toggleVideoDemo('play');
}

function speakRatChef(text) {
  if (ratChefVoiceMuted || !('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    utterance.rate = 1.0;
    utterance.pitch = 1.05;
    window.speechSynthesis.speak(utterance);
  } catch (_) { }
}

function toggleVoiceControl() {
  if (voiceEnabled) {
    stopVoiceControl();
    renderCooking();
    showToast('Voice commands turned off.');
    return;
  }

  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

  if (!SpeechRecognition) {
    voiceEnabled = false;
    renderCooking();
    showToast('Live speech recognition is not supported in this browser. Opening simulator.');
    showVoiceChoices();
    return;
  }

  voiceEnabled = true;
  lastVoiceTranscript = '';

  try {
    const recognition = new SpeechRecognition();
    voiceRecognition = recognition;
    recognition.lang = 'en-US';
    recognition.interimResults = false;
    recognition.continuous = true;
    recognition.maxAlternatives = 1;

    recognition.onresult = event => {
      for (let i = event.resultIndex; i < event.results.length; i++) {
        if (event.results[i].isFinal) {
          const phrase = event.results[i][0].transcript;
          handleVoice(phrase, true);
        }
      }
    };

    recognition.onerror = event => {
      if (event.error === 'no-speech' || event.error === 'aborted') {
        return;
      }
      if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
        stopVoiceControl();
        renderCooking();
        showToast('Microphone access not allowed. Web Speech requires HTTPS or localhost.');
        showVoiceChoices();
      }
    };

    recognition.onend = () => {
      if (voiceEnabled && route === 'cooking' && voiceRecognition === recognition) {
        clearTimeout(voiceRestartTimeout);
        voiceRestartTimeout = setTimeout(() => {
          if (voiceEnabled && route === 'cooking' && voiceRecognition === recognition) {
            try {
              recognition.start();
            } catch (_) {
              /* Browser may still be cycling */
            }
          }
        }, 300);
      }
    };

    recognition.start();
    renderCooking();
    showToast('🎙 Voice commands listening! Say “RatChef, next”.');
    speakRatChef('Listening for commands.');
  } catch (error) {
    stopVoiceControl();
    renderCooking();
    showToast('Could not start microphone. Opening command simulator.');
    showVoiceChoices();
  }
}

function stopVoiceControl() {
  voiceEnabled = false;
  clearTimeout(voiceRestartTimeout);
  voiceRestartTimeout = null;
  if (voiceRecognition) {
    const recognition = voiceRecognition;
    voiceRecognition = null;
    recognition.onend = null;
    recognition.onerror = null;
    try { recognition.stop(); } catch (_) { }
  }
  if ('speechSynthesis' in window) {
    try { window.speechSynthesis.cancel(); } catch (_) { }
  }
}

function showVoiceChoices() {
  const steps = getActiveCookingSteps();
  const stepHasTimer = timerStepIndex !== null;

  const choices = [
    stepReadOnce
      ? { label: 'Repeat instructions', cmd: 'repeat' }
      : { label: 'Read step', cmd: 'read step' },
    { label: 'Start demonstration', cmd: 'play video' },
    { label: 'Restart video', cmd: 'restart video' },
    { label: 'Pause video', cmd: 'pause video' },
    { label: 'Next step', cmd: 'next' },
    { label: 'Previous step', cmd: 'previous' }
  ];

  if (stepHasTimer) {
    choices.push(
      { label: 'Start timer', cmd: 'start timer' },
      { label: 'Pause timer', cmd: 'pause timer' },
      { label: 'Time remaining', cmd: 'time remaining' },
      { label: 'Restart timer', cmd: 'restart timer' }
    );
  }

  if (stepReadOnce) {
    choices.unshift({ label: 'Read step again', cmd: 'read step' });
  }

  openModal(`
    <div class="modal-handle"></div>
    <p class="eyebrow">VOICE COMMAND SIMULATOR</p>
    <h2>Simulate a voice command</h2>
    <p class="subtitle">Say “RatChef” followed by an exact command. Try the controls below for <strong>Step ${cookStep + 1}</strong> (${stepHasTimer ? 'timer available' : 'no timer on this step'}):</p>
    <div class="form-grid">
      ${choices.map(c => `<button class="secondary voice-choice" data-command="${c.cmd}">“${c.label}”</button>`).join('')}
    </div>
    <form id="customVoiceForm" style="margin-top:14px;display:flex;gap:8px;">
      <input class="search" id="customVoiceInput" placeholder="Or type a spoken phrase..." aria-label="Type a voice command" style="flex:1;">
      <button class="primary" type="submit" style="min-width:75px;">Say it</button>
    </form>
  `);
  document.querySelectorAll('.voice-choice').forEach(button => {
    button.onclick = () => {
      closeModal();
      handleVoice(button.dataset.command);
    };
  });
  const customForm = document.querySelector('#customVoiceForm');
  if (customForm) {
    customForm.onsubmit = e => {
      e.preventDefault();
      const val = document.querySelector('#customVoiceInput')?.value?.trim();
      if (val) {
        closeModal();
        handleVoice(val);
      }
    };
  }
}

function handleVoice(command, live = false) {
  if (route !== 'cooking') return;
  const step = getActiveCookingSteps()[cookStep];
  if (!step) return;
  const raw = String(command || '').trim().toLowerCase().replace(/[.!?]+$/, '');
  if (live && !/^rat\s*chef[ ,:]+/.test(raw)) return;
  const phrase = raw.replace(/^rat\s*chef[ ,:]+/, '');
  const actions = {
    next:() => moveCookingStep(1), 'next step':() => moveCookingStep(1),
    previous:() => moveCookingStep(-1), 'previous step':() => moveCookingStep(-1),
    'read step':() => speakRatChef(step.text), repeat:() => speakRatChef(step.text),
    video:() => toggleVideoDemo(), 'play video':() => toggleVideoDemo('play'),
    'pause video':() => toggleVideoDemo('pause'), 'restart video':() => toggleVideoDemo('restart'),
    'start timer':startCurrentTimer, 'resume timer':startCurrentTimer, 'pause timer':pauseTimer,
    'restart timer':restartCurrentTimer, 'skip timer':confirmSkipTimer,
    'time remaining':() => speakRatChef(`${Math.floor(timerSeconds / 60)} minutes and ${timerSeconds % 60} seconds remaining.`)
  };
  if (!Object.hasOwn(actions, phrase)) {
    if (!live) showToast('Try “Next”, “Read step”, “Play video”, or “Start timer”.');
    return;
  }
  if ((phrase.includes('timer') || phrase === 'time remaining') && timerStepIndex === null) {
    showToast('No timer is available yet.');
    return;
  }
  lastVoiceTranscript = phrase;
  actions[phrase]();
  const status = document.querySelector('#voiceHeardStatus');
  if (status) status.textContent = `Heard: “RatChef, ${phrase}”`;
}

function confirmSkipTimer() {
  openModal('<h2>Skip this timer?</h2><p class="subtitle">The countdown will stop. You can restart it from the full duration.</p><button class="danger" id="confirmSkipTimer">Skip timer</button>', 'Keep timer');
  document.querySelector('#confirmSkipTimer').onclick = () => { closeModal(); skipCurrentTimer(); };
}

function restartCurrentTimer() {
  const step = getActiveCookingSteps()[timerStepIndex];
  if (!step || !['done','skipped'].includes(timerStatus)) return;
  timerStatus = 'idle';
  timerSeconds = step.timer * 60;
  document.querySelector('#timerAlert').hidden = true;
  startCurrentTimer();
}

let timerAudio;

function prepareTimerAudio() {
  const Audio = window.AudioContext || window.webkitAudioContext;
  if (!Audio) return;
  try {
    timerAudio ||= new Audio();
    timerAudio.resume().catch(() => {});
  } catch (_) { /* The visual alert is always available. */ }
}

function announceTimerEnd() {
  const alert = document.querySelector('#timerAlert');
  alert.hidden = false;
  alert.querySelector('span').textContent = 'Cooking timer complete.';
  navigator.vibrate?.([200,100,200]);
  if (timerAudio?.state !== 'running') return;
  const tone = timerAudio.createOscillator();
  const volume = timerAudio.createGain();
  volume.gain.value = 0.12;
  tone.frequency.value = 740;
  tone.connect(volume).connect(timerAudio.destination);
  tone.start();
  tone.stop(timerAudio.currentTime + 0.5);
}

function startCurrentTimer() {
  const steps = getActiveCookingSteps();
  if (timerStepIndex === null) {
    const currentStep = steps[cookStep];
    if (!currentStep || !currentStep.timer) return;
    prepareCurrentStepTimer(currentStep);
  }
  const step = steps[timerStepIndex];
  if (!step || !step.timer || timerStatus === 'done' || timerStatus === 'skipped' || timerStatus === 'running') return;
  if (timerSeconds <= 0) timerSeconds = step.timer * 60;
  prepareTimerAudio();
  timerStatus = 'running';
  const deadline = Date.now() + timerSeconds * 1000;
  clearInterval(timerInterval);
  timerInterval = setInterval(() => {
    timerSeconds = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
    if (timerSeconds === 0) {
      clearInterval(timerInterval);
      timerInterval = null;
      timerStatus = 'done';
      updateTimers();
      renderCooking();
      announceTimerEnd();
    } else {
      updateTimers();
    }
  }, 1000);
  renderCooking();
}

function pauseTimer(shouldRender = true) {
  if (timerStatus !== 'running') return;
  clearInterval(timerInterval);
  timerInterval = null;
  timerStatus = 'paused';
  if (shouldRender && route === 'cooking') renderCooking();
}

function skipCurrentTimer() {
  if (timerStatus === 'done' || timerStatus === 'skipped' || timerStepIndex === null) return;
  clearInterval(timerInterval);
  timerInterval = null;
  timerSeconds = 0;
  timerStatus = 'skipped';
  renderCooking();
  showToast('Timer skipped. Select Next when ready.');
}

function stopTimer() {
  document.querySelector('#timerAlert').hidden = true;
  clearInterval(timerInterval);
  timerInterval = null;
  timerSeconds = 0;
  timerStatus = 'idle';
  timerStepIndex = null;
}

function updateTimers() {
  const clock = document.querySelector('#largeTimer');
  if (clock) clock.textContent = formatTime(timerSeconds);
  const status = document.querySelector('#timerStatusText');
  if (status) status.textContent = timerStatus === 'idle' ? 'READY' : timerStatus === 'running' ? 'RUNNING' : timerStatus === 'paused' ? 'PAUSED' : timerStatus === 'done' ? 'COMPLETE' : 'SKIPPED';
}

function formatTime(seconds) {
  return `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`;
}

function parseShoppingQuantity(value) {
  const match = String(value).trim().match(/^(\d+(?:\.\d+)?|½|¼|¾)\s*(.*)$/);
  if (!match) return null;
  const amount = match[1] === '½' ? 0.5 : match[1] === '¼' ? 0.25 : match[1] === '¾' ? 0.75 : Number(match[1]);
  return { amount, unit: match[2] };
}

const purchasePackages = {
  'Olive oil':'bottle', Garlic:'head', 'Fresh basil':'bunch', 'Fresh herbs':'bunch',
  'Fresh coriander':'bunch', 'Fresh dill':'bunch', 'Vegetable stock':'carton',
  'Coconut milk':'tin', 'Curry paste':'jar', Pasta:'pack', Rice:'pack', 'Arborio rice':'pack',
  Cheese:'pack', Parmesan:'pack', Butter:'pack', Cream:'carton', 'White wine':'bottle',
  Chickpeas:'tin', 'Black beans':'tin', Couscous:'pack', 'Salmon fillet':'pack', 'Chicken breast':'pack'
};

function purchaseQuantity(ingredient) {
  const name = ingredient.name;
  return {amount:1, unit:purchasePackages[name] || 'unit'};
}

function shoppingOverlap(item) {
  return matchingStock(item).length > 0;
}

function reviewShoppingItems(items) {
  const overlaps = items.filter(shoppingOverlap);
  const commit = () => {
    let count = 0;
    for (const item of items) {
      if (state.shopping.some(entry => key(entry.name) === key(item.name))) continue;
      state.shopping.push(item);
      count++;
    }
    closeModal();
    if (route === 'shopping') renderShopping();
    showToast(count ? `Added ${count} ${count === 1 ? 'item' : 'items'} to your shopping list.` : 'Already on your shopping list.');
  };
  if (!overlaps.length) { commit(); return; }
  openModal(`<h2>Already in inventory</h2><p class="subtitle">${overlaps.map(item => escapeHtml(item.name)).join(', ')} is already in your inventory. Add to the shopping list anyway?</p>
    <button class="primary" id="confirmShoppingOverlap">Add anyway</button>`);
  document.querySelector('#confirmShoppingOverlap').onclick = commit;
}

function openShoppingForm(item = {}) {
  openModal(`<h2>Add shopping item</h2><form class="form-grid" id="shoppingForm">
    <label class="field">Product name<input name="name" required maxlength="60" value="${escapeHtml(item.name || '')}"></label>
    ${quantityFields(item.amount, item.unit)}<button class="primary">Add to shopping list</button></form>`);
  const form = document.querySelector('#shoppingForm');
  protectForm(form);
  form.onsubmit = event => {
    event.preventDefault();
    const name = cleanName(form);
    if (!name) return;
    reviewShoppingItems([{name, amount:Number(form.elements.quantity.value), unit:form.elements.unit.value}]);
  };
}

function quantityStep(unit) {
  if (['g','ml'].includes(unit)) return 50;
  if (['kg','litre'].includes(unit)) return 0.1;
  return 1;
}

function quantityLimit(amount) {
  if (amount <= 0.001) return 'Minimum reached. Use Remove to delete this item.';
  if (amount >= 99999) return 'Maximum quantity reached.';
  return '';
}

function renderShopping(focusSelector) {
  screen.innerHTML = `
    <h1>Shopping list</h1><p class="subtitle">Adjust quantities or remove items you no longer need.</p>
    <div class="shopping-list-card">
      ${state.shopping.length ? state.shopping.map((item, index) => {
        return `<div class="shopping-list-row">
          <div class="shopping-item-copy"><strong>${escapeHtml(item.name)}</strong><small data-quantity-label="${index}">${quantityText(item.amount,item.unit)}</small>
          ${shoppingOverlap(item) ? '<small class="stock-warning">Already in inventory</small>' : ''}
          <small class="quantity-limit" aria-live="polite">${quantityLimit(item.amount)}</small></div>
          <div class="shopping-quantity-controls">
            <button type="button" data-quantity-change="-1" data-shopping-index="${index}" aria-label="Decrease ${escapeHtml(item.name)} quantity" ${item.amount <= 0.001 ? 'disabled' : ''}>−</button>
            <input type="number" min="0.001" max="99999" step="any" value="${item.amount}" data-quantity-input="${index}" aria-label="Quantity of ${escapeHtml(item.name)}">
            <button type="button" data-quantity-change="1" data-shopping-index="${index}" aria-label="Increase ${escapeHtml(item.name)} quantity" ${item.amount >= 99999 ? 'disabled' : ''}>+</button>
          </div>
          <button class="shopping-remove-button" type="button" data-remove-shopping="${index}" aria-label="Remove ${escapeHtml(item.name)} from shopping list">×</button>
        </div>`;
      }).join('') : '<div class="shopping-empty">Your shopping list is empty.</div>'}
    </div>
    <button class="secondary" id="addShopping" style="width:100%;margin-top:14px">+ Add another item</button>`;
  document.querySelectorAll('[data-quantity-input]').forEach(input => input.onchange = () => {
    if (!input.value || !input.checkValidity()) { input.reportValidity(); input.value = state.shopping[input.dataset.quantityInput].amount; return; }
    const index = input.dataset.quantityInput;
    state.shopping[index].amount = input.valueAsNumber;
    const row = input.closest('.shopping-list-row');
    const item = state.shopping[index];
    row.querySelector('[data-quantity-label]').textContent = quantityText(item.amount, item.unit);
    row.querySelector('[data-quantity-change="-1"]').disabled = item.amount <= 0.001;
    row.querySelector('[data-quantity-change="1"]').disabled = item.amount >= 99999;
    row.querySelector('.quantity-limit').textContent = quantityLimit(item.amount);
  });
  document.querySelectorAll('[data-quantity-change]').forEach(button => button.onclick = () => {
    const index = Number(button.dataset.shoppingIndex);
    const item = state.shopping[index];
    const next = Math.round((item.amount + Number(button.dataset.quantityChange) * quantityStep(item.unit)) * 1000) / 1000;
    item.amount = Math.max(0.001, Math.min(99999, next));
    renderShopping(`[data-quantity-input="${index}"]`);
  });
  document.querySelectorAll('[data-remove-shopping]').forEach(button => button.onclick = () => {
    const item = state.shopping[Number(button.dataset.removeShopping)];
    openModal(`<h2>Remove ${escapeHtml(item.name)}?</h2><p class="subtitle">This item will be removed from your shopping list.</p>
      <button class="danger" id="confirmShoppingRemoval">Remove item</button>`);
    document.querySelector('#confirmShoppingRemoval').onclick = () => {
      state.shopping = state.shopping.filter(entry => entry !== item);
      closeModal();
      renderShopping('#addShopping');
      showToast(`${item.name} removed from the shopping list.`);
    };
  });
  document.querySelector('#addShopping').onclick = () => openShoppingForm();
  if (focusSelector) document.querySelector(focusSelector)?.focus();
}

function renderOther() {
  screen.innerHTML = `<h1>Help &amp; about</h1><p class="subtitle">An interaction prototype for Sous-Chef Ratchet. No account or backend is required.</p><article class="card info-card"><h2>Complete flows</h2><ul class="scope-list"><li>Add a product by barcode or manual entry</li><li>Sort inventory with filters</li><li>Discover recipes based on inventory and time required</li><li>Review missing ingredients and choose how to proceed</li><li>Follow guided cooking sequences for supported recipes</li><li>Manual start, pause and skip timers during cooking guides</li><li>Adjust shopping quantities or remove list items</li></ul></article><article class="card info-card"><h2>Intentionally limited</h2><ul class="scope-list"><li>Video demonstrations use placeholders by default; optional GIFs can be configured per step in app.js</li><li>Some catalogue recipes (those with too many missing ingredients) have no cooking guide</li><li>Barcode scanning uses a simulation</li><li>Inventory and saved recipes reset when this page is refreshed</li></ul></article><button class="danger" id="resetDemo" style="width:100%">Reset prototype</button>`;
  document.querySelector('#resetDemo').onclick=()=>resetState(true);
}

let modalReturnFocus;

function openModal(html, cancelLabel = 'Cancel') {
  if (!modalLayer.firstElementChild) modalReturnFocus = document.activeElement;
  document.querySelector('#app').inert = true;
  modalLayer.innerHTML = `<div class="modal" role="dialog" aria-modal="true" aria-labelledby="modalHeading">${html}<button class="text-button" id="closeModal" style="width:100%;margin-top:10px">${escapeHtml(cancelLabel)}</button></div>`;
  document.querySelector('#closeModal').onclick = closeModal;
  modalLayer.onclick = event => { if (event.target === modalLayer) closeModal(); };
  const heading = modalLayer.querySelector('h2');
  if (heading) { heading.id = 'modalHeading'; heading.tabIndex = -1; heading.focus(); }
}
function closeModal() {
  modalLayer.innerHTML = '';
  document.querySelector('#app').inert = false;
  modalReturnFocus?.focus();
  modalReturnFocus = null;
}
modalLayer.addEventListener('keydown', event => {
  if (event.key === 'Escape') document.querySelector('#closeModal')?.click();
  if (event.key !== 'Tab') return;
  const controls = [...modalLayer.querySelectorAll('button:not(:disabled), input:not(:disabled), select:not(:disabled)')];
  const first = controls[0], last = controls.at(-1);
  if (event.shiftKey && (document.activeElement === first || document.activeElement.id === 'modalHeading')) {
    event.preventDefault();
    last?.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first?.focus();
  }
});
function showToast(message){ toast.textContent=message;toast.classList.add('show');clearTimeout(window.toastTimer);window.toastTimer=setTimeout(()=>toast.classList.remove('show'),2800); }
function escapeHtml(s){ return String(s).replace(/[&<>'"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[c])); }

document.querySelectorAll('.nav-item').forEach(b=>b.onclick=()=>go(b.dataset.route));
document.querySelector('.brand').onclick=()=>go('home');
document.querySelector('#timerAlert button').onclick = () => { document.querySelector('#timerAlert').hidden = true; };
backButton.onclick=goBack;
resetState();
