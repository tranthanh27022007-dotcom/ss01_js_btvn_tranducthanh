console.log("Hello World");
// Cách khai báo biến: var(trước 2015 đến nay), let, const (từ 2015 đến nay)
// Các kiểu đặt tên biến: camel case (userName), snack case (user_name), pascal case (UserName)
// 1.Từ khóa var
var userName = "Nguyễn Văn A";

console.log("Giá trị của userName: ",userName);

// 2.Tiêu chí khai báo lại
var userName = "Lê Văn B";
console.log("Giá trị sau khi khai báo lại:", userName);

//Tiêu chí gán lại giá trị (có)
userName = "Nguyễn Văn C";
console.log("Giá trị của user name sau khi gán lại:", userName);

// Phạm vi của biến (global - toàn cục)

// Cơ chế hoisting - Có thể sử dụng biến trước khi khai báo
age = 10;
console.log("age", age); //Sử dụng

var age = 20;

// Từ khóa let
let address = "Thanh Xuân, Hà Nội";
console.log("Giá trị của biến address:", address);

// Khai báo lại(không có cơ chế khai báo lại)
// Gán lại giá trị
address = "Cầu Giấy, Hà Nội";
console.log("Giá trị của address sau khi khai báo lại:", address);

//Phạm vi của biến (block)

//Cơ chế hoisting (có tuy nhiên biến được lưu trữ trong TDZ)
//console.log("email:", email);
//let email = "nva@gmail.com";

const gender = "Nam";

// Khai báo lại ( không khai báo lại)

// Gán lại giá trị(không)

//Phạm vi của biến(block)

//Cơ chế hoisting(có- tương tự như let)

// Các kiểu dữ liệu cơ bản trong javascript 
   //  number, string, boolean, null, undefined, NaN(not a number)

   //kiểu dữ liệu số
let firtNumber = 10;
let secondNumber = 30;

console.log(firtNumber + " + " + secondNumber + " = " + (firtNumber + secondNumber));
console.log(firtNumber + " - " + secondNumber + " = " + (firtNumber - secondNumber));
console.log(firtNumber + " * " + secondNumber + " = " + (firtNumber * secondNumber));
console.log(firtNumber + " / " + secondNumber + " = " + (firtNumber / secondNumber));
console.log(firtNumber + " % " + secondNumber + " = " + (firtNumber % secondNumber));

//kiểu dữ liệu chuỗi
let positionName = "Giám đốc";
let departmentName = "Marketing room"

//output: vị trí: giám đốc - phòng ban: Marketing room

console.log("Vị trí: " + positionName + " - " + " Phòng ban: " + departmentName);

// Template string: kí tự ``
console.log(`Vị trí: ${positionName.trim()} - Phòng ban: ${departmentName.toLocaleUpperCase()}`);
// Lấy ra chiều dai của 1 chuỗi
console.log("Chiều dài của chuỗi:", positionName.length);

// kiểu dữ liệu booLean (true/false)

//Kiểu dữ liệu Null(dc sử dụng khi khai báo 1 biến nhưng chưa xác nhận được giá trị)

//kiểu dữ liệu Underfined(được sử dụng khi 1 biến được khai báo nhưng chưa được gán giá trị)
let email;
console.log("Email: ", email);

// kiểu dữ liệu NaN (Not a Number)
console.log("Result: ", 10/ "abc");

// Nhập xuất dữ liệu trong javascript(lấy dl từ người dùng)

//let phonneNumber = prompt("Vui lòng nhập sđt: ");
//console.log("số vừa lưu: ",typeof phonneNumber);

//xuất dữ liệu theo dạng hộp thoại
//alert("Xin chào các bạn")

//Lấy xác nhận từ người dùng
let isConfirm = confirm("Bạn có chắc chắn muốn đăng xuất không: ");
console.log("isConfirm: ", isConfirm);

// chuyển đổi dữ liệu tường minh
  //tư số sang chuỗi
let thirdNumber = "20";
console.log("Kiểu dữ liệu: ", String(thirdNumber));

  // từ chuỗi sang số
let numberString = "1234";
//console.log("kết quả chuyển đổi: ", Number(numberString));
//console.log("kết quả chuyển đổi: ", parseInt(numberString));
console.log("kết quả chuyển đổi: ", +numberString);

//Chuyển đổi từ 1 giá trị cụ thể thành kiểu boolean
console.log("Kết quả chuyển đổi: ", Boolean(1)); //true
console.log("Kết quả chuyển đổi: ", Boolean(0)); //false
console.log("Kết quả chuyển đổi: ", Boolean("")); //false
console.log("Kết quả chuyển đổi: ", Boolean(null)); //false
console.log("Kết quả chuyển đổi: ", Boolean(undefined)); //false
console.log("Kết quả chuyển đổi: ", Boolean(false)); //false
console.log("Kết quả chuyển đổi: ", Boolean(NaN)); //false

//Đối tượng Math
console.log("Giá trị của Pi: ", Math.PI);
console.log("Số randum: ", Math.random()); // 0 -> 1
console.log("Làm tròn trên số: ", Math.ceil(2.1)); // 3
console.log("Làm tròn dưới số: ", Math.floor(2.9)); // 2
console.log("Làm tròn khi thập phân số: ", Math.round(2.5)); // 3