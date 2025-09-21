document.addEventListener('DOMContentLoaded', function() {
            // Cart functionality
            const cartBtn = document.querySelector('.cart-btn');
            const closeCart = document.getElementById('close-cart');
            const cartOverlay = document.getElementById('cart-overlay');
            const cartModal = document.getElementById('cart-modal');
            const cartItems = document.getElementById('cart-items');
            const cartCount = document.querySelector('.cart-count');
            const subtotalEl = document.getElementById('subtotal');
            const totalEl = document.getElementById('total');
            const checkoutBtn = document.getElementById('checkout-btn');
            const toast = document.getElementById('toast');
            const toastMessage = document.getElementById('toast-message');
            const backToTop = document.getElementById('back-to-top');
            
            let cart = [];
            
            // Open cart
            cartBtn.addEventListener('click', () => {
                cartModal.classList.add('open');
                cartOverlay.classList.add('open');
                document.body.style.overflow = 'hidden';
            });
            
            // Close cart
            closeCart.addEventListener('click', closeCartModal);
            cartOverlay.addEventListener('click', closeCartModal);
            
            function closeCartModal() {
                cartModal.classList.remove('open');
                cartOverlay.classList.remove('open');
                document.body.style.overflow = 'auto';
            }
            
            // Add to cart functionality
            const addToCartButtons = document.querySelectorAll('.add-to-cart');
            addToCartButtons.forEach(button => {
                button.addEventListener('click', (e) => {
                    const menuItem = e.target.closest('.menu-item');
                    const name = menuItem.querySelector('h3').textContent;
                    const price = parseFloat(menuItem.getAttribute('data-price'));
                    const quantity = parseInt(menuItem.querySelector('.quantity-input').value);
                    const image = menuItem.querySelector('img').src;
                    
                    // Check if item already in cart
                    const existingItem = cart.find(item => item.name === name);
                    
                    if (existingItem) {
                        existingItem.quantity += quantity;
                    } else {
                        cart.push({
                            name,
                            price,
                            quantity,
                            image
                        });
                    }
                    
                    updateCart();
                    showToast('Đã thêm vào giỏ hàng');
                });
            });
            
            // Quantity controls
            const minusButtons = document.querySelectorAll('.quantity-btn.minus');
            const plusButtons = document.querySelectorAll('.quantity-btn.plus');
            
            minusButtons.forEach(button => {
                button.addEventListener('click', (e) => {
                    const input = e.target.parentElement.querySelector('.quantity-input');
                    if (parseInt(input.value) > 1) {
                        input.value = parseInt(input.value) - 1;
                    }
                });
            });
            
            plusButtons.forEach(button => {
                button.addEventListener('click', (e) => {
                    const input = e.target.parentElement.querySelector('.quantity-input');
                    input.value = parseInt(input.value) + 1;
                });
            });
            
            // Update cart
            function updateCart() {
                // Clear cart items
                cartItems.innerHTML = '';
                
                if (cart.length === 0) {
                    cartItems.innerHTML = `
                        <div class="empty-cart">
                            <i class="fas fa-shopping-cart"></i>
                            <p>Giỏ hàng của bạn đang trống</p>
                        </div>
                    `;
                } else {
                    cart.forEach((item, index) => {
                        const cartItem = document.createElement('div');
                        cartItem.classList.add('cart-item');
                        cartItem.innerHTML = `
                            <div class="cart-item-img">
                                <img src="${item.image}" alt="${item.name}">
                            </div>
                            <div class="cart-item-details">
                                <h3 class="cart-item-name">${item.name}</h3>
                                <p class="cart-item-price">${item.price.toLocaleString()}₫</p>
                                <div class="cart-item-quantity">
                                    <button class="decrease">-</button>
                                    <input type="number" value="${item.quantity}" min="1" class="item-quantity" data-index="${index}">
                                    <button class="increase">+</button>
                                    <button class="remove-item" data-index="${index}">
                                        <i class="fas fa-trash"></i>
                                    </button>
                                </div>
                            </div>
                        `;
                        cartItems.appendChild(cartItem);
                    });
                    
                    // Add event listeners to quantity controls in cart
                    const decreaseButtons = document.querySelectorAll('.cart-item .decrease');
                    const increaseButtons = document.querySelectorAll('.cart-item .increase');
                    const removeButtons = document.querySelectorAll('.remove-item');
                    const quantityInputs = document.querySelectorAll('.item-quantity');
                    
                    decreaseButtons.forEach(button => {
                        button.addEventListener('click', (e) => {
                            const index = e.target.nextElementSibling.getAttribute('data-index');
                            if (cart[index].quantity > 1) {
                                cart[index].quantity--;
                                updateCart();
                            }
                        });
                    });
                    
                    increaseButtons.forEach(button => {
                        button.addEventListener('click', (e) => {
                            const index = e.target.previousElementSibling.getAttribute('data-index');
                            cart[index].quantity++;
                            updateCart();
                        });
                    });
                    
                    removeButtons.forEach(button => {
                        button.addEventListener('click', (e) => {
                            const index = e.target.closest('.remove-item').getAttribute('data-index');
                            cart.splice(index, 1);
                            updateCart();
                            showToast('Đã xóa khỏi giỏ hàng');
                        });
                    });
                    
                    quantityInputs.forEach(input => {
                        input.addEventListener('change', (e) => {
                            const index = e.target.getAttribute('data-index');
                            const value = parseInt(e.target.value);
                            if (value > 0) {
                                cart[index].quantity = value;
                                updateCart();
                            }
                        });
                    });
                }
                
                // Update cart count
                const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
                cartCount.textContent = totalItems;
                
                // Update subtotal and total
                const subtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
                const total = subtotal + 15000; // Shipping fee
                
                subtotalEl.textContent = `${subtotal.toLocaleString()}₫`;
                totalEl.textContent = `${total.toLocaleString()}₫`;
            }
            
            // Checkout
            checkoutBtn.addEventListener('click', () => {
                if (cart.length > 0) {
                    showToast('Đang chuyển đến trang thanh toán...');
                    setTimeout(() => {
                        alert('Thanh toán thành công! Cảm ơn bạn đã đặt hàng.');
                        cart = [];
                        updateCart();
                        closeCartModal();
                    }, 2000);
                }
            });
            
            // Show toast notification
            function showToast(message) {
                toastMessage.textContent = message;
                toast.classList.add('show');
                
                setTimeout(() => {
                    toast.classList.remove('show');
                }, 3000);
            }
            
            // Back to top button
            window.addEventListener('scroll', () => {
                if (window.pageYOffset > 300) {
                    backToTop.classList.add('show');
                } else {
                    backToTop.classList.remove('show');
                }
            });
            
            backToTop.addEventListener('click', () => {
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
            });
            
            // Filter functionality
            const menuNavBtns = document.querySelectorAll('.menu-nav-btn');
            const menuItems = document.querySelectorAll('.menu-item');
            const applyFiltersBtn = document.getElementById('apply-filters');
            const resetFiltersBtn = document.getElementById('reset-filters');
            const sortSelect = document.getElementById('sort-select');
            const minPriceInput = document.getElementById('min-price');
            const maxPriceInput = document.getElementById('max-price');
            const ratingSelect = document.getElementById('rating-select');
            
            // Category filter
            menuNavBtns.forEach(button => {
                button.addEventListener('click', () => {
                    const category = button.getAttribute('data-category');
                    
                    menuNavBtns.forEach(btn => btn.classList.remove('active'));
                    button.classList.add('active');
                    
                    menuItems.forEach(item => {
                        if (category === 'all' || item.getAttribute('data-category') === category) {
                            item.style.display = 'block';
                        } else {
                            item.style.display = 'none';
                        }
                    });
                });
            });
            
            // Apply filters
            applyFiltersBtn.addEventListener('click', () => {
                const minPrice = minPriceInput.value ? parseInt(minPriceInput.value) : 0;
                const maxPrice = maxPriceInput.value ? parseInt(maxPriceInput.value) : Infinity;
                const minRating = parseFloat(ratingSelect.value);
                const sortBy = sortSelect.value;
                
                // Filter by price and rating
                let filteredItems = Array.from(menuItems).filter(item => {
                    const price = parseInt(item.getAttribute('data-price'));
                    const rating = parseFloat(item.getAttribute('data-rating'));
                    
                    return price >= minPrice && 
                           price <= maxPrice && 
                           rating >= minRating;
                });
                
                // Sort items
                switch(sortBy) {
                    case 'price-asc':
                        filteredItems.sort((a, b) => {
                            return parseInt(a.getAttribute('data-price')) - parseInt(b.getAttribute('data-price'));
                        });
                        break;
                    case 'price-desc':
                        filteredItems.sort((a, b) => {
                            return parseInt(b.getAttribute('data-price')) - parseInt(a.getAttribute('data-price'));
                        });
                        break;
                    case 'name':
                        filteredItems.sort((a, b) => {
                            return a.querySelector('h3').textContent.localeCompare(b.querySelector('h3').textContent);
                        });
                        break;
                    case 'popularity':
                        // This would require actual order data, so we'll use rating as a proxy
                        filteredItems.sort((a, b) => {
                            return parseFloat(b.getAttribute('data-rating')) - parseFloat(a.getAttribute('data-rating'));
                        });
                        break;
                }
                
                // Hide all items first
                menuItems.forEach(item => {
                    item.style.display = 'none';
                });
                
                // Show filtered items in sorted order
                const menuSections = document.querySelectorAll('.menu-items');
                menuSections.forEach(section => {
                    section.innerHTML = '';
                });
                
                filteredItems.forEach(item => {
                    const category = item.getAttribute('data-category');
                    const section = category === 'do-uong' ? 
                        document.querySelector('#do_uong .menu-items') : 
                        document.querySelector('#banh_cuon .menu-items');
                    
                    section.appendChild(item);
                    item.style.display = 'block';
                });
                
                showToast('Đã áp dụng bộ lọc');
            });
            
            // Reset filters
            resetFiltersBtn.addEventListener('click', () => {
                sortSelect.value = 'default';
                minPriceInput.value = '';
                maxPriceInput.value = '';
                ratingSelect.value = '0';
                
                menuItems.forEach(item => {
                    item.style.display = 'block';
                });
                
                // Put items back in their original sections
                const banhCuonItems = Array.from(menuItems).filter(item => 
                    item.getAttribute('data-category') === 'banh-cuon'
                );
                
                const doUongItems = Array.from(menuItems).filter(item => 
                    item.getAttribute('data-category') === 'do-uong'
                );
                
                const banhCuonSection = document.querySelector('#banh_cuon .menu-items');
                const doUongSection = document.querySelector('#do_uong .menu-items');
                
                banhCuonSection.innerHTML = '';
                doUongSection.innerHTML = '';
                
                banhCuonItems.forEach(item => banhCuonSection.appendChild(item));
                doUongItems.forEach(item => doUongSection.appendChild(item));
                
                showToast('Đã đặt lại bộ lọc');
            });
            
            // Search functionality
            const searchInput = document.querySelector('.search-input');
            searchInput.addEventListener('keyup', (e) => {
                const searchTerm = e.target.value.toLowerCase();
                
                menuItems.forEach(item => {
                    const name = item.querySelector('h3').textContent.toLowerCase();
                    const description = item.querySelector('.menu-item-desc').textContent.toLowerCase();
                    
                    if (name.includes(searchTerm) || description.includes(searchTerm)) {
                        item.style.display = 'block';
                    } else {
                        item.style.display = 'none';
                    }
                });
            });
        });