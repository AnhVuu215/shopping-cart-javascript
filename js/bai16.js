// Bài 16 toggle order history modal
async function toggleOrderHistory() {
    const modal = document.getElementById('orderHistoryModal');
    document.getElementById('orderHistoryModal');
    if (!modal) return;
    if (modal.style.display === 'flex') {
        modal.style.display = 'none';
    } else {
        modal.style.display = 'flex';
        await loadOrderHistory();
    }
}

// load order history from API
async function loadOrderHistory() {
    try {
        const orders = await getAllOrdersAPI();
        renderOrderHistory(orders);
    } catch (error) {
        console.error('Error loading order history:', error);
    }
}

// render order history to modal
function renderOrderHistory(orders) {
    const orderList = document.getElementById('orderList');
    if (!orderList) return;
    if (orders.length === 0) {
        orderList.innerHTML = '<p style="text-align: center; padding: 40px; color: #999;">Chưa có đơn hàng nào</p>';
        return;
    }
    const orderItemsHTML = orders.map(order => {
        const orderDate = new Date(order.date).toLocaleString('vi-VN');
        return `
            <div class="order-item">
                <div class="order-header">
                    <h3>Đơn hàng #${order.id}</h3>
                    <span class="order-date">${orderDate}</span>
                    </div>
                    <div class="order-info"></div>
                        <p><strong>Khách hàng:</strong> ${order.customerName}</p>
                        <p><strong>Email:</strong> ${order.email}</p>
                        <p><strong>Số điện thoại:</strong> ${order.customer.phone}</p>
                        <p><strong>Địa chỉ:</strong> ${order.customer.address.street}</p></div>
                        <div class="order-sumary">  
                        <p><strong>Tổng số lượng:</strong> ${order.totalQuantity} sản phẩm</p>
                        <p><strong>Tổng tiền:</strong> ${formatPrice(order.totalPrice)}</p>
                        <span class="order-status status-${order.status}">${getStatusText(order.status)}</span>
                    </div>
            </div>
        `;
    }).join('');

    orderList.innerHTML = orderItemsHTML;
}
/**
 * lay status text từ status code
 * 
 */
function getStatusText(status) {
    const statusMap = {
        'pending': 'Đang xử lý',
        'shipped': 'Đã gửi hàng',
        'delivered': 'Đã giao hàng',
        'cancelled': 'Đã hủy',
        'processing': 'Đang xử lý',
    };
    return statusMap[status] || 'Không xác định';
}