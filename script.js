// Datos de vehículos del dealer DeXFuera moto
const products = [
    {
        id: 1,
        name: "Toyota Corolla",
        model: "Corolla",
        brand: "toyota",
        year: 2024,
        description: "Sedán compacto con excelente rendimiento de combustible y tecnología avanzada de seguridad",
        price: 25000,
        originalPrice: 27000,
        category: "sedan",
        rating: 4.8,
        image: "🚗",
        features: ["Toyota Safety Sense", "CVT", "Apple CarPlay", "Cámara de Reversa"],
        colors: ["Blanco", "Negro", "Plata", "Rojo"]
    },
    {
        id: 2,
        name: "Honda CR-V",
        model: "CR-V",
        brand: "honda",
        year: 2023,
        description: "SUV versátil con amplio espacio interior y tecnología Honda Sensing",
        price: 35000,
        originalPrice: 38000,
        category: "suv",
        rating: 4.7,
        image: "🚙",
        features: ["Honda Sensing", "AWD", "Turbo Engine", "Magic Seats"],
        colors: ["Azul", "Blanco", "Negro", "Gris"]
    },
    {
        id: 3,
        name: "Nissan Sentra",
        model: "Sentra",
        brand: "nissan",
        year: 2023,
        description: "Sedán elegante con motor eficiente y interior premium",
        price: 22000,
        originalPrice: 24000,
        category: "sedan",
        rating: 4.6,
        image: "🚗",
        features: ["ProPILOT Assist", "Bose Audio", "Intelligent Key", "Remote Start"],
        colors: ["Blanco", "Negro", "Azul", "Naranja"]
    },
    {
        id: 4,
        name: "Ford F-150",
        model: "F-150",
        brand: "ford",
        year: 2024,
        description: "Pickup más vendida con capacidad de remolque líder en su clase",
        price: 45000,
        originalPrice: 48000,
        category: "pickup",
        rating: 4.9,
        image: "🛻",
        features: ["EcoBoost Engine", "4WD", "SYNC 4", "Pro Trailer Backup"],
        colors: ["Negro", "Blanco", "Azul", "Rojo"]
    },
    {
        id: 5,
        name: "Chevrolet Spark",
        model: "Spark",
        brand: "chevrolet",
        year: 2022,
        description: "Hatchback compacto perfecto para la ciudad con gran economía de combustible",
        price: 18000,
        originalPrice: 20000,
        category: "hatchback",
        rating: 4.4,
        image: "🚗",
        features: ["MyLink", "OnStar", "Rear Vision Camera", "Cruise Control"],
        colors: ["Amarillo", "Rojo", "Blanco", "Negro"]
    },
    {
        id: 6,
        name: "Toyota RAV4",
        model: "RAV4",
        brand: "toyota",
        year: 2023,
        description: "SUV compacta con tracción integral estándar y gran capacidad off-road",
        price: 32000,
        originalPrice: 35000,
        category: "suv",
        rating: 4.8,
        image: "🚙",
        features: ["AWD", "Toyota Safety Sense 2.0", "JBL Audio", "Entune 3.0"],
        colors: ["Verde", "Blanco", "Negro", "Azul"]
    },
    {
        id: 7,
        name: "Honda Civic",
        model: "Civic",
        brand: "honda",
        year: 2024,
        description: "Hatchback deportivo con diseño agresivo y motor turbo",
        price: 28000,
        originalPrice: 30000,
        category: "hatchback",
        rating: 4.7,
        image: "🚗",
        features: ["Turbo Engine", "Sport Mode", "Honda Sensing", "Bose Premium Audio"],
        colors: ["Azul", "Rojo", "Negro", "Blanco"]
    },
    {
        id: 8,
        name: "Nissan Frontier",
        model: "Frontier",
        brand: "nissan",
        year: 2023,
        description: "Pickup mediana con motor V6 potente y capacidades off-road",
        price: 38000,
        originalPrice: 41000,
        category: "pickup",
        rating: 4.6,
        image: "🛻",
        features: ["V6 Engine", "4WD", "Hill Descent Control", "NissanConnect"],
        colors: ["Rojo", "Negro", "Blanco", "Gris"]
    },
    {
        id: 9,
        name: "Ford Escape",
        model: "Escape",
        brand: "ford",
        year: 2022,
        description: "SUV compacta con motor EcoBoost y tecnología SYNC",
        price: 30000,
        originalPrice: 33000,
        category: "suv",
        rating: 4.5,
        image: "🚙",
        features: ["EcoBoost Turbo", "Intelligent AWD", "SYNC 3", "Co-Pilot360"],
        colors: ["Azul", "Plata", "Negro", "Blanco"]
    },
    {
        id: 10,
        name: "Chevrolet Malibu",
        model: "Malibu",
        brand: "chevrolet",
        year: 2023,
        description: "Sedán mediano con interior espacioso y tecnología avanzada",
        price: 26000,
        originalPrice: 28000,
        category: "sedan",
        rating: 4.5,
        image: "🚗",
        features: ["Turbo Engine", "MyLink", "Teen Driver", "OnStar"],
        colors: ["Blanco", "Negro", "Plata", "Azul"]
    },
    {
        id: 11,
        name: "Hyundai Tucson",
        model: "Tucson",
        brand: "hyundai",
        year: 2024,
        description: "SUV con diseño futurista y garantía líder en la industria",
        price: 33000,
        originalPrice: 36000,
        category: "suv",
        rating: 4.7,
        image: "🚙",
        features: ["SmartSense", "AWD", "Wireless Charging", "Digital Key"],
        colors: ["Blanco", "Negro", "Azul", "Rojo"]
    },
    {
        id: 12,
        name: "Toyota Camry",
        model: "Camry",
        brand: "toyota",
        year: 2024,
        description: "Sedán mediano con motor híbrido y diseño deportivo renovado",
        price: 29000,
        originalPrice: 32000,
        category: "sedan",
        rating: 4.8,
        image: "🚗",
        features: ["Hybrid Engine", "Toyota Safety Sense 2.0", "JBL Audio", "Qi Charging"],
        colors: ["Blanco", "Negro", "Plata", "Azul"]
    }
];

// Variables globales
let currentProducts = [...products];
let currentPage = 1;
let productsPerPage = 6;
let currentCategory = 'all';
let currentSearch = '';
let currentSort = 'name';
let currentMaxPrice = 100000;
let currentViewMode = 'grid';
let currentImageRotation = 0;
let currentBrand = 'all';
let currentYear = 'all';

// Inicializar la aplicación
document.addEventListener('DOMContentLoaded', function() {
    displayProducts();
    updatePriceValue();
    initialize3DEffects();
    animateParticles();
});

// Efectos 3D iniciales
function initialize3DEffects() {
    // Efecto parallax en el scroll
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const parallax = document.querySelector('.floating-card');
        if (parallax) {
            parallax.style.transform = `translateY(${scrolled * 0.5}px) rotateX(${scrolled * 0.01}deg)`;
        }
    });

    // Efecto hover 3D en las tarjetas
    const cards = document.querySelectorAll('.product-card');
    cards.forEach(card => {
        card.addEventListener('mousemove', function(e) {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(20px)`;
        });
        
        card.addEventListener('mouseleave', function() {
            card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)';
        });
    });
}

// Animación de partículas
function animateParticles() {
    const particles = document.querySelectorAll('.particle');
    particles.forEach((particle, index) => {
        particle.style.animationDelay = `${index * 0.6}s`;
    });
}

// Mostrar productos
function displayProducts() {
    const productsGrid = document.getElementById('products-grid');
    const startIndex = (currentPage - 1) * productsPerPage;
    const endIndex = startIndex + productsPerPage;
    const productsToShow = currentProducts.slice(startIndex, endIndex);
    
    productsGrid.innerHTML = '';
    productsGrid.className = `products-grid ${currentViewMode}-view`;
    
    productsToShow.forEach(product => {
        const productCard = createProductCard(product);
        productsGrid.appendChild(productCard);
    });
    
    updatePagination();
    initialize3DEffects();
}

// Crear tarjeta de producto
function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.onclick = () => openModal(product);
    
    const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
    
    card.innerHTML = `
        <div class="product-image">
            ${product.image}
            <div class="product-overlay">
                <div class="product-features">
                    ${product.features.slice(0, 3).map(feature => `<span class="feature-tag">${feature}</span>`).join('')}
                </div>
            </div>
        </div>
        <div class="product-info">
            <span class="product-category">${getCategoryName(product.category)}</span>
            <h3 class="product-title">${product.name} ${product.year}</h3>
            <p class="product-description">${product.description}</p>
            <div class="price-info">
                <span class="price">$${product.price.toLocaleString()}</span>
                <span class="original-price">$${product.originalPrice.toLocaleString()}</span>
                <span class="discount-badge">-${discount}%</span>
            </div>
            <div class="rating">
                ${generateStars(product.rating)}
                <span>(${product.rating})</span>
            </div>
            <div class="product-colors">
                ${product.colors.slice(0, 3).map(color => `<span class="color-dot" style="background-color: ${getColorValue(color)}"></span>`).join('')}
            </div>
        </div>
    `;
    
    return card;
}

// Obtener valor de color
function getColorValue(colorName) {
    const colorMap = {
        'Negro': '#000000',
        'Blanco': '#ffffff',
        'Plata': '#c0c0c0',
        'Azul': '#1e40af',
        'Rojo': '#dc2626',
        'Verde': '#16a34a',
        'Amarillo': '#eab308',
        'Gris': '#6b7280',
        'Naranja': '#ea580c'
    };
    return colorMap[colorName] || '#cccccc';
}

// Generar estrellas de calificación
function generateStars(rating) {
    let stars = '';
    for (let i = 1; i <= 5; i++) {
        if (i <= rating) {
            stars += '<i class="fas fa-star"></i>';
        } else if (i - 0.5 <= rating) {
            stars += '<i class="fas fa-star-half-alt"></i>';
        } else {
            stars += '<i class="far fa-star"></i>';
        }
    }
    return stars;
}

// Obtener nombre de categoría
function getCategoryName(category) {
    const categories = {
        'sedan': 'Sedán',
        'suv': 'SUV',
        'hatchback': 'Hatchback',
        'pickup': 'Pickup'
    };
    return categories[category] || category;
}

// Filtrar por categoría
function filterByCategory(category) {
    currentCategory = category;
    currentPage = 1;
    
    // Actualizar botones activos
    document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    
    applyFilters();
}

// Mostrar todos los productos
function showAllProducts() {
    currentCategory = 'all';
    currentPage = 1;
    
    // Actualizar botones activos
    document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    
    applyFilters();
}

// Filtrar por marca
function filterByBrand() {
    const brandValue = document.getElementById('brand-select').value;
    currentBrand = brandValue;
    currentPage = 1;
    applyFilters();
}

// Filtrar por año
function filterByYear() {
    const yearValue = document.getElementById('year-select').value;
    currentYear = yearValue;
    currentPage = 1;
    applyFilters();
}

// Buscar productos
function searchProducts() {
    const searchTerm = document.getElementById('search-input').value.toLowerCase();
    currentSearch = searchTerm;
    currentPage = 1;
    applyFilters();
}

// Ordenar productos
function sortProducts() {
    const sortValue = document.getElementById('sort-select').value;
    currentSort = sortValue;
    applyFilters();
}

// Filtrar por precio
function filterByPrice() {
    const priceValue = document.getElementById('price-range').value;
    currentMaxPrice = parseInt(priceValue);
    updatePriceValue();
    currentPage = 1;
    applyFilters();
}

// Actualizar valor del precio
function updatePriceValue() {
    const priceValue = document.getElementById('price-value');
    const rangeValue = document.getElementById('price-range').value;
    priceValue.textContent = `$${parseInt(rangeValue).toLocaleString()}`;
}

// Cambiar modo de vista
function setViewMode(mode) {
    currentViewMode = mode;
    
    // Actualizar botones activos
    document.querySelectorAll('.view-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    
    displayProducts();
}

// Aplicar filtros
function applyFilters() {
    let filtered = [...products];
    
    // Filtrar por categoría
    if (currentCategory !== 'all') {
        filtered = filtered.filter(product => product.category === currentCategory);
    }
    
    // Filtrar por marca
    if (currentBrand !== 'all') {
        filtered = filtered.filter(product => product.brand === currentBrand);
    }
    
    // Filtrar por año
    if (currentYear !== 'all') {
        filtered = filtered.filter(product => product.year.toString() === currentYear);
    }
    
    // Filtrar por búsqueda
    if (currentSearch) {
        filtered = filtered.filter(product => 
            product.name.toLowerCase().includes(currentSearch) ||
            product.model.toLowerCase().includes(currentSearch) ||
            product.description.toLowerCase().includes(currentSearch) ||
            product.features.some(feature => feature.toLowerCase().includes(currentSearch))
        );
    }
    
    // Filtrar por precio
    filtered = filtered.filter(product => product.price <= currentMaxPrice);
    
    // Ordenar
    switch (currentSort) {
        case 'name':
            filtered.sort((a, b) => a.name.localeCompare(b.name));
            break;
        case 'price-low':
            filtered.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            filtered.sort((a, b) => b.price - a.price);
            break;
        case 'year':
            filtered.sort((a, b) => b.year - a.year);
            break;
        case 'rating':
            filtered.sort((a, b) => b.rating - a.rating);
            break;
    }
    
    currentProducts = filtered;
    displayProducts();
}

// Actualizar paginación
function updatePagination() {
    const totalPages = Math.ceil(currentProducts.length / productsPerPage);
    const pageNumbers = document.getElementById('page-numbers');
    
    pageNumbers.innerHTML = '';
    
    for (let i = 1; i <= totalPages; i++) {
        const pageNumber = document.createElement('button');
        pageNumber.className = `page-number ${i === currentPage ? 'active' : ''}`;
        pageNumber.textContent = i;
        pageNumber.onclick = () => goToPage(i);
        pageNumbers.appendChild(pageNumber);
    }
    
    // Deshabilitar botones si es necesario
    const prevBtn = document.querySelector('.page-btn:first-child');
    const nextBtn = document.querySelector('.page-btn:last-child');
    
    prevBtn.disabled = currentPage === 1;
    nextBtn.disabled = currentPage === totalPages;
}

// Ir a página específica
function goToPage(page) {
    currentPage = page;
    displayProducts();
}

// Página anterior
function previousPage() {
    if (currentPage > 1) {
        currentPage--;
        displayProducts();
    }
}

// Página siguiente
function nextPage() {
    const totalPages = Math.ceil(currentProducts.length / productsPerPage);
    if (currentPage < totalPages) {
        currentPage++;
        displayProducts();
    }
}

// Abrir modal
function openModal(product) {
    const modal = document.getElementById('product-modal');
    const modalImage = document.getElementById('modal-image');
    const modalTitle = document.getElementById('modal-title');
    const modalDescription = document.getElementById('modal-description');
    const modalPrice = document.getElementById('modal-price');
    const modalOriginalPrice = document.getElementById('modal-original-price');
    const modalRating = document.getElementById('modal-rating');
    const modalCategory = document.getElementById('modal-category');
    const modalStars = document.getElementById('modal-stars');
    const modalDiscount = document.getElementById('modal-discount');
    
    const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
    
    modalImage.innerHTML = product.image;
    modalTitle.textContent = `${product.name} ${product.year}`;
    modalDescription.textContent = product.description;
    modalPrice.textContent = `$${product.price.toLocaleString()}`;
    modalOriginalPrice.textContent = `$${product.originalPrice.toLocaleString()}`;
    modalRating.textContent = `(${product.rating})`;
    modalCategory.textContent = getCategoryName(product.category);
    modalStars.innerHTML = generateStars(product.rating);
    modalDiscount.textContent = `-${discount}%`;
    
    // Resetear rotación de imagen
    currentImageRotation = 0;
    updateImageRotation();
    
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
    
    // Efecto de entrada 3D
    setTimeout(() => {
        modal.querySelector('.modal-content').style.transform = 'rotateX(0deg)';
    }, 100);
}

// Cerrar modal
function closeModal() {
    const modal = document.getElementById('product-modal');
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Rotar imagen
function rotateImage(direction) {
    if (direction === 'left') {
        currentImageRotation -= 90;
    } else {
        currentImageRotation += 90;
    }
    updateImageRotation();
}

// Actualizar rotación de imagen
function updateImageRotation() {
    const modalImage = document.getElementById('modal-image');
    modalImage.style.transform = `rotateY(${currentImageRotation}deg)`;
}

// Cerrar modal al hacer clic fuera
window.onclick = function(event) {
    const modal = document.getElementById('product-modal');
    if (event.target === modal) {
        closeModal();
    }
}

// Cerrar modal con Escape
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        closeModal();
    }
});

// Efectos de hover para botones
document.addEventListener('DOMContentLoaded', function() {
    const buttons = document.querySelectorAll('button');
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            if (!this.disabled) {
                this.style.transform = 'translateY(-2px) scale(1.05)';
            }
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
});

// Animación de entrada para elementos
const observerOptions = {
    threshold: 0.1,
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

// Observar elementos para animación
document.addEventListener('DOMContentLoaded', function() {
    const animatedElements = document.querySelectorAll('.product-card, .stat-card');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}); 