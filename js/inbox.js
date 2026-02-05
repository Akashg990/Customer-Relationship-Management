function initInboxPage() {
  const list = document.getElementById("mailList");
  const title = document.getElementById("mailTitle");
  const modal = document.getElementById("composeModal");

  if (!list) return;

  function render(folder) {
    title.textContent = folder.charAt(0).toUpperCase() + folder.slice(1);
    list.innerHTML = "";

    mailData
      .filter(m => m.folder === folder)
      .forEach(mail => {
        list.innerHTML += `
          <li class="mail-item">
            <div>
              <strong>${folder === "sent" ? mail.to : mail.from}</strong>
              <p>${mail.subject}</p>
            </div>
            <span>${mail.date}</span>
          </li>
        `;
      });
  }

  window.loadFolder = render;

  render("inbox");

  document.getElementById("composeBtn").onclick = () =>
    modal.classList.remove("hidden");

  document.getElementById("saveDraft").onclick = () => {
    mailData.push({
      id: Date.now(),
      from: "akash@crm.com",
      to: mailTo.value,
      subject: mailSubject.value,
      body: mailBody.value,
      folder: "draft",
      date: new Date().toLocaleString()
    });
    modal.classList.add("hidden");
    document.getElementById("mailForm").reset();
    render("draft");
  };

  document.getElementById("mailForm").onsubmit = e => {
    e.preventDefault();

    mailData.push({
      id: Date.now(),
      from: "akash@crm.com",
      to: mailTo.value,
      subject: mailSubject.value,
      body: mailBody.value,
      folder: "sent",
      date: new Date().toLocaleString()
    });

    modal.classList.add("hidden");
    e.target.reset();
    render("sent");
  };
}
