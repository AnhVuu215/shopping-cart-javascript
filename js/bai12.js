// Bài 12: Tạo Object đơn hàng
// Object creation, destructuring

/**
 * Bài 12: Tạo object đơn hàng
 * @param {object} formData - Dữ liệu từ form
 * @param {array} cartItems - Danh sách sản phẩm trong giỏ
 * @returns {object} - Object đơn hàng
 */
function createOrderObject(formData, cartItems) {
   
    const {
        customerName,
        email,
        phone,
        province,
        district,
        ward,
        address
    } = formData;

    // Tính tổng tiền
    const fullCartItems = cartItems.map(cartItem => {
        const product = getByIdSP(cartItem.idSP);
        if (!product) return null;

        return {
            ...product,
            soLuong: Number(cartItem.soLuong) || 0
        };
    }).filter(item => item !== null);

    const totals = fullCartItems.calculateTotal();
    const totalPrice = totals.get('totalPrice') || 0;
    const totalQuantity = totals.get('totalQuantity') || 0;

    // Tạo order object
    const order = {
        id: generateRandomId('ORD'),
        orderDate: new Date().toISOString(),
        customer: {
            name: customerName,
            email: email,
            phone: phone,
            address: {
                province: province,
                district: district,
                ward: ward,
                street: address
            }
        },
        items: cartItems.map(item => ({
            productId: item.idSP,
            quantity: item.soLuong,
            price: getByIdSP(item.idSP)?.price || 0
        })),
        totalQuantity: totalQuantity,
        totalPrice: totalPrice,
        status: 'pending'
    };

    return order;
}

/**
 * Validate form data trước khi tạo order
 * @param {object} formData - Dữ liệu form
 * @returns {object} - {isValid: boolean, errors: array}
 */
function validateOrderForm(formData) {
    const errors = [];

    // Validate name
    const nameValidation = validateName(formData.customerName);
    if (!nameValidation.isValid) {
        errors.push({ field: 'customerName', message: nameValidation.message });
    }

    // Validate email
    const emailValidation = validateEmail(formData.email);
    if (!emailValidation.isValid) {
        errors.push({ field: 'email', message: emailValidation.message });
    }

    // Validate phone
    const phoneValidation = validatePhone(formData.phone);
    if (!phoneValidation.isValid) {
        errors.push({ field: 'phone', message: phoneValidation.message });
    }

    // Validate address
    const addressValidation = validateAddress(formData.address);
    if (!addressValidation.isValid) {
        errors.push({ field: 'address', message: addressValidation.message });
    }

    // Validate location
    if (!formData.province) {
        errors.push({ field: 'province', message: 'Vui lòng chọn tỉnh/thành phố' });
    }
    if (!formData.district) {
        errors.push({ field: 'district', message: 'Vui lòng chọn quận/huyện' });
    }
    if (!formData.ward) {
        errors.push({ field: 'ward', message: 'Vui lòng chọn phường/xã' });
    }

    return {
        isValid: errors.length === 0,
        errors: errors
    };
}
