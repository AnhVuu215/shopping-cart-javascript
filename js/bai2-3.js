// Bài 2-3: localStorage operations với type checking
// DataStructure: Key Collection, JSON

/**
 * Hàm lưu dữ liệu vào localStorage
 * @param {string} key - Key để lưu trong localStorage
 * @param {*} data - Dữ liệu cần lưu (sẽ được convert sang JSON)
 */
function saveToLocalStorage(key, data) {
    // Scope function
    try {
        // Scope block
        {
            // Kiểm tra kiểu dữ liệu của key trc khi lưu
            if (typeof key !== 'string') {
                throw new Error('Key phải là string');
            }

            // Type casting: Convert data sang JSON string
            let jsonString;
            if (typeof data === 'string') {
                jsonString = data;
            } else if (typeof data === 'object') {
                jsonString = JSON.stringify(data);
            } else {
                jsonString = String(data);
            }

            // Lưu vào localStorage
            localStorage.setItem(key, jsonString);
            console.log(`Đã lưu dữ liệu với key: ${key}`);
        }
    } catch (error) {
        console.error('Lỗi khi lưu dữ liệu:', error);
    }
}

/**
 * Hàm lấy dữ liệu từ localStorage
 * @param {string} key - Key để lấy từ localStorage
 * @returns {*} - Dữ liệu đã parse (object, array, hoặc null nếu không tìm thấy)
 */
function getFromLocalStorage(key) {
    // Scope function
    try {
        // Scope block
        {
            // Kiểm tra kiểu dữ liệu của key
            if (typeof key !== 'string') {
                throw new Error('Key phải là string');
            }

            // Lấy dữ liệu từ localStorage
            const jsonString = localStorage.getItem(key);

            // Kiểm tra nếu không có dữ liệu
            if (jsonString === null) {
                console.warn(`Không tìm thấy dữ liệu với key: ${key}`);
                return null;
            }

            // Type casting: Parse JSON string về object/array
            let parsedData;
            try {
                parsedData = JSON.parse(jsonString);
            } catch (parseError) {
                // Nếu không parse được, trả về string gốc
                console.warn('Không thể parse JSON, trả về string:', parseError);
                parsedData = jsonString;
            }

            // Kiểm tra kiểu dữ liệu trả về
            console.log(`Đã lấy dữ liệu với key: ${key}, type: ${typeof parsedData}`);
            return parsedData;
        }
    } catch (error) {
        console.error('Lỗi khi lấy dữ liệu:', error);
        return null;
    }
}

/**
 * Hàm xóa dữ liệu từ localStorage
 * @param {string} key - Key cần xóa
 */
function removeFromLocalStorage(key) {
    try {
        if (typeof key !== 'string') {
            throw new Error('Key phải là string');
        }
        localStorage.removeItem(key);
        console.log(`Đã xóa dữ liệu với key: ${key}`);
    } catch (error) {
        console.error('Lỗi khi xóa dữ liệu:', error);
    }
}

/**
 * Hàm xóa toàn bộ localStorage
 */
function clearLocalStorage() {
    try {
        localStorage.clear();
        console.log('Đã xóa toàn bộ localStorage');
    } catch (error) {
        console.error('Lỗi khi xóa localStorage:', error);
    }
}

// ===== BÀI 3: HIỂN THỊ SẢN PHẨM =====
// Indexed Collection (Array), forEach, map

/**
 * Hàm render sản phẩm ra giao diện
 */
function renderProducts() {
    // Lấy dữ liệu từ localStorage
    const products = getFromLocalStorage(keyLocalStorageListSP);

    // Kiểm tra dữ liệu
    if (!products || !Array.isArray(products)) {
        console.error('Không có dữ liệu sản phẩm');
        return;
    }

    // Lấy element container
    const productsGrid = document.getElementById('productsGrid');
    if (!productsGrid) {
        console.error('Không tìm thấy element productsGrid');
        return;
    }

    // Xóa nội dung cũ
    productsGrid.innerHTML = '';

    // Sử dụng map() để tạo HTML cho từng sản phẩm
    const productCards = products.map(product => {
        // Type casting và validation
        const id = Number(product.id) || 0;
        const name = String(product.name) || 'Unknown';
        const price = Number(product.price) || 0;
        const soLuong = Number(product.soLuong) || 0;
        const image = String(product.image) || '';
        const description = String(product.description) || '';

        // Tạo HTML card
        return `
            <div class="product-card" data-id="${id}">
                <button class="btn-add-cart" onclick="addSP(${id})" title="Add to cart">
                    <i class="bi bi-cart-plus"></i>
                </button>
                <img src="${image}" alt="${name}" class="product-image" onerror="this.src='https://via.placeholder.com/280x280?text=No+Image'">
                <div class="product-info">
                    <h3 class="product-name">${name}</h3>
                    <div class="product-details">
                        <div class="product-price">${formatPrice(price)}</div>
                        <span>${formatQuantity(soLuong)}</span>
                    </div>
                </div>
            </div>
        `;
    });

    // Join array thành string và gán vào innerHTML
    productsGrid.innerHTML = productCards.join('');

    console.log(`Đã render ${products.length} sản phẩm`);
}

/**
 * Hàm render sản phẩm sử dụng forEach (cách thay thế)
 */
function renderProductsWithForEach() {
    const products = getFromLocalStorage(keyLocalStorageListSP);

    if (!products || !Array.isArray(products)) {
        console.error('Không có dữ liệu sản phẩm');
        return;
    }

    const productsGrid = document.getElementById('productsGrid');
    if (!productsGrid) return;

    productsGrid.innerHTML = '';

    // Sử dụng forEach() để render từng sản phẩm
    products.forEach(product => {
        const id = Number(product.id) || 0;
        const name = String(product.name) || 'Unknown';
        const price = Number(product.price) || 0;
        const soLuong = Number(product.soLuong) || 0;
        const image = String(product.image) || '';

        const cardHTML = `
            <div class="product-card" data-id="${id}">
                <button class="btn-add-cart" onclick="addSP(${id})" title="Add to cart">
                    <i class="bi bi-cart-plus"></i>
                </button>
                <img src="${image}" alt="${name}" class="product-image" onerror="this.src='https://via.placeholder.com/280x280?text=No+Image'">
                <div class="product-info">
                    <h3 class="product-name">${name}</h3>
                    <div class="product-details">
                        <div class="product-price">${formatPrice(price)}</div>
                        <span>${formatQuantity(soLuong)}</span>
                    </div>
                </div>
            </div>
        `;

        productsGrid.innerHTML += cardHTML;
    });

    console.log(`Đã render ${products.length} sản phẩm (forEach)`);
}

/**
 * Hàm hiển thị empty cart state
 */
function showEmptyCart() {
    const productsSection = document.getElementById('productsSection');
    const emptyCart = document.getElementById('emptyCart');

    if (productsSection) productsSection.style.display = 'none';
    if (emptyCart) emptyCart.style.display = 'block';
}

/**
 * Hàm quay lại shopping
 */
function backToShopping() {
    const productsSection = document.getElementById('productsSection');
    const emptyCart = document.getElementById('emptyCart');
    const cartPage = document.getElementById('cartPage');

    if (productsSection) productsSection.style.display = 'block';
    if (emptyCart) emptyCart.style.display = 'none';
    if (cartPage) cartPage.style.display = 'none';
}

/**
 * Hàm format giá tiền
 * @param {number} price - Giá sản phẩm
 * @returns {string} - Giá đã format
 */
function formatPrice(price) {
    return `$${price.toLocaleString()}`;
}

/**
 * Hàm format số lượng
 * @param {number} quantity - Số lượng sản phẩm
 * @returns {string} - Số lượng đã format
 */
function formatQuantity(quantity) {
    return `Còn lại: ${quantity}`;
}
