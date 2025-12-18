// Bài 5: 

// Object prototype, Map, Set

/**
 * tạo phương thức calculateTotal cho Array prototype
 * tính tổng số lượng và tổng giá tiền của các sản phẩm
 * tử dụng Map để lưu kết quả
 */
Array.prototype.calculateTotal = function () {
    // Sử dụng Map để lưu kết quả tính toán
    const resultMap = new Map();

    // Tính tổng số lượng sản phẩm
    const totalQuantity = this.reduce((sum, item) => {
        // Type casting để đảm bảo là số
        const quantity = Number(item.soLuong) || 0;
        return sum + quantity;
    }, 0);

    // tính tổng giá tiền (giá * số lượng cho từng sản phẩm)
    const totalPrice = this.reduce((sum, item) => {
        // type casting
        const price = Number(item.price) || 0;
        const quantity = Number(item.soLuong) || 0;
        return sum + (price * quantity);
    }, 0);

    // tính số loại sản phẩm khác nhau (sử dụng Set)
    const uniqueProducts = new Set(this.map(item => item.id));
    const productCount = uniqueProducts.size;

    // lưu kết quả vào Map
    resultMap.set('totalQuantity', totalQuantity);
    resultMap.set('totalPrice', totalPrice);
    resultMap.set('productCount', productCount);
    resultMap.set('items', this);

    return resultMap;
};

/**
 * Phương thức tính tổng theo thuộc tính cụ thể
 * @param {string} propertyName - Tên thuộc tính cần tính tổng
 */
Array.prototype.sumByProperty = function (propertyName) {
    return this.reduce((sum, item) => {
        const value = Number(item[propertyName]) || 0;
        return sum + value;
    }, 0);
};

/**
 * phương thức lấy sản phẩm theo ID
 * @param {number} id - ID sản phẩm cần tìm
 */
Array.prototype.findById = function (id) {
    return this.find(item => Number(item.id) === Number(id));
};

/**
 * phương thức format giá tiền
 * @param {number} price - giá cần format
 * @returns {string} - giá đã format
 */
function formatPrice(price) {
    // Type casting
    const numPrice = Number(price) || 0;
    return '$' + numPrice.toLocaleString('en-US');
}

/**
 * phương thức format số lượng
 * @param {number} quantity - sl
 * @returns {string} - Text hiển thị
 */
function formatQuantity(quantity) {
    const num = Number(quantity) || 0;
    return `Quantity: ${num}`;
}
