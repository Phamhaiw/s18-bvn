document.addEventListener("DOMContentLoaded", () => {
  const studentNameInput = document.getElementById("studentName");
  const studentAgeInput = document.getElementById("studentAge");
  const studentClassInput = document.getElementById("studentClass");
  const addStudentBtn = document.getElementById("addStudentBtn");
  const studentList = document.getElementById("studentList");
  const searchInput = document.getElementById("searchInput");

  let students = []; // Mảng chứa danh sách sinh viên

  // Chức năng READ (Hiển thị danh sách)
  function renderStudents(filteredStudents = students) {
    studentList.innerHTML = "";
    filteredStudents.forEach((student, index) => {
      const row = document.createElement("tr");
      row.innerHTML = `
                <td>${student.name}</td>
                <td>${student.age}</td>
                <td>${student.class}</td>
                <td class="action-buttons">
                    <button class="edit-btn" data-index="${index}">Sửa</button>
                    <button class="delete-btn" data-index="${index}">Xóa</button>
                </td>
            `;
      studentList.appendChild(row);
    });
  }

  // Chức năng CREATE (Thêm sinh viên)
  function addStudent() {
    const name = studentNameInput.value.trim();
    const age = studentAgeInput.value.trim();
    const studentClass = studentClassInput.value.trim();

    if (name && age && studentClass) {
      students.push({
        name: name,
        age: age,
        class: studentClass,
      });
      studentNameInput.value = "";
      studentAgeInput.value = "";
      studentClassInput.value = "";
      renderStudents();
    }
  }

  // Chức năng DELETE (Xóa sinh viên)
  function deleteStudent(index) {
    if (confirm("Bạn có chắc chắn muốn xóa sinh viên này?")) {
      students.splice(index, 1);
      renderStudents();
    }
  }

  // Chức năng UPDATE (Sửa thông tin sinh viên)
  function editStudent(index) {
    const student = students[index];
    const newName = prompt("Nhập tên mới:", student.name);
    const newAge = prompt("Nhập tuổi mới:", student.age);
    const newClass = prompt("Nhập lớp mới:", student.class);

    if (newName !== null && newAge !== null && newClass !== null) {
      student.name = newName.trim();
      student.age = newAge.trim();
      student.class = newClass.trim();
      renderStudents();
    }
  }

  // Chức năng TÌM KIẾM
  function searchStudent() {
    const searchTerm = searchInput.value.toLowerCase();
    const filteredStudents = students.filter((student) =>
      student.name.toLowerCase().includes(searchTerm)
    );
    renderStudents(filteredStudents);
  }

  // Lắng nghe sự kiện
  addStudentBtn.addEventListener("click", addStudent);
  searchInput.addEventListener("input", searchStudent);

  studentList.addEventListener("click", (e) => {
    const target = e.target;
    const index = target.dataset.index;

    if (target.classList.contains("delete-btn")) {
      deleteStudent(index);
    } else if (target.classList.contains("edit-btn")) {
      editStudent(index);
    }
  });

  // Hiển thị danh sách ban đầu
  renderStudents();
});
