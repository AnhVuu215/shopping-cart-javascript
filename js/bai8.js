/**
 * Bài 8: Fetch provinces từ API sử dụng .then() và .catch()
 * API: https://provinces.open-api.vn/api
 * Method: GET
 */

const API_BASE_URL = 'https://provinces.open-api.vn/api';

/**
 * Lấy danh sách tỉnh/thành phố
 * Sử dụng fetch() với .then() và .catch()
 */
function fetchProvinces() {
    // Method: GET (mặc định của fetch)
    fetch(`${API_BASE_URL}/p/`)
        .then(response => {
            // Kiểm tra response thành công
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            return response.json();
        })
        .then(data => {
            // Thành công: trả dữ liệu ra
            console.log('✅ Provinces loaded successfully:', data.length);
            populateProvinces(data);
        })
        .catch(error => {
            // Thất bại: thông báo lỗi cho người dùng
            console.error('❌ Error fetching provinces:', error);
            alert('Không thể tải danh sách tỉnh/thành phố.\n\n' +
                'Lỗi: ' + error.message + '\n\n' +
                'Lưu ý: API này bị chặn CORS khi chạy từ localhost.\n' +
                'Vui lòng deploy lên server để sử dụng.');
        });
}

/**
 * Đổ dữ liệu provinces vào select
 */
function populateProvinces(provinces) {
    const provinceSelect = document.getElementById('province');
    if (!provinceSelect) {
        console.error('Không tìm thấy element #province');
        return;
    }

    provinceSelect.innerHTML = '<option value="">Chọn Tỉnh/Thành phố</option>';

    provinces.forEach(province => {
        const option = document.createElement('option');
        option.value = province.code;
        option.textContent = province.name;
        provinceSelect.appendChild(option);
    });

    console.log(`✅ Đã load ${provinces.length} tỉnh/thành phố`);
}
