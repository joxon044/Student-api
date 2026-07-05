const user = document.querySelector(".input_1");
const phone = document.querySelector(".input_2");
const group = document.querySelector(".input_3");
const addbtn = document.querySelector(".btn");
const editBtn = document.querySelector(".btn_2");
const tabelbody = document.querySelector("tbody");
const jami = document.querySelector(".texts_btn");

editBtn.style.display = "none";
addbtn.style.display = "block";

let users = JSON.parse(localStorage.getItem("users")) || [];
let editId = null;

function saveUsers() {
  localStorage.setItem("users", JSON.stringify(users));
}

function renderUser() {
  let html = "";

  users.forEach((item, index) => {
    html += `
      <tr class="tr_2">
        <td>${index + 1}</td>
        <td>${item.username}</td>
        <td>${item.number}</td>
        <td>${item.group}</td>
        <td>
          <i class="fa-solid fa-pen-to-square" onclick="editUser(${item.id})"></i>
          <i class="fa-solid fa-trash" onclick="deleteUser(${item.id})"></i>
        </td>
      </tr>
    `;
  });

  tabelbody.innerHTML = html;
  jami.textContent = `Jami: ${users.length}`;
}

renderUser();

function clearForm() {
  user.value = "";
  phone.value = "";
  group.value = "";
}

function addUser() {
  if (
    user.value.trim() === "" ||
    phone.value.trim() === "" ||
    group.value.trim() === ""
  ) {
    alert("Ro'yxatni to'ldiring!");
    return;
  }

  const newUser = {
    id: Date.now(),
    username: user.value,
    number: phone.value,
    group: group.value,
  };

  users.push(newUser);
  saveUsers();
  renderUser();
  clearForm();
}

addbtn.addEventListener("click", addUser);

function deleteUser(id) {
  users = users.filter((item) => item.id !== id);
  saveUsers();
  renderUser();
}

function editUser(id) {
  const found = users.find((item) => item.id === id);

  user.value = found.username;
  phone.value = found.number;
  group.value = found.group;

  editId = id;

  editBtn.style.display = "block";
  addbtn.style.display = "none";
}

function saveEdit() {
  users = users.map((item) => {
    if (item.id === editId) {
      return {
        ...item,
        username: user.value,
        number: phone.value,
        group: group.value,
      };
    }
    return item;
  });

  saveUsers();
  renderUser();
  clearForm();

  editBtn.style.display = "none";
  addbtn.style.display = "block";
}

editBtn.addEventListener("click", saveEdit);
