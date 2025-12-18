/**
 * Bài 9: Async/Await - Lấy quận/huyện và phường/xã
 * Sử dụng async/await với try/catch
 */

/**
 * Lấy danh sách quận/huyện theo tỉnh
 * @param {string} provinceCode - Mã tỉnh
 * @returns {Promise<Array>} Danh sách quận/huyện
 */
async function getDistrictsByProvinceID(provinceCode) {
    try {
        // Method: GET, depth=2 để lấy cả districts
        const response = await fetch(`${API_BASE_URL}/p/${provinceCode}?depth=2`);

        // Kiểm tra response thành công
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();

        // Thành công: trả dữ liệu ra
        console.log('✅ Districts loaded successfully:', data.districts.length);
        populateDistricts(data.districts);

        return data.districts;
    } catch (error) {
        // Thất bại: thông báo lỗi cho người dùng
        console.error('❌ Error fetching districts:', error);
        alert('Không thể tải danh sách quận/huyện.\nLỗi: ' + error.message);
        return [];
    }
}

/**
 * Lấy danh sách phường/xã theo quận
 * @param {string} districtCode - Mã quận
 * @returns {Promise<Array>} Danh sách phường/xã
 */
async function getWardsByDistrictID(districtCode) {
    try {
        // Method: GET, depth=2 để lấy cả wards
        const response = await fetch(`${API_BASE_URL}/d/${districtCode}?depth=2`);

        // Kiểm tra response thành công
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();

        // Thành công: trả dữ liệu ra
        console.log('✅ Wards loaded successfully:', data.wards.length);
        populateWards(data.wards);

        return data.wards;
    } catch (error) {
        // Thất bại: thông báo lỗi cho người dùng
        console.error('❌ Error fetching wards:', error);
        alert('Không thể tải danh sách phường/xã.\nLỗi: ' + error.message);
        return [];
    }
}

/**
 * Đổ dữ liệu districts vào select
 */
function populateDistricts(districts) {
    const districtSelect = document.getElementById('district');
    if (!districtSelect) return;

    districtSelect.innerHTML = '<option value="">Chọn Quận/Huyện</option>';

    districts.forEach(district => {
        const option = document.createElement('option');
        option.value = district.code;
        option.textContent = district.name;
        districtSelect.appendChild(option);
    });

    // Reset wards
    const wardSelect = document.getElementById('ward');
    if (wardSelect) {
        wardSelect.innerHTML = '<option value="">Chọn Phường/Xã</option>';
    }

    console.log(`✅ Đã load ${districts.length} quận/huyện`);
}

/**
 * Đổ dữ liệu wards vào select
 */
function populateWards(wards) {
    const wardSelect = document.getElementById('ward');
    if (!wardSelect) return;

    wardSelect.innerHTML = '<option value="">Chọn Phường/Xã</option>';

    wards.forEach(ward => {
        const option = document.createElement('option');
        option.value = ward.code;
        option.textContent = ward.name;
        wardSelect.appendChild(option);
    });

    console.log(`✅ Đã load ${wards.length} phường/xã`);
}

/**
 * Callback khi chọn tỉnh/thành phố
 */
function onProvinceChange() {
    const provinceSelect = document.getElementById('province');
    const provinceCode = provinceSelect.value;

    if (provinceCode) {
        getDistrictsByProvinceID(provinceCode);
    } else {
        // Reset districts và wards
        const districtSelect = document.getElementById('district');
        const wardSelect = document.getElementById('ward');

        if (districtSelect) {
            districtSelect.innerHTML = '<option value="">Chọn Quận/Huyện</option>';
        }

        if (wardSelect) {
            wardSelect.innerHTML = '<option value="">Chọn Phường/Xã</option>';
        }
    }
}

/**
 * Callback khi chọn quận/huyện
 */
function onDistrictChange() {
    const districtSelect = document.getElementById('district');
    const districtCode = districtSelect.value;

    if (districtCode) {
        getWardsByDistrictID(districtCode);
    } else {
        // Reset wards
        const wardSelect = document.getElementById('ward');
        if (wardSelect) {
            wardSelect.innerHTML = '<option value="">Chọn Phường/Xã</option>';
        }
    }
}
