// Bài 1: Khai báo dữ liệu
// Var,let, const

//Khai báo biến global với const

const keyLocalStorageListSP = "DANHSACHSP1";
const keyLocalStorageItemCart = "DANHSACHITEMCART1";

// Khai bao bien listData
let listData = [
    {
        id: 1,
        name: "Nike",
        price: 1200,
        soLuong: 10,
        image: "images/Nike.jpg",
        description: "Giày thể thao Nike"
    },

];

// Fuction khai báo dữ liệu sản phẩm mẫu
function initializeData() {
    // Kiem tra neu chua cpo du lieu tren localStorage thi luu du lieu mau
    const existingData = localStorage.getItem(keyLocalStorageListSP);
    if (!existingData) {
        saveToLocalStorage(keyLocalStorageListSP, listData);
        console.log("Đã khởi tạo dữ liệu mẫu và lưu vào localStorage.");
    } else {
        // Neu da co du lieu tren localStorage thi khong can khoi tao lai
        listData = getFromLocalStorage(keyLocalStorageListSP) || listData;
        console.log("Da load du lieu tu localStorage.");
    }
}
