// khai báo biến cần thiết
let bookName = "Lập trình front-end & java script: ";//tên sách
let authorName = "Tran Đuc Thanh";// tên tác giả
let publish = 2020;//năm xuất bản
let price = 100.000;// giá cuốn sách
let quantity = 100;// số lượng đang có
// xây dựng các chức năng theo yêu cầu
//1. chuẩn hóa dl:
//-tên sách: loại bỏ khoảng cách thừa ở đầu và cuối (trim) chuyển all về chữ hoa
console.log("Tên sách sau khi chuyển hóa: ", bookName.trim().toLocaleUpperCase());
// tên tg in hoa.
console.log("tên tg sau khi chuyển hóa: ", authorName.toLocaleUpperCase());

//2. tạo mã định danh (book ID):
//Mã tự động theo công thức: 3 kí tự đầu của tên td + năm xuất bản + 1 số ngẫu nhiên từ 1 -> 100
// ví dụ: tg: Trần Đức Thành , năm 2020, số ngãu nhiên: 27 -> TDDT2020-27
console.log("3 ký tự đầu + tên tác giả: ", authorName.slice(0,3));
console.log("Năm xuất bản: ",publish);
console.log("Số ngẫu nhiên từ 1 -> 1000: ", Math.ceil(Math.random()*1000));

let bookID = authorName.slice(0,3) + publish + "-" + Math.ceil(Math.random()*1000);
console.log("Mã sách ngẫu nhiên là: ", bookID);

//3. tính toán số liệu:
//- tuổi sách: tính xem sách xuất bản dc bao nhiêu năm (năm hiện tại - năm xuất bản)
// Lấy ra năm hiện tại
let year = new Date().getFullYear();
let month = new Date().getMonth() + 1;
let day = new Date().getDate();
let hour = new Date().getHours();
let minute = new Date().getMinutes();
let second = new Date().getSeconds();
let miniSecond = new Date().getMilliseconds();

//Tuổi của sách
let bookAge = year -publish;
console.log("Tuổi của sách là: ", bookAge);

// tổng giá trị nhập kho: giá tiền x số lượng.
let totalPrice = price * quantity;
console.log("Tổng giá trị nhập kho: ", totalPrice);

//in ra phiếu nhập kho
console.log(
    `--- PHIẾU NHẬP KHO ---
        Mã sách: ${bookID}
        Tên sách: ${bookName.trim().toUpperCase()}
        Tác giả: ${authorName.toUpperCase()}
        Năm xuất bản: ${pulish}
        Tuổi sách: ${bookAge} năm
        Tổng giá trị: ${totalPrice} VNĐ
        Ngăn kệ gợi ý: ${Math.ceil(Math.random() *10 )} (Số ngẫu nhiên từ 1-10 tạo ra bằng Math Object)`
);