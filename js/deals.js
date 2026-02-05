function initDealPage() {
  const body = document.getElementById("dealBody");
  const modal = document.getElementById("dealModal");
  const openBtn = document.getElementById("openDealModal");
  const closeBtn = document.getElementById("closeDealModal");
  const form = document.getElementById("dealForm");

  if (!body) return;

  function renderDeals() {
    body.innerHTML = "";

    dealData
      .filter(d => d.status === "Ongoing")
      .forEach(deal => {
        body.innerHTML += `
          <tr>
            <td>${deal.title}</td>
            <td>${deal.relatedName}</td>
            <td>₹${deal.value.toLocaleString()}</td>
            <td>${deal.stage}</td>
            <td class="deal-open">Ongoing</td>
            <td>
              <button onclick="closeDeal(${deal.id})">Close</button>
            </td>
          </tr>
        `;
      });
  }

  window.closeDeal = function (id) {
    const deal = dealData.find(d => d.id === id);
    if (deal) deal.status = "Closed";
    renderDeals();
  };

  openBtn.onclick = () => modal.classList.remove("hidden");
  closeBtn.onclick = () => modal.classList.add("hidden");

  form.onsubmit = e => {
    e.preventDefault();

    dealData.push({
      id: Date.now(),
      title: dealTitle.value,
      relatedTo: dealRelatedTo.value,
      relatedName: dealRelatedName.value,
      value: Number(dealValue.value),
      stage: dealStage.value,
      status: "Ongoing",
      createdOn: new Date().toISOString().split("T")[0]
    });

    modal.classList.add("hidden");
    form.reset();
    renderDeals();
  };

  renderDeals();
}
