function initActivityPage() {
  const body = document.getElementById("activityBody");
  const modal = document.getElementById("activityModal");

  const openBtn = document.getElementById("openActivityModal");
  const closeBtn = document.getElementById("closeActivityModal");
  const form = document.getElementById("activityForm");

  if (!body) return;

  function renderActivities() {
    body.innerHTML = "";

    activityData.forEach(a => {
      body.innerHTML += `
        <tr>
          <td>${a.title}</td>
          <td>${a.type}</td>
          <td>${a.relatedName}</td>
          <td>${new Date(a.datetime).toLocaleString()}</td>
          <td class="${a.status === "Upcoming" ? "status-upcoming" : "status-completed"}">
            ${a.status}
          </td>
          <td>
            ${
              a.status === "Upcoming"
                ? `<button onclick="completeActivity(${a.id})">Mark Done</button>`
                : ""
            }
          </td>
        </tr>
      `;
    });
  }

  window.completeActivity = function (id) {
    const act = activityData.find(a => a.id === id);
    if (act) act.status = "Completed";
    renderActivities();
  };

  openBtn.onclick = () => modal.classList.remove("hidden");
  closeBtn.onclick = () => modal.classList.add("hidden");

  form.onsubmit = e => {
    e.preventDefault();

    activityData.push({
      id: Date.now(),
      title: activityTitle.value,
      type: activityType.value,
      relatedTo: activityRelatedTo.value,
      relatedName: relatedName.value,
      datetime: activityDate.value,
      status: "Upcoming"
    });

    modal.classList.add("hidden");
    form.reset();
    renderActivities();
  };

  renderActivities();
}
