const toggleBtn = document.getElementById("darkToggle");

// Toggle Dark & Light
toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  toggleBtn.textContent =
    document.body.classList.contains("dark") ? "☀️" : "🌙";
});

// DOM Elements
const authContainer = document.getElementById('auth-container');
const loginBox = document.getElementById('login-box');
const signupBox = document.getElementById('signup-box');
const showSignup = document.getElementById('show-signup');
const showLogin = document.getElementById('show-login');
const loginLinkBtn = document.querySelector('.login-link');
const loginBtn = document.getElementById('login-btn');
const signupBtn = document.getElementById('signup-btn');

// Show Auth Modal
loginLinkBtn.addEventListener('click', () => {
    authContainer.style.display = 'flex';
    loginBox.style.display = 'block';
    signupBox.style.display = 'none';
});

// Toggle to Signup
showSignup.addEventListener('click', () => {
    loginBox.style.display = 'none';
    signupBox.style.display = 'block';
});

// Toggle to Login
showLogin.addEventListener('click', () => {
    signupBox.style.display = 'none';
    loginBox.style.display = 'block';
});

// Signup Logic (simplified)
signupBtn.addEventListener('click', () => {
    const name = document.getElementById('signup-name').value.trim();
    const email = document.getElementById('signup-email').value.trim();
    const password = document.getElementById('signup-password').value;
    const confirm = document.getElementById('signup-confirm').value;

    if (password !== confirm) {
        alert('Passwords do not match');
        return;
    }

    // Save user to localStorage
    const user = { name, email, password };
    localStorage.setItem('user', JSON.stringify(user));
    alert('Account created! Please login.');
    signupBox.style.display = 'none';
    loginBox.style.display = 'block';
});

// Login Logic
loginBtn.addEventListener('click', () => {
    const email = document.getElementById('login-email').value.trim();
    const password = document.getElementById('login-password').value;

    const storedUser = JSON.parse(localStorage.getItem('user'));
    if (!storedUser || storedUser.email !== email || storedUser.password !== password) {
        alert('Invalid email or password');
        return;
    }

    // Hide auth modal
    authContainer.style.display = 'none';

    // Remove login/signup button from navbar
    loginLinkBtn.style.display = 'none';

    // Optionally: show welcome message or avatar
    console.log(`Welcome ${storedUser.name}`);
});


const userProfile = document.getElementById('user-profile');
const userFirstLetter = document.getElementById('user-firstletter');
const userNameDisplay = document.getElementById('user-name');
const logoutLink = document.getElementById('logout-link');

// Login
loginBtn.addEventListener('click', () => {
    const email = document.getElementById('login-email').value.trim();
    const password = document.getElementById('login-password').value;
    const storedUser = JSON.parse(localStorage.getItem('user'));

    if(!storedUser || storedUser.email !== email || storedUser.password !== password){
        alert('Invalid email or password');
        return;
    }

    // Hide Auth Modal
    document.getElementById('auth-container').style.display = 'none';

    // Hide login button and show user profile
    loginLinkBtn.style.display = 'none';
    userProfile.style.display = 'flex';

    // Set first letter and name
    userFirstLetter.textContent = storedUser.name.charAt(0).toUpperCase();
    userNameDisplay.textContent = storedUser.name;
});

// Logout
logoutLink.addEventListener('click', () => {
    userProfile.style.display = 'none';
    loginLinkBtn.style.display = 'inline-block';
});


// كده انا مسكت الdiv اللى موجود في ال html 
const container = document.getElementById("products");


// كده عملت فيتش للداتا من اللينك ده 
fetch("https://dummyjson.com/products?limit=2000")
  .then(res => res.json())
  .then(data => {
    displayProducts(data.products);
  })
  .catch(err => {
    container.innerHTML = "<p>❌ Failed to load products</p>";
    console.error(error);
  });

//   دى بقي دالة عرض المنتجات 
function displayProducts(products) {
  container.innerHTML = "";

  products.forEach(product => {
    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <img src="${product.thumbnail}" alt="${product.title}">
      <h3>${product.title}</h3>
      <p>${product.description.slice(0, 60)}...</p>
      <div class="price">$${product.price}</div>
      <button class="btn">Add to Cart</button>
    `;

    container.appendChild(card);
  });
}
