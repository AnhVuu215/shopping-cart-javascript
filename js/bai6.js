/**
 * Bài 6: Hàm lấy thông tin sản phẩm theo ID
 * @param {number} idSP - ID sản phẩm
 * @returns {object|null} - Thông tin sản phẩm hoặc null
 */
function getByIdSP(idSP) {
    // Type casting
    const id = Number(idSP);

    // Lấy danh sách sản phẩm
    const products = getFromLocalStorage(keyLocalStorageListSP) || [];

    // Tìm sản phẩm theo ID (sử dụng prototype method)
    const product = products.findById(id);

    if (!product) {
        console.warn(`Không tìm thấy sản phẩm ID: ${id}`);
        return null;
    }

    return product;
}

/**
 * Bài 6: Hàm render giỏ hàng (Table Layout)
 */
function renderCart() {
    // Lấy danh sách giỏ hàng
    const cartItems = getFromLocalStorage(keyLocalStorageItemCart) || [];

    // Lấy element
    const cartTableBody = document.getElementById('cartTableBody');
    if (!cartTableBody) return;

    // Nếu giỏ hàng rỗng
    if (cartItems.length === 0) {
        cartTableBody.innerHTML = '<tr><td colspan="5" style="text-align: center; padding: 40px; color: #999;">Giỏ hàng trống</td></tr>';
        updateCartTotal(0);
        return;
    }

    // Render từng item trong giỏ hàng
    const cartHTML = cartItems.map(cartItem => {
        // Lấy thông tin sản phẩm đầy đủ
        const product = getByIdSP(cartItem.idSP);

        if (!product) return '';

        // Type casting
        const quantity = Number(cartItem.soLuong) || 0;
        const price = Number(product.price) || 0;
        const subtotal = price * quantity;
        const total = subtotal; // Same as subtotal for each row

        return `
            <tr data-id="${product.id}">
                <td>
                    <div class="cart-product-cell">
                        <img src="${product.image}" alt="${product.name}" class="cart-product-image">
                        <div class="cart-product-info">
                            <div class="cart-product-name">${product.name}</div>
                        </div>
                    </div>
                </td>
                <td class="cart-quantity-cell">
                    <div class="quantity-controls">
                        <button class="quantity-btn" onclick="decreaseQuantity(${product.id})">-</button>
                        <span class="quantity-value">${quantity}</span>
                        <button class="quantity-btn" onclick="increaseQuantity(${product.id})">+</button>
                    </div>
                </td>
                <td class="cart-subtotal-cell">${formatPrice(subtotal)}</td>
                <td class="cart-total-cell">${formatPrice(total)}</td>
                <td class="cart-remove-cell">
                    <button class="btn-remove-item" onclick="removeFromCart(${product.id})" title="Remove item">
                        <i class="fas fa-times-circle"></i>
                    </button>
                </td>
            </tr>
        `;
    }).join('');

    cartTableBody.innerHTML = cartHTML;

    // Tính và hiển thị tổng tiền (sử dụng prototype method)
    calculateAndDisplayTotal();
}

/**
 * Bài 6: Tính và hiển thị tổng tiền sử dụng prototype method
 */
function calculateAndDisplayTotal() {
    // Lấy giỏ hàng
    const cartItems = getFromLocalStorage(keyLocalStorageItemCart) || [];

    // Tạo array chứa thông tin đầy đủ của từng item
    const fullCartItems = cartItems.map(cartItem => {
        const product = getByIdSP(cartItem.idSP);
        if (!product) return null;

        return {
            ...product,
            soLuong: Number(cartItem.soLuong) || 0
        };
    }).filter(item => item !== null);

    // Sử dụng prototype method để tính tổng
    const totals = fullCartItems.calculateTotal();

    // Lấy kết quả từ Map
    const totalPrice = totals.get('totalPrice') || 0;
    const totalQuantity = totals.get('totalQuantity') || 0;
    const productCount = totals.get('productCount') || 0;

    // Hiển thị tổng tiền
    updateCartTotal(totalPrice);

    console.log(`Tổng: ${formatPrice(totalPrice)}, Số lượng: ${totalQuantity}, Số loại SP: ${productCount}`);
}

/**
 * Cập nhật hiển thị tổng tiền
 */
function updateCartTotal(total) {
    const cartTotalElement = document.getElementById('cartTotalAmount');
    if (cartTotalElement) {
        cartTotalElement.textContent = formatPrice(total);
    }
}

/**
 * Cập nhật badge số lượng giỏ hàng
 */
function updateCartBadge() {
    const cartItems = getFromLocalStorage(keyLocalStorageItemCart) || [];
    const totalItems = cartItems.reduce((sum, item) => sum + (Number(item.soLuong) || 0), 0);

    const badge = document.getElementById('cartBadge');
    if (badge) {
        badge.textContent = totalItems;
    }
}

/**
 * Tăng số lượng sản phẩm
 */
function increaseQuantity(productId) {
    addSP(productId);
}

/**
 * Giảm số lượng sản phẩm
 */
function decreaseQuantity(productId) {
    const id = Number(productId);
    let cartItems = getFromLocalStorage(keyLocalStorageItemCart) || [];

    const itemIndex = cartItems.findIndex(item => Number(item.idSP) === id);

    if (itemIndex !== -1) {
        if (cartItems[itemIndex].soLuong > 1) {
            cartItems[itemIndex].soLuong--;
        } else {
            cartItems.splice(itemIndex, 1);
        }

        saveToLocalStorage(keyLocalStorageItemCart, cartItems);
        updateCartBadge();
        renderCart();
    }
}

/**
 * Xóa sản phẩm khỏi giỏ hàng
 */
function removeFromCart(productId) {
    const id = Number(productId);
    let cartItems = getFromLocalStorage(keyLocalStorageItemCart) || [];

    cartItems = cartItems.filter(item => Number(item.idSP) !== id);

    saveToLocalStorage(keyLocalStorageItemCart, cartItems);
    updateCartBadge();
    renderCart();

    showNotification('Đã xóa khỏi giỏ hàng!');
}

/**
 * Toggle giỏ hàng (Show cart page, hide products)
 */
function toggleCart() {
    const productsSection = document.getElementById('productsSection');
    const cartPage = document.getElementById('cartPage');

    if (productsSection && cartPage) {
        productsSection.style.display = 'none';
        cartPage.style.display = 'block';
        renderCart();
    }
}

/**
 * Quay lại trang sản phẩm
 */
function backToShopping() {
    const productsSection = document.getElementById('productsSection');
    const cartPage = document.getElementById('cartPage');

    if (productsSection && cartPage) {
        productsSection.style.display = 'block';
        cartPage.style.display = 'none';
    }
}

/**
 * Hiển thị thông báo
 */
function showNotification(message) {
    // Tạo element thông báo
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 80px;
        right: 20px;
        background: #4CAF50;
        color: white;
        padding: 15px 25px;
        border-radius: 8px;
        box-shadow: 0 4px 15px rgba(0,0,0,0.2);
        z-index: 10000;
        animation: slideIn 0.3s ease;
    `;
    notification.textContent = message;

    document.body.appendChild(notification);

    // Tự động xóa sau 2 giây
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 2000);
}
