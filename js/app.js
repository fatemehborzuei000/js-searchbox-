  const userform = document.querySelector("#userform");
const cardsContainer = document.querySelector("#cards-container");
const searchinput = document.querySelector("#searchinput"); 

let users = JSON.parse(localStorage.getItem("users")) || [];


renderCards(users, cardsContainer);

userform.addEventListener("submit", (e) => {
    e.preventDefault();

    const newuser = {
        id: Date.now(), 
        fullName: userform.elements.fullname.value, 
        age: userform.elements.age.value,
        email: userform.elements.email.value
    };

    users.push(newuser);
    saveAndRender();    
    userform.reset();
});

function saveAndRender() {
    localStorage.setItem("users", JSON.stringify(users));
    renderCards(users, cardsContainer);
}

function renderCards(list, placeholder) {
    placeholder.innerHTML = ""; 

    list.forEach((user) => {
        const div = document.createElement("div");
        div.classList.add("card");

        div.innerHTML = `
            <h2>${user.fullName}</h2>
            <p>Age: ${user.age}</p>
            <p>Email: ${user.email}</p>
            <button class="delete-btn" data-id="${user.id}">Delete</button>
        `;
   
        placeholder.appendChild(div);
        console.log(`Hello dear ${user.fullName}, welcome!`);
    });
}


cardsContainer.addEventListener("click", (e) => {
    if (e.target.classList.contains("delete-btn")) {
        const idToDelete = Number(e.target.getAttribute("data-id"));
        deleteUser(idToDelete);
    }
});

function deleteUser(id) {
    users = users.filter((user) => user.id !== id);
    saveAndRender();
}


searchinput.addEventListener("input", (e) => {
  const userkeyword = e.target.value.toLowerCase();

  
  const filteredusers = users.filter((user) =>
    user.fullName.toLowerCase().includes(userkeyword)
  );

  
  renderCards(filteredusers, cardsContainer);

  console.log("Filtered users:", filteredusers);
});
