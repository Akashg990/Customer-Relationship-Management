


function loadPage(page)
{
    const msg = document.getElementById('helrender');
    const navi = document.getElementById('rendernav');
    fetch(`${page}`)
    .then(response =>
    {
        if(!response.ok) throw new Error ("Page not Found");
        return response.text();
    }
    )
    .then(html =>
        {
            navi.innerHTML = '';

            if(page == 'contact.html')
            {
                msg.innerHTML = `<p style="margin-left= 10px">Contacts/></p>`;
                ShowNav('people.html');
            }
           
            
            
           
            document.getElementById('important').innerHTML = html;
             if(page == 'home.html')
             {
                 msg.innerHTML = `<p>Welcome</>`;
                  initHomePage();
             }
              if(page == 'activity.html')
             {
                msg.innerHTML = `<p>Acitivity</p>`;
                initActivityPage();
             }
              if ( page == 'deal.html')
            {
                 msg.innerHTML = `<p>Deal</>`;
                 initDealPage();
            }
            if (page.includes("inbox.html")) { msg.innerHTML = `<p>Inbox</p>`;
  initInboxPage();
}
        }
    )
    .catch(error =>
    {
        document.getElementById('important').innerHTML = `<p style="color:red";>${error}</p>`
    }
    )
}

window.addEventListener('DOMContentLoaded', ()=>
{
    loadPage('home.html')
});


function ShowNav(page) {
    const content = document.getElementById('contbody');
    const mesg = document.getElementById('rendernav');
      if (page === 'contact.html') {
    fetch('contact.html')
      .then(res => res.text())
      .then(html => {
        document.getElementById('important').innerHTML = html;

        // 🔥 LOAD PEOPLE BY DEFAULT
        loadContactChild('people.html');
      });
    return;
  }

  // If a contact sub-page is clicked (People / Org / Timeline)
  loadContactChild(page);
    fetch(page)
        .then(response => {
            if (!response.ok) throw new Error("Page not found");
            return response.text();
        })
        .then(html => {
            content.innerHTML = html;

            
            if (page.includes("people.html")) {
        initPeoplePage();
         mesg.innerHTML = `<h4>People</h4>`;
      }
      if (page.includes("organ.html"))
        { mesg.innerHTML = `<h4>organization</>`
            initOrganizationPage()
        } ;
           
            if(page == 'timeline.html')
            {
                mesg.innerHTML = `<h4>Timeline</h4>`;
            }
        })
        .catch(err => {
            content.innerHTML = `<p style="color:red">${err}</p>`;
            console.error(err);
        });
}

// Optional: load default page on page load
window.addEventListener('DOMContentLoaded', () => {
    ShowNav('people.html');
});

function loadContactChild(page) {
  fetch(page)
    .then(res => res.text())
    .then(html => {
      document.getElementById('contbody').innerHTML = html;

      // Init JS per page
      if (page.includes('people.html')) initPeoplePage();
      if (page.includes('organ.html')) initOrganizationPage();
    });
}





