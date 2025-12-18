/**
 * Bài 4: Hàm thêm sản phẩm vào giỏ hàng
 * @param {number} productId - ID sản phẩm cần thêm
 */
function addSP(productId) {
    // Type casting
    const id = Number(productId);

    if (!id) {
        console.error('ID sản phẩm không hợp lệ');
        return;
    }

    // Lấy danh sách giỏ hàng hiện tại từ localStorage
    let cartItems = getFromLocalStorage(keyLocalStorageItemCart) || [];

    // Đảm bảo cartItems là array
    if (!Array.isArray(cartItems)) {
        cartItems = [];
    }

    // Kiểm tra sản phẩm đã có trong giỏ hàng chưa
    const existingItemIndex = cartItems.findIndex(item => Number(item.idSP) === id);

    if (existingItemIndex !== -1) {
        // Sản phẩm đã có -> tăng số lượng
        cartItems[existingItemIndex].soLuong = Number(cartItems[existingItemIndex].soLuong) + 1;
        console.log(`Đã tăng số lượng sản phẩm ID: ${id}`);
    } else {
        // Sản phẩm chưa có -> tạo mới
        const cartItem = {
            idSP: id,
            soLuong: 1
        };
        cartItems.push(cartItem);
        console.log(`Đã thêm sản phẩm mới ID: ${id}`);
    }

    // Lưu giỏ hàng vào localStorage
    saveToLocalStorage(keyLocalStorageItemCart, cartItems);

    // Cập nhật UI
    updateCartBadge();
    renderCart();

    // Hiển thị thông báo
    showNotification('Đã thêm vào giỏ hàng!');
}
