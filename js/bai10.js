// Bài 10: Recursion và Closures
// Tạo ID generator sử dụng closure và recursion

/**
 * Bài 10: Tạo ID generator sử dụng closure
 * @returns {function} - Function để generate ID
 */
function createIDGenerator() {
    // Closure: biến counter được giữ trong scope
    let counter = 0;
    const usedIDs = new Set();

    /**
     * Recursion: Đảm bảo ID là duy nhất
     */
    function ensureUnique(id) {
        if (usedIDs.has(id)) {
            // Recursion: nếu ID đã tồn tại, tạo ID mới
            return ensureUnique(id + 1);
        }
        return id;
    }

    // Return function sử dụng closure
    return function () {
        counter++;
        const uniqueID = ensureUnique(counter);
        usedIDs.add(uniqueID);
        return uniqueID;
    };
}

// Tạo generator instance
const generateOrderID = createIDGenerator();

/**
 * Tạo random ID với prefix
 * @param {string} prefix - Prefix cho ID
 * @returns {string} - ID dạng PREFIX-TIMESTAMP-RANDOM
 */
function generateRandomId(prefix = 'ORD') {
    const timestamp = Date.now();
    const random = Math.floor(Math.random() * 10000);
    return `${prefix}-${timestamp}-${random}`;
}

/**
 * Recursion: Tính giai thừa
 * @param {number} n - Số cần tính giai thừa
 * @returns {number} - Kết quả
 */
function factorial(n) {
    // Base case
    if (n <= 1) return 1;

    // Recursive case
    return n * factorial(n - 1);
}

/**
 * Recursion: Tính tổng array
 * @param {Array} arr - Array cần tính tổng
 * @returns {number} - Tổng
 */
function sumArray(arr) {
    // Base case
    if (arr.length === 0) return 0;

    // Recursive case
    return arr[0] + sumArray(arr.slice(1));
}
