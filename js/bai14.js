// Bài 14: API Functions
// Fake API để lưu và lấy đơn hàng

const ORDERS_STORAGE_KEY = 'ORDERS_LIST';

/**
 * Bài 14: Fake API - Lưu đơn hàng
 * @param {object} order - Object đơn hàng
 * @returns {Promise} - Promise resolve với order đã lưu
 */
function saveOrderAPI(order) {
    return new Promise((resolve, reject) => {
        // Simulate API delay
        setTimeout(() => {
            try {
                // Lấy danh sách đơn hàng hiện tại
                let orders = getFromLocalStorage(ORDERS_STORAGE_KEY) || [];

                // Thêm đơn hàng mới
                orders.push(order);

                // Lưu vào localStorage
                saveToLocalStorage(ORDERS_STORAGE_KEY, orders);

                console.log('Order saved successfully:', order.id);
                resolve(order);
            } catch (error) {
                console.error('Error saving order:', error);
                reject(error);
            }
        }, 500); // Delay 500ms để giống API thật
    });
}

/**
 * Bài 14: Fake API - Lấy tất cả đơn hàng
 * @returns {Promise} - Promise resolve với danh sách đơn hàng
 */
function getAllOrdersAPI() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            try {
                const orders = getFromLocalStorage(ORDERS_STORAGE_KEY) || [];
                console.log('Orders retrieved:', orders.length);
                resolve(orders);
            } catch (error) {
                console.error('Error getting orders:', error);
                reject(error);
            }
        }, 300);
    });
}

/**
 * Bài 14: Fake API - Lấy đơn hàng theo ID
 * @param {string} orderId - ID đơn hàng
 * @returns {Promise} - Promise resolve với đơn hàng
 */
function getOrderByIdAPI(orderId) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            try {
                const orders = getFromLocalStorage(ORDERS_STORAGE_KEY) || [];
                const order = orders.find(o => o.id === orderId);

                if (order) {
                    resolve(order);
                } else {
                    reject(new Error('Order not found'));
                }
            } catch (error) {
                reject(error);
            }
        }, 300);
    });
}

/**
 * Bài 14: Fake API - Cập nhật trạng thái đơn hàng
 * @param {string} orderId - ID đơn hàng
 * @param {string} status - Trạng thái mới
 * @returns {Promise} - Promise resolve với đơn hàng đã cập nhật
 */
function updateOrderStatusAPI(orderId, status) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            try {
                let orders = getFromLocalStorage(ORDERS_STORAGE_KEY) || [];
                const orderIndex = orders.findIndex(o => o.id === orderId);

                if (orderIndex !== -1) {
                    orders[orderIndex].status = status;
                    orders[orderIndex].updatedAt = new Date().toISOString();

                    saveToLocalStorage(ORDERS_STORAGE_KEY, orders);
                    resolve(orders[orderIndex]);
                } else {
                    reject(new Error('Order not found'));
                }
            } catch (error) {
                reject(error);
            }
        }, 300);
    });
}

/**
 * Bài 14: Fake API - Xóa đơn hàng
 * @param {string} orderId - ID đơn hàng cần xóa
 * @returns {Promise} - Promise resolve khi xóa thành công
 */
function deleteOrderAPI(orderId) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            try {
                let orders = getFromLocalStorage(ORDERS_STORAGE_KEY) || [];
                orders = orders.filter(o => o.id !== orderId);

                saveToLocalStorage(ORDERS_STORAGE_KEY, orders);
                console.log('Order deleted:', orderId);
                resolve({ success: true, orderId });
            } catch (error) {
                reject(error);
            }
        }, 300);
    });
}
