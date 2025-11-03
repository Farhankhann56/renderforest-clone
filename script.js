// Tab switching
const tabs = document.querySelectorAll('.nav-link');
const contents = document.querySelectorAll('.tab-content');

tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    tabs.forEach(t => t.classList.remove('active'));
    contents.forEach(c => c.classList.remove('active'));

    tab.classList.add('active');
    const target = document.getElementById(tab.dataset.tab);
    target.classList.add('active');
  });
});


// Hamburger button and sidebar/overlay controls
const hamburger = document.querySelector('.hamburger');
const sidebarNav = document.getElementById('sidebarNav');
const sidebarOverlay = document.getElementById('sidebarOverlay');

//function to open side bar
function openSidebar() {
  sidebarNav.classList.add('open');
  sidebarOverlay.classList.add('active');
}
//close kelye
function closeSidebar() {
  sidebarNav.classList.remove('open');
  sidebarOverlay.classList.remove('active');
}
if (hamburger && sidebarNav && sidebarOverlay) {
  hamburger.addEventListener('click', (e) => {
    e.stopPropagation();
    

    if (!sidebarNav.classList.contains('open')) {
      openSidebar();
    } else {
      closeSidebar();
    }
  });
  sidebarOverlay.addEventListener('click', () => {
    closeSidebar();
  });

  //side bar ke andr click kro event ko body tk na jny du
  sidebarNav.addEventListener('click', (e) => {
    e.stopPropagation();
   

  });

  //when user click out of sidebar to close kro
  document.body.addEventListener('click', function(event) {
    if (
      sidebarNav.classList.contains('open') &&
      !sidebarNav.contains(event.target) &&
      !hamburger.contains(event.target)
    ) {
      closeSidebar();
    }
  });
  window.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
      closeSidebar();
    }
  });
}



window.addEventListener("scroll", function() {
  const navbar = document.querySelector(".navbar");
  if (window.scrollY > 10) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});