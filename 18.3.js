let todoListDb = JSON.parse(localStorage.getItem("todoDb"));
let ul = document.getElementById("myUL");
let add = document.getElementById("addBtn");
let input = document.getElementById("myInput");

render();

add.onclick = function () {
  
  input.value;

  let newTodo = {
    id: todoListDb[todoListDb.length - 1].id + 1,
    content: input.value,
    status: false,
  };
  
  todoListDb.push(newTodo);
  
  localStorage.setItem("todoDb", JSON.stringify(todoListDb));
  console.log(todoListDb);
  console.log();
  ul.innerHTML = "";
  render();
  input.value = "";
};

function render() {
  for (let i in todoListDb) {
    let li;
    if (todoListDb[i].status === true) {
      li = `<li data-index=${i} class="list-item checked">
      ${todoListDb[i].content}
      <span class="close">×</span>
      </li>`;
    } else {
      li = `<li data-index=${i} class="list-item">
      ${todoListDb[i].content}
      <span class="close">×</span>
      </li>`;
    }
    ul.innerHTML = ul.innerHTML + li;
  }
  
  let liList = document.getElementsByClassName("list-item");
  for (let i = 0; i < liList.length; i = i + 1) {
    liList[i].onclick = function () {
      
      let index = +liList[i].getAttribute("data-index");
     
      todoListDb[index].status = !todoListDb[index].status;
      
      ul.innerHTML = "";
      render();
    };
  }
 
  let spanList = document.getElementsByClassName("close");
  for (let i = 0; i < spanList.length; i = i + 1) {
    spanList[i].onclick = function (event) {
      console.log(spanList[i]);
     
     
      event.stopPropagation();
      
      let deleteIndex = +spanList[i].parentElement.getAttribute("data-index");
      
      todoListDb.splice(deleteIndex, 1);
      
      ul.innerHTML = "";
      render();
    };
  }
}




let result = localStorage.getItem("demo");

localStorage.setItem("description", "Hello world");
localStorage.setItem("isLogin", true);



let db = JSON.parse(localStorage.getItem("todoDb"));
console.log(db);