// Bài 11: Form Validation
// Regex, type checking, error handling

/**
 * Validate tên (họ và tên)
 * @param {string} name - Tên cần validate
 * @returns {object} - {isValid: boolean, message: string}
 */
function validateName(name) {
    // Type checking
    if (typeof name !== 'string') {
        return {
            isValid: false,
            message: 'Tên phải là chuỗi ký tự'
        };
    }

    // Trim whitespace
    name = name.trim();

    // Kiểm tra rỗng
    if (name.length === 0) {
        return {
            isValid: false,
            message: 'Vui lòng nhập tên'
        };
    }

    // Kiểm tra độ dài
    if (name.length < 2) {
        return {
            isValid: false,
            message: 'Tên phải có ít nhất 2 ký tự'
        };
    }

    if (name.length > 50) {
        return {
            isValid: false,
            message: 'Tên không được quá 50 ký tự'
        };
    }

    // Regex: chỉ cho phép chữ cái và khoảng trắng
    const nameRegex = /^[a-zA-ZÀ-ỹ\s]+$/;
    if (!nameRegex.test(name)) {
        return {
            isValid: false,
            message: 'Tên chỉ được chứa chữ cái'
        };
    }

    return {
        isValid: true,
        message: 'Hợp lệ'
    };
}

/**
 * Validate email
 * @param {string} email - Email cần validate
 * @returns {object} - {isValid: boolean, message: string}
 */
function validateEmail(email) {
    // Type checking
    if (typeof email !== 'string') {
        return {
            isValid: false,
            message: 'Email phải là chuỗi ký tự'
        };
    }

    // Trim whitespace
    email = email.trim();

    // Kiểm tra rỗng
    if (email.length === 0) {
        return {
            isValid: false,
            message: 'Vui lòng nhập email'
        };
    }

    // Regex email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        return {
            isValid: false,
            message: 'Email không hợp lệ'
        };
    }

    return {
        isValid: true,
        message: 'Hợp lệ'
    };
}

/**
 * Validate số điện thoại
 * @param {string} phone - Số điện thoại cần validate
 * @returns {object} - {isValid: boolean, message: string}
 */
function validatePhone(phone) {
    // Type checking
    if (typeof phone !== 'string') {
        return {
            isValid: false,
            message: 'Số điện thoại phải là chuỗi ký tự'
        };
    }

    // Trim whitespace
    phone = phone.trim();

    // Kiểm tra rỗng
    if (phone.length === 0) {
        return {
            isValid: false,
            message: 'Vui lòng nhập số điện thoại'
        };
    }

    // Regex: số điện thoại Việt Nam (10-11 số, bắt đầu bằng 0)
    const phoneRegex = /^0[0-9]{9,10}$/;
    if (!phoneRegex.test(phone)) {
        return {
            isValid: false,
            message: 'Số điện thoại không hợp lệ (phải có 10-11 số, bắt đầu bằng 0)'
        };
    }

    return {
        isValid: true,
        message: 'Hợp lệ'
    };
}

/**
 * Validate địa chỉ
 * @param {string} address - Địa chỉ cần validate
 * @returns {object} - {isValid: boolean, message: string}
 */
function validateAddress(address) {
    // Type checking
    if (typeof address !== 'string') {
        return {
            isValid: false,
            message: 'Địa chỉ phải là chuỗi ký tự'
        };
    }

    // Trim whitespace
    address = address.trim();

    // Kiểm tra rỗng
    if (address.length === 0) {
        return {
            isValid: false,
            message: 'Vui lòng nhập địa chỉ'
        };
    }

    // Kiểm tra độ dài
    if (address.length < 10) {
        return {
            isValid: false,
            message: 'Địa chỉ phải có ít nhất 10 ký tự'
        };
    }

    if (address.length > 200) {
        return {
            isValid: false,
            message: 'Địa chỉ không được quá 200 ký tự'
        };
    }

    return {
        isValid: true,
        message: 'Hợp lệ'
    };
}

/**
 * Hiển thị lỗi validation
 * @param {string} fieldId - ID của field
 * @param {string} message - Thông báo lỗi
 */
function showValidationError(fieldId, message) {
    const field = document.getElementById(fieldId);
    if (!field) return;

    // Tạo hoặc cập nhật error message
    let errorElement = field.nextElementSibling;
    if (!errorElement || !errorElement.classList.contains('error-message')) {
        errorElement = document.createElement('span');
        errorElement.className = 'error-message';
        field.parentNode.insertBefore(errorElement, field.nextSibling);
    }

    errorElement.textContent = message;
    field.classList.add('error');
}

/**
 * Xóa lỗi validation
 * @param {string} fieldId - ID của field
 */
function clearValidationError(fieldId) {
    const field = document.getElementById(fieldId);
    if (!field) return;

    const errorElement = field.nextElementSibling;
    if (errorElement && errorElement.classList.contains('error-message')) {
        errorElement.remove();
    }

    field.classList.remove('error');
}
