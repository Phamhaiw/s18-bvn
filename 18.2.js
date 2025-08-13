let products = [
  {id: 1, name: 'Milk', count: 100},
  {id: 2, name: 'Orange', count: 100},
  {id: 3, name: 'Butter', count: 100},
]
// Thêm đối tượng
let newProduct = {id: 4, name: 'Banana', count: 100};
products.push(newProduct);
console.log(products);

// Xóa đối tượng có id là 2

let indexToDelete = products.findIndex(product => product.id ===2);
if (indexToDelete !== -1){
  products.splice(indexToDelete, 1)
};
console.log(products);

// Truy vấn đối tượng id là 3, cập nhập lại giá trị

let updateProduct = products.find(product => product.id ===3);
if (updateProduct !== -1){
  updateProduct.count = 0;
};

// tìm từ Butter
let keyword = 'Butter';
let findProduct = products.some(p =>p.name = keyword);
if (findProduct) {
  console.log('Từ khóa "Butter" được tìm thấy trong mảng.');
} else {
  console.log('Không có dữ liệu bạn tìm kiếm');
};

