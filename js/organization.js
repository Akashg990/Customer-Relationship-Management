function initOrganizationPage() {
  const list = document.getElementById("ttbody");
  const modal = document.getElementById("organizationModal");
  const openBtn = document.getElementById("openOrgModal");
  const closeBtn = document.getElementById("closeOrgModal");
  const form = document.getElementById("organizationForm");

  const orgName = document.getElementById("orgName");
  const orgOwner = document.getElementById("orgOwner");
  const orgDate = document.getElementById("orgDate");

  if (!list) return; // page not loaded

  function renderOrganizations() {
    list.innerHTML = "";

    organizationData.forEach(org => {
      list.innerHTML += `
       <tr class ="brow">
         <td>${org.name}</td>
         <td>${org.owner}</td>
         <td>${org.closed}</td>
         <td>${org.opened}</td>

         <td>${org.addedOn}</td>
         <td><button onclick="deletePerson(${org.id})">Delete</button></td>
         </tr>
      `;
    });
  }

  window.deleteOrganization = function (id) {
    organizationData = organizationData.filter(o => o.id !== id);
    renderOrganizations();
  };

  openBtn.onclick = () => modal.classList.remove("hidden");

  closeBtn.onclick = () => {
    modal.classList.add("hidden");
    form.reset();
  };

  form.onsubmit = e => {
    e.preventDefault();

    organizationData.push({
      id: Date.now(),
      name: orgName.value,
      owner: orgOwner.value,
      addedOn: orgDate.value
    });

    modal.classList.add("hidden");
    form.reset();
    renderOrganizations();
  };

  modal.addEventListener("click", e => {
    if (e.target === modal) {
      modal.classList.add("hidden");
      form.reset();
    }
  });

  renderOrganizations();
}
