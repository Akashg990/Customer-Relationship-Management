// function initPeoplePage() {
//   const peopleList = document.getElementById("peopleList");
//   const modal = document.getElementById("peopleModal");
//   const openBtn = document.getElementById("openModal");
//   const closeBtn = document.getElementById("closeModal");
//   const form = document.getElementById("personForm");

//   if (!peopleList) return; // page not loaded

//   function renderPeople() {
//     peopleList.innerHTML = "";
//     peopleData.forEach(person => {
//       peopleList.innerHTML += `
//         <div class="person-card">
//           <h3>${person.nameInput}</h3>
//           <p>Email: ${person.email}</p>
//           <p>Address: ${person.address}</p>
//           <button onclick="deletePerson(${person.id})">Delete</button>
//         </div>
//       `;
//     });
//   }

//   window.deletePerson = function (id) {
//     peopleData = peopleData.filter(p => p.id !== id);
//     renderPeople();
//   };

//   openBtn.onclick = () => modal.classList.remove("hidden");
//   closeBtn.onclick = () => modal.classList.add("hidden");

//   form.onsubmit = e => {
//     e.preventDefault();
//     peopleData.push({
//       id: Date.now(),
//       name: name.value,
//       email: email.value,
//       address: address.value
//     });
//     modal.classList.add("hidden");
//     form.reset();
//     renderPeople();
//   };
// modal.addEventListener("click", e => {
//   if (e.target === modal) {
//     modal.classList.add("hidden");
//   }
// });

//   renderPeople();
// }


function initPeoplePage() {
  const peopleList = document.getElementById("ttbody");
  const modal = document.getElementById("peopleModal");
  const openBtn = document.getElementById("openModal");
  const closeBtn = document.getElementById("closeModal");
  const form = document.getElementById("personForm");

  // ✅ Explicit input references (NO deprecated globals)
  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email");
  const addressInput = document.getElementById("address");

  if (!peopleList) return; // page not loaded

  function renderPeople() {
    peopleList.innerHTML = "";

    peopleData.forEach(person => {
      peopleList.innerHTML += `
         <tr class ="brow">
         <td>${person.name}</td>
         <td>${person.email}</td>
         <td>${person.address}</td>
         <td><button onclick="deletePerson(${person.id})">Delete</button></td>
         </tr>
      `;
    });
  }

  // Make delete accessible globally for onclick
  window.deletePerson = function (id) {
    peopleData = peopleData.filter(p => p.id !== id);
    renderPeople();
  };

  // Open modal
  openBtn.onclick = () => modal.classList.remove("hidden");

  // Close modal
  closeBtn.onclick = () => {
    modal.classList.add("hidden");
    form.reset();
  };

  // Submit form
  form.onsubmit = e => {
    e.preventDefault();

    peopleData.push({
      id: Date.now(),
      name: nameInput.value,
      email: emailInput.value,
      address: addressInput.value
    });

    modal.classList.add("hidden");
    form.reset();
    renderPeople();
  };

  // Close modal on backdrop click
  modal.addEventListener("click", e => {
    if (e.target === modal) {
      modal.classList.add("hidden");
      form.reset();
    }
  });

  // Initial render
  renderPeople();
}
