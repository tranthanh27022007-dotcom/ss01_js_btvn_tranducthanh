 let nameBook = prompt("Hãy nhập tên cuốn sách: ");
        let yearBook = Number (prompt("Hãy nhập năm xuất bản cuốn sách: "));
        let year = prompt("Hãy nhập năm hiện tại:");

        let ageBook = year - yearBook;

        console.log("Sách: ", nameBook);
        console.log("Năm xuất bản: ", yearBook);
        console.log(`Tuổi của sách: ${ageBook} năm`);