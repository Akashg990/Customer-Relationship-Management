/* ===========================
   MAIN PAGE LOADER
=========================== */

function loadPage(page) {
  const message = document.getElementById("helrender");
  const navTitle = document.getElementById("rendernav");
  const mainContent = document.getElementById("important");

  fetch(page)
    .then(res => {
      if (!res.ok) throw new Error("Page not found");
      return res.text();
    })
    .then(html => {
      mainContent.innerHTML = html;
      navTitle.innerHTML = "";

      /* -------- PAGE SWITCH LOGIC -------- */

      if (page.includes("home.html")) {
        message.innerHTML = "<p>Welcome</p>";
        initHomePage?.();
      }

      if (page.includes("activity.html")) {
        message.innerHTML = "<p>Activity</p>";
        initActivityPage?.();
      }

      if (page.includes("deal.html")) {
        message.innerHTML = "<p>Deal</p>";
        initDealPage?.();
      }

      if (page.includes("contact.html")) {
        message.innerHTML = "<p>Contacts</p>";
        ShowNav("src/people.html"); // default sub-page
      }

      if (page.includes("inbox.html")) {
        message.innerHTML = "<p>Inbox</p>";
        initInboxPage?.();
      }
    })
    .catch(err => {
      mainContent.innerHTML = `<p style="color:red">${err.message}</p>`;
    });
}

/* ===========================
   CONTACT NAVIGATION
=========================== */

function ShowNav(page) {
  const content = document.getElementById("contbody");
  const title = document.getElementById("rendernav");

  fetch(page)
    .then(res => {
      if (!res.ok) throw new Error("Page not found");
      return res.text();
    })
    .then(html => {
      content.innerHTML = html;

      if (page.includes("people.html")) {
        title.innerHTML = "<h4>People</h4>";
        initPeoplePage?.();
      }

      if (page.includes("organ.html")) {
        title.innerHTML = "<h4>Organization</h4>";
        initOrganizationPage?.();
      }

      if (page.includes("timeline.html")) {
        title.innerHTML = "<h4>Timeline</h4>";
      }
    })
    .catch(err => {
      content.innerHTML = `<p style="color:red">${err.message}</p>`;
    });
}

/* ===========================
   INIT APP ON LOAD
=========================== */

window.addEventListener("DOMContentLoaded", () => {
  loadPage("src/home.html");  // default landing page
});
