//Bài 15
/**
 * mở form mua hàng
 */

function openPurchaseForm() {
    const modal = document.getElementById('purchaseModal');
    if (modal) {
        modal.style.display = 'flex';
        // Load provinces khi mở form
        fetchProvinces();
        // Setup event listeners cho location selects
        setupLocationSelects();
    }
}

/**
 * Đóng form mua hàng
 */
function closePurchaseForm() {
    const modal = document.getElementById('purchaseModal');
    if (modal) {
        modal.style.display = 'none';
        // Reset form
        const form = document.getElementById('purchaseForm');
        if (form) form.reset();
    }
}
/**
 * Setup event listeners cho location selects
 */
function setupLocationSelects() {
    const provinceSelect = document.getElementById('province');
    const districtSelect = document.getElementById('district');
    if (provinceSelect) {
        provinceSelect.addEventListener('change', async function () {
            const provinceCode = this.value;
            if (provinceCode) {
                await getDistrictsByProvinceID(provinceCode);
            }
        });
    }
    if (districtSelect) {
        districtSelect.addEventListener('change', async function () {
            const districtCode = this.value;
            if (districtCode) {
                await getWardsByDistrictID(districtCode);
            }
        });
    }
}
/**
 * Bài 15: Xử lý submit form mua hàng
 */
async function handlePurchase(event) {
    event.preventDefault();

    // Lấy dữ liệu từ form - sửa để khớp với ID trong HTML
    const firstName = document.getElementById('firstName').value.trim();
    const lastName = document.getElementById('lastName').value.trim();
    const customerName = `${firstName} ${lastName}`;

    const formData = {
        customerName: customerName,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        province: document.getElementById('province').value,
        district: document.getElementById('district').value,
        ward: document.getElementById('ward').value,
        address: document.getElementById('street').value  // Sửa từ 'address' thành 'street'
    };
    // Validate form
    const validation = validateOrderForm(formData);
    if (!validation.isValid) {
        // Hiển thị lỗi
        validation.errors.forEach(error => {
            showValidationError(error.field, error.message);
        });
        return;
    }
    // clear validation errors
    ['customerName', 'email', 'phone', 'province', 'district', 'ward', 'address'].forEach(field => {
        clearValidationError(field);
    });
    // lay gio hang tu local storage
    const cartItems = getCartItemsFromLocalStorage();
    if (cartItems.length === 0) {
        alert('Giỏ hàng của bạn đang trống!');
        return;
    }
    // tao  order object
    const order = createOrderObject(formData, cartItems);
    try {
        // luu order qua api
        await saveOrderAPI(order);
        // xoa gio hang

        saveToLocalStorage(keyLocalStorageItemCart, []);
        updateCartBadge();
        renderCart();
        // dong form
        closePurchaseForm();
        alert('Đặt hàng thành công! Mã đơn hàng của bạn là: ' + order.id);
        // Quay về trang sản phẩm
        backToShopping();
    } catch (error) {
        console.error('Lỗi khi đặt hàng:', error);
        alert('Đặt hàng thất bại. Vui lòng thử lại sau.');
    }
}
