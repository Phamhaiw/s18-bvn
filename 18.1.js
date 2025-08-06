let students = [
  {
    id: 1,
    name: "Nguyễn Văn A",
    gender: "nam",
    age: 20,
    mark: 8,
  },
  {
    id: 2,
    name: "Trần Thị B",
    gender: "nữ",
    age: 19,
    mark: 9,
  },
  {
    id: 3,
    name: "Lê Văn C",
    gender: "nam",
    age: 21,
    mark: 7.5,
  },
];

const tableBody = document.querySelector("#studentTable tbody");



// bài 1:Truy xuất thuộc tính

console.log("ID:", students.id);
console.log("Tên:", students.name);
console.log("Giới tính:", students.gender);
console.log("Tuổi:", students.age);
console.log("Điểm:", students.mark);
console.log("--------------------");
// bài 2: Tạo đối tượng "newStudent"


let newStudent = {
  id: 4,
  name: "Trần Thị B",
  gender: "nam",
  age: 18,
  mark: 9.5
};


students.push(newStudent);


newP();

//bài 3: tìm học sinh có điểm cao nhất
let topStudent = students[0];
for (i = 0; i < students.length; i++){
  if (students[i].mark > topStudent.mark)
    topStudent = students[i];
};
console.log(topStudent);


function newP() {
  students.forEach((student) => {
  const row = document.createElement("tr");

  row.innerHTML = `
    <td>${student.id}</td>
    <td>${student.name}</td>
    <td>${student.gender}</td>
    <td>${student.age}</td>
    <td>${student.mark}</td>
  `;

  tableBody.appendChild(row);
});};