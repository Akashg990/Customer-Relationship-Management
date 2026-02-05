function initHomePage() {
  // Safety check (SPA)
  const peopleEl = document.getElementById("totalPeople");
  if (!peopleEl) return;

  // 1️⃣ Total People
  peopleEl.textContent = peopleData.length;

  // 2️⃣ Total Organizations
  document.getElementById("totalOrgs").textContent =
    organizationData.length;

  // 3️⃣ Calculate Open & Closed Deals
  let openDeals = 0;
  let closedDeals = 0;

  organizationData.forEach(org => {
    openDeals += org.opened;
    closedDeals += org.closed;
  });

  document.getElementById("openDeals").textContent = openDeals;
  document.getElementById("closedDeals").textContent = closedDeals;
}
