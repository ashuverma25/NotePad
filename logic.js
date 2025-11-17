let listContainer = document.querySelector(".items");
let button = document.querySelector(".add");
let input = document.querySelector(".input");

button.addEventListener("click", function () {
  const data = input.value.trim();
  if (!data) {
    alert("Task description cannot be empty.");
    return;
  }
  let li = document.createElement("li");
  listContainer.appendChild(li);
  li.classList.add("list");
  li.innerHTML = `<span class="list_data">${data}</span>
              <button class="del"><h3>X</h3></button>`;
  input.value='';
  let delBut = document.querySelector(".del")
  delBut.addEventListener("click", function(){
    li.remove();
  })
});
