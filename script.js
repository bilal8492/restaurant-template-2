// ==========================================
// GLOBAL VARIABLES
// ==========================================

let restaurantData = null;
let allMenuItems = [];
let cart = JSON.parse(localStorage.getItem('restaurantCart')) || [];
let userDeliveryType = localStorage.getItem('deliveryType') || 'dineIn';
let userAddress = localStorage.getItem('userAddress') || '';
let cartPanelOpen = false;

// ==========================================
// FETCH AND LOAD DATA FROM JSON
// ==========================================

async function loadData() {
    try {
        const response = await fetch('data.json');
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        restaurantData = await response.json();
        console.log('Data loaded successfully:', restaurantData);
        
        // Initialize all sections after data is loaded
        initializeRestaurant();
        initializeMenu();
        initializeGallery();
        initializeContact();
        initializeSocialMedia();
        initializeDeliveryOptions();
    } catch (error) {
        console.error('Error loading data:', error);
        alert('Failed to load restaurant data. Please ensure data.json is in the correct location.');
    }
}

// ==========================================
// INITIALIZE RESTAURANT DATA
// ==========================================

function initializeRestaurant() {
    const { name, tagline, heroImage, about } = restaurantData.restaurant;
    
    // Update HTML title
    document.title = name;
    
    // Update navigation logo
    document.getElementById('navLogo').textContent = name;
    
    // Update hero section
    const heroSection = document.getElementById('hero');
    if (heroImage) {
        heroSection.style.backgroundImage = `url('${heroImage}')`;
    }
    document.getElementById('heroTitle').textContent = name;
    document.getElementById('heroTagline').textContent = tagline;
    
    // Update about section
    document.getElementById('aboutDescription').textContent = about;
}

// ==========================================
// INITIALIZE MENU
// ==========================================

function initializeMenu() {
    const { menu } = restaurantData;
    const menuContainer = document.getElementById('menuContainer');
    const categoryButtons = document.getElementById('categoryButtons');
    
    // Clear previous content
    menuContainer.innerHTML = '';
    categoryButtons.innerHTML = '';
    allMenuItems = [];
    
    // Get unique categories
    const categories = menu.map(cat => cat.category);
    
    // Create category buttons
    categories.forEach(category => {
        const btn = document.createElement('button');
        btn.className = 'category-btn';
        btn.setAttribute('data-category', category);
        btn.textContent = category;
        btn.addEventListener('click', () => filterMenu(category));
        categoryButtons.appendChild(btn);
    });
    
    // Collect all menu items
    menu.forEach(categoryObj => {
        categoryObj.items.forEach(item => {
            allMenuItems.push({
                ...item,
                category: categoryObj.category
            });
        });
    });
    
    // Display all menu items initially
    displayMenuItems(allMenuItems);
}

function displayMenuItems(items) {
    const menuContainer = document.getElementById('menuContainer');
    menuContainer.innerHTML = '';
    
    if (items.length === 0) {
        menuContainer.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: #666;">No items found</p>';
        return;
    }
    
    items.forEach((item, index) => {
        const menuItem = document.createElement('div');
        menuItem.className = 'menu-item';
        menuItem.style.animationDelay = `${index * 0.1}s`;
        
        const cartItem = cart.find(c => c.name === item.name);
        const isInCart = !!cartItem;
        const quantity = cartItem ? cartItem.quantity : 0;
        
        menuItem.innerHTML = `
            <div class="menu-item-image">
                <img src="${item.image}" alt="${item.name}" onerror="this.src='https://plus.unsplash.com/premium_photo-1673108852141-e8c3c22a4a22?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Zm9vZHxlbnwwfHwwfHx8MA%3D%3D'">
                ${isInCart ? '<div class="item-in-cart-badge">✓ In Cart</div>' : ''}
            </div>
            <div class="menu-item-content">
                <h4 class="menu-item-name">${item.name}</h4>
                <p class="menu-item-description">${item.description}</p>
                <div class="menu-item-footer">
                    <span class="menu-item-price">${item.price}</span>
                    <div class="menu-item-controls">
                        ${isInCart ? `
                            <div class="quantity-control">
                                <button class="qty-btn qty-minus" data-item="${item.name}">−</button>
                                <span class="qty-display">${quantity}</span>
                                <button class="qty-btn qty-plus" data-item="${item.name}">+</button>
                            </div>
                        ` : `
                            <button class="add-to-cart-btn" data-item="${item.name}">
                                <i class="fas fa-plus"></i> Add
                            </button>
                        `}
                    </div>
                </div>
            </div>
        `;
        
        menuContainer.appendChild(menuItem);
    });
    
    attachMenuItemListeners();
}

function filterMenu(category) {
    // Update active button
    document.querySelectorAll('.category-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelector(`.category-btn[data-category="${category}"]`).classList.add('active');
    
    // Filter and display items
    if (category === 'all') {
        displayMenuItems(allMenuItems);
    } else {
        displayMenuItems(allMenuItems.filter(item => item.category === category));
    }
}

// ==========================================
// SEARCH FUNCTIONALITY
// ==========================================

function setupSearch() {
    const searchInput = document.getElementById('menuSearch');
    if (searchInput) {
        searchInput.addEventListener('keyup', (e) => {
            const query = e.target.value.toLowerCase();
            const filtered = allMenuItems.filter(item =>
                item.name.toLowerCase().includes(query) ||
                item.description.toLowerCase().includes(query)
            );
            displayMenuItems(filtered);
        });
    }
}

// ==========================================
// SHOPPING CART FUNCTIONALITY
// ==========================================

function attachMenuItemListeners() {
    // Add to cart buttons
    document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const itemName = btn.getAttribute('data-item');
            const item = allMenuItems.find(i => i.name === itemName);
            addToCart(item, btn);
        });
    });
    
    // Quantity buttons
    document.querySelectorAll('.qty-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const itemName = btn.getAttribute('data-item');
            if (btn.classList.contains('qty-plus')) {
                updateCartQuantity(itemName, 1);
            } else {
                updateCartQuantity(itemName, -1);
            }
        });
    });
}

function addToCart(item, btnElement) {
    const existingItem = cart.find(cartItem => cartItem.name === item.name);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            name: item.name,
            price: item.price,
            quantity: 1,
            category: item.category
        });
    }
    
    saveCart();
    updateCartUI();
    updateMenuDisplay();
    showCartNotification(item.name);
    animateCartIcon();
    if (btnElement) {
        animateAddButton(btnElement);
    }
}

function removeFromCart(itemName) {
    cart = cart.filter(item => item.name !== itemName);
    saveCart();
    updateCartUI();
    updateMenuDisplay();
}

function updateCartQuantity(itemName, change) {
    const item = cart.find(cartItem => cartItem.name === itemName);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(itemName);
        } else {
            saveCart();
            updateCartUI();
            updateMenuDisplay();
        }
    }
}

function saveCart() {
    localStorage.setItem('restaurantCart', JSON.stringify(cart));
}

function getPriceValue(priceString) {
    return parseFloat(priceString.replace(/[^\d.-]/g, ''));
}

function calculateSubtotal() {
    return cart.reduce((sum, item) => sum + (getPriceValue(item.price) * item.quantity), 0);
}

function calculateGST(subtotal) {
    if (restaurantData && restaurantData.restaurant.isGSTEnabled) {
        return subtotal * 0.05; // 5% GST
    }
    return 0;
}

function updateCartUI() {
    const cartCount = document.getElementById('cartCount');
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    
    // Update cart panel items
    const cartItemsContainer = document.getElementById('cartItems');
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<div style="text-align: center; color: #999; padding: 2rem;">Your cart is empty</div>';
    } else {
        cartItemsContainer.innerHTML = cart.map(item => {
            const price = getPriceValue(item.price);
            const itemTotal = (price * item.quantity).toFixed(2);
            return `
                <div class="cart-item">
                    <div class="cart-item-info">
                        <div class="cart-item-name">${item.name}</div>
                        <div class="cart-item-details">
                            ${item.price} × ${item.quantity}
                        </div>
                    </div>
                    <div class="cart-item-actions">
                        <span class="cart-item-total">₹${itemTotal}</span>
                        <button class="cart-item-remove" data-item="${item.name}" title="Remove">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
            `;
        }).join('');
    }
    
    // Attach remove listeners
    document.querySelectorAll('.cart-item-remove').forEach(btn => {
        btn.addEventListener('click', () => {
            const itemName = btn.getAttribute('data-item');
            removeFromCart(itemName);
        });
    });
    
    // Calculate and display totals
    const subtotal = calculateSubtotal();
    const gst = calculateGST(subtotal);
    const total = subtotal + gst;
    
    document.getElementById('billSubtotal').textContent = '₹' + subtotal.toFixed(2);
    document.getElementById('cartTotal').textContent = '₹' + total.toFixed(2);
    
    // Show/hide GST line based on configuration
    const gstLine = document.getElementById('gstLine');
    if (restaurantData && restaurantData.restaurant.isGSTEnabled) {
        gstLine.style.display = 'flex';
        document.getElementById('billGST').textContent = '₹' + gst.toFixed(2);
    } else {
        gstLine.style.display = 'none';
    }
}

function updateMenuDisplay() {
    // Refresh menu items to update visual state
    const currentCategory = document.querySelector('.category-btn.active').getAttribute('data-category');
    filterMenu(currentCategory);
}

function sendOrderToWhatsApp() {
    if (cart.length === 0) {
        alert('Your cart is empty. Please add items before ordering.');
        return;
    }
    
    const deliveryType = document.querySelector('input[name="deliveryType"]:checked').value;
    const address = document.getElementById('deliveryAddress').value.trim();
    
    // Validate address if home delivery is selected
    if (deliveryType === 'homeDelivery' && !address) {
        showAddressError('Please enter your delivery address');
        return;
    }
    
    // Save preferences to localStorage
    localStorage.setItem('deliveryType', deliveryType);
    if (address) {
        localStorage.setItem('userAddress', address);
    }
    
    const restaurantPhone = restaurantData.restaurant.phone.replace(/[^\d]/g, '');
    
    let message = `*Order from ${restaurantData.restaurant.name}*\n\n`;
    message += `*Delivery Type:* ${deliveryType === 'dineIn' ? 'Dine In' : 'Home Delivery'}\n`;
    
    if (deliveryType === 'homeDelivery' && address) {
        message += `*Delivery Address:*\n${address}\n\n`;
    }
    
    message += `*Items Ordered:*\n`;
    
    let subtotal = 0;
    cart.forEach(item => {
        const price = getPriceValue(item.price);
        const itemTotal = price * item.quantity;
        subtotal += itemTotal;
        message += `• ${item.name} × ${item.quantity} = ₹${itemTotal.toFixed(2)}\n`;
    });
    
    const gst = calculateGST(subtotal);
    const total = subtotal + gst;
    
    message += `\n*Bill Summary:*\n`;
    message += `Subtotal: ₹${subtotal.toFixed(2)}\n`;
    
    if (restaurantData.restaurant.isGSTEnabled) {
        message += `GST (5%): ₹${gst.toFixed(2)}\n`;
    }
    
    message += `*Total Amount: ₹${total.toFixed(2)}*\n\n`;
    message += `Thank you for your order! We look forward to serving you.`;
    
    const whatsappURL = `https://wa.me/${restaurantPhone}?text=${encodeURIComponent(message)}`;
    window.open(whatsappURL, '_blank');
    
    // Clear cart after successful order
    cart = [];
    saveCart();
    updateCartUI();
    updateMenuDisplay();
    closeCartPanel();
}

function showCartNotification(itemName) {
    const notification = document.createElement('div');
    notification.className = 'cart-notification';
    notification.innerHTML = `<i class="fas fa-check"></i> ${itemName} added to cart!`;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.classList.add('show');
    }, 10);
    
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

function showAddressError(message) {
    const errorElement = document.getElementById('addressError');
    errorElement.textContent = message;
    errorElement.style.display = 'block';
    setTimeout(() => {
        errorElement.style.display = 'none';
    }, 4000);
}

// ==========================================
// CART PANEL FUNCTIONALITY
// ==========================================

function openCartPanel() {
    const cartPanel = document.getElementById('cartPanel');
    const overlay = document.getElementById('cartPanelOverlay');
    cartPanel.classList.add('open');
    overlay.classList.add('open');
    cartPanelOpen = true;
    document.body.style.overflow = 'hidden';
}

function closeCartPanel() {
    const cartPanel = document.getElementById('cartPanel');
    const overlay = document.getElementById('cartPanelOverlay');
    cartPanel.classList.remove('open');
    overlay.classList.remove('open');
    cartPanelOpen = false;
    document.body.style.overflow = 'auto';
}

// ==========================================
// DELIVERY OPTIONS FUNCTIONALITY
// ==========================================

function initializeDeliveryOptions() {
    const deliveryRadios = document.querySelectorAll('input[name="deliveryType"]');
    const addressSection = document.getElementById('addressSection');
    
    // Restore saved delivery type
    const savedDeliveryType = localStorage.getItem('deliveryType') || 'dineIn';
    document.querySelector(`input[name="deliveryType"][value="${savedDeliveryType}"]`).checked = true;
    
    // Restore saved address
    const savedAddress = localStorage.getItem('userAddress') || '';
    if (savedAddress) {
        document.getElementById('deliveryAddress').value = savedAddress;
    }
    
    // Show/hide address section based on delivery type
    if (savedDeliveryType === 'homeDelivery') {
        addressSection.style.display = 'block';
    }
    
    deliveryRadios.forEach(radio => {
        radio.addEventListener('change', (e) => {
            if (e.target.value === 'homeDelivery') {
                addressSection.style.display = 'block';
                document.getElementById('deliveryAddress').focus();
            } else {
                addressSection.style.display = 'none';
                document.getElementById('addressError').style.display = 'none';
            }
        });
    });
}

// ==========================================
// ANIMATION FUNCTIONS FOR BETTER UX
// ==========================================

function animateAddButton(btnElement) {
    if (!btnElement) return;
    
    // Add visual feedback
    btnElement.classList.add('added');
    
    // Reset after animation
    setTimeout(() => {
        btnElement.classList.remove('added');
    }, 1200);
}

function animateCartIcon() {
    const cartIcon = document.getElementById('cartIcon');
    if (!cartIcon) return;
    
    cartIcon.classList.add('bouncing');
    setTimeout(() => {
        cartIcon.classList.remove('bouncing');
    }, 500);
}

// ==========================================
// DARK MODE FUNCTIONALITY
// ==========================================

function setupDarkMode() {
    const themeToggle = document.getElementById('themeToggle');
    const isDarkMode = localStorage.getItem('darkMode') === 'true';
    
    if (isDarkMode) {
        document.body.classList.add('dark-mode');
        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    }
    
    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        const isDark = document.body.classList.contains('dark-mode');
        localStorage.setItem('darkMode', isDark);
        themeToggle.innerHTML = isDark ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
    });
}

function initializeGallery() {
    const { gallery } = restaurantData;
    const galleryGrid = document.getElementById('galleryGrid');
    galleryGrid.innerHTML = '';
    
    gallery.forEach((imageUrl, index) => {
        const galleryItem = document.createElement('div');
        galleryItem.className = 'gallery-item';
        galleryItem.innerHTML = `<img src="${imageUrl}" alt="Gallery Image ${index + 1}"  onerror="this.src='https://plus.unsplash.com/premium_photo-1673108852141-e8c3c22a4a22?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Zm9vZHxlbnwwfHwwfHx8MA%3D%3D'">`;
        galleryItem.addEventListener('click', () => openImageModal(imageUrl));
        galleryGrid.appendChild(galleryItem);
    });
}

function openImageModal(imageUrl) {
    const modal = document.getElementById('imageModal');
    const modalImage = document.getElementById('modalImage');
    
    modal.style.display = 'block';
    modalImage.src = imageUrl;
}

function closeImageModal() {
    const modal = document.getElementById('imageModal');
    modal.style.display = 'none';
}

// ==========================================
// INITIALIZE CONTACT
// ==========================================

function initializeContact() {
    const { address, phone, email, hours } = restaurantData.restaurant;
    
    // Update contact information
    document.getElementById('contactAddress').textContent = address;
    document.getElementById('contactPhone').innerHTML = `<a href="tel:${phone}">${phone}</a>`;
    document.getElementById('contactEmail').innerHTML = `<a href="mailto:${email}">${email}</a>`;
    
    // Format opening hours
    const hoursText = `Monday - Friday: ${hours.monFri}<br>Saturday - Sunday: ${hours.satSun}`;
    document.getElementById('contactHours').innerHTML = hoursText;
    
    // Embed Google Map (using Google Maps Embed API)
    const mapFrame = document.getElementById('contactMap');
    const encodedAddress = encodeURIComponent(address);
    mapFrame.src = `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3769.823697265625!2d72.82765!3d19.07283!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c9255555555d%3A0x123456789!2s${encodedAddress}!5e0!3m2!1sen!2sin!4v1234567890`;
    mapFrame.title = address;
}

// ==========================================
// INITIALIZE SOCIAL MEDIA
// ==========================================

function initializeSocialMedia() {
    const { social } = restaurantData.restaurant;
    const socialLinks = document.getElementById('socialLinks');
    socialLinks.innerHTML = '';
    
    const socialMedia = [
        {
            platform: 'instagram',
            icon: 'fab fa-instagram',
            url: social.instagram,
            label: 'Instagram'
        },
        {
            platform: 'facebook',
            icon: 'fab fa-facebook-f',
            url: social.facebook,
            label: 'Facebook'
        },
        {
            platform: 'whatsapp',
            icon: 'fab fa-whatsapp',
            url: social.whatsapp,
            label: 'WhatsApp'
        }
    ];
    
    socialMedia.forEach(media => {
        const link = document.createElement('a');
        link.href = media.url;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.className = 'social-icon';
        link.title = media.label;
        link.innerHTML = `<i class="${media.icon}"></i>`;
        socialLinks.appendChild(link);
    });
}

// ==========================================
// NAVIGATION FUNCTIONALITY
// ==========================================

function setupNavigation() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Toggle mobile menu
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });
    
    // Close mobile menu when link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
        });
    });
}

// ==========================================
// MODAL FUNCTIONALITY
// ==========================================

function setupModal() {
    const imageModal = document.getElementById('imageModal');
    const closeButtons = document.querySelectorAll('.modal .close');
    const cartIcon = document.getElementById('cartIcon');
    const checkoutBtn = document.getElementById('checkoutBtn');
    const cartPanelClose = document.getElementById('cartPanelClose');
    const cartPanelOverlay = document.getElementById('cartPanelOverlay');
    
    closeButtons.forEach(btn => {
        btn.addEventListener('click', closeImageModal);
    });
    
    cartIcon.addEventListener('click', (e) => {
        e.preventDefault();
        openCartPanel();
    });
    
    cartPanelClose.addEventListener('click', closeCartPanel);
    cartPanelOverlay.addEventListener('click', closeCartPanel);
    
    checkoutBtn.addEventListener('click', sendOrderToWhatsApp);
    
    window.addEventListener('click', (event) => {
        if (event.target === imageModal) {
            closeImageModal();
        }
    });
    
    // Close modals on Escape key
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
            closeImageModal();
            if (cartPanelOpen) {
                closeCartPanel();
            }
        }
    });
}

// ==========================================
// SCROLL ANIMATIONS
// ==========================================

function setupScrollAnimations() {
    const observerOptions = {
        threshold: 0.05,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe all sections except hero
    document.querySelectorAll('section').forEach(section => {
        if (section.id !== 'hero') {
            section.style.opacity = '0';
            section.style.transform = 'translateY(20px)';
            section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        }
        observer.observe(section);
    });
}

// ==========================================
// SMOOTH SCROLL FOR NAVIGATION
// ==========================================

function setupSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href !== '#' && document.querySelector(href)) {
                e.preventDefault();
                const target = document.querySelector(href);
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// ==========================================
// CATEGORY FILTER - ALL BUTTON
// ==========================================

function setupCategoryFilter() {
    const allButton = document.querySelector('.category-btn[data-category="all"]');
    if (allButton) {
        allButton.addEventListener('click', () => {
            document.querySelectorAll('.category-btn').forEach(btn => {
                btn.classList.remove('active');
            });
            allButton.classList.add('active');
            displayMenuItems(allMenuItems);
        });
    }
}

// ==========================================
// INITIALIZATION ON PAGE LOAD
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM Content Loaded - Starting initialization');
    
    // Setup navigation
    setupNavigation();
    
    // Setup modal
    setupModal();
    
    // Setup smooth scroll
    setupSmoothScroll();
    
    // Load data from JSON
    loadData().then(() => {
        console.log('Data loaded - Starting menu setup');
        setupSearch();
        setupDarkMode();
        setupCategoryFilter();
        setupScrollAnimations();
        updateCartUI();
    });
});

// ==========================================
// UTILITY: Responsive image fallback
// ==========================================

window.addEventListener('error', (event) => {
    if (event.target.tagName === 'IMG') {
        event.target.src = 'https://plus.unsplash.com/premium_photo-1673108852141-e8c3c22a4a22?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Zm9vZHxlbnwwfHwwfHx8MA%3D%3D';
    }
}, true);

// ==========================================
// SMOOTH SCROLL POLYFILL FOR OLDER BROWSERS
// ==========================================

if (!CSS.supports('scroll-behavior', 'smooth')) {
    const scrollElements = document.querySelectorAll('a[href^="#"]');
    scrollElements.forEach(element => {
        element.addEventListener('click', function(e) {
            e.preventDefault();
            const targetID = this.getAttribute('href');
            if (targetID !== '#') {
                const target = document.querySelector(targetID);
                if (target) {
                    target.scrollIntoView({ behavior: 'auto' });
                }
            }
        });
    });
}
