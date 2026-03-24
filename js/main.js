AOS.init({
        duration: 1000,
        once: true
      });

      const backToTopBtn = document.getElementById("backToTop");

      // Show button on scroll
      window.addEventListener("scroll", function () {
        if (window.scrollY > 300) {
          backToTopBtn.style.display = "flex";
        } else {
          backToTopBtn.style.display = "none";
        }
      });

      // Scroll to top
      backToTopBtn.addEventListener("click", function () {
        window.scrollTo({
          top: 0,
          behavior: "smooth"
        });
      });

fetch('assets/data.json')
  .then(res => res.json())
  .then(data => {

    const container = document.getElementById("dynamicSections");

    data.forEach((item, index) => {

      const isReverse = index % 2 !== 0;

      const section = `
        <section class="section ${isReverse ? 'bg-light' : ''}">
          <div class="container">
            <div class="row align-items-center ${isReverse ? 'flex-md-row-reverse' : ''}">
              
              <div class="col-md-4" data-aos="${isReverse ? 'fade-left' : 'fade-right'}">
                <img src="${item.image}" class="img-fluid hero-image">
              </div>
              <div class="col-md-1">&nbsp;</div>
              <div class="col-md-6" data-aos="${isReverse ? 'fade-right' : 'fade-left'}">
                <h3 class="item-heading">${item.heading}</h3>
                <h1 class="item-title">${item.title}</h1>
                <p class="item-description">${item.description}</p>
                <p>
                  <button class="btn-orange">Discover More</button>
                </p>
              </div>

            </div>
          </div>
        </section>
      `;

      container.innerHTML += section;
    });

  })
  .catch(error => {
    console.error("Error loading JSON:", error);
  });


  fetch('assets/products.json')   // your JSON file name
  .then(res => res.json())
  .then(data => {

    const container = document.getElementById("productContainer");

    data.forEach(item => {

      const productHTML = `
        <div class="col-md-4 mb-4" data-aos="fade-up" data-aos-delay="${item.delay}">
          <img src="${item.image}" class="img-fluid rounded shadow">
        </div>
      `;

      container.innerHTML += productHTML;
    });

  })
  .catch(err => console.error("Error loading products:", err));

fetch('assets/whatwedo.json')
  .then(res => res.json())
  .then(data => {

    const container = document.getElementById("cardContainer");

    data.forEach(item => {

      const cardHTML = `
        <div class="col-md-3 mb-4" data-aos="${item.animation}">
          <div class="card h-100 shadow border-0 rounded-5">
            <img src="${item.image}" class="card-img-top">
            <div class="card-body text-center">
              <h5 class="card-title">${item.title}</h5>
              <p class="card-text">${item.description}</p>
            </div>
          </div>
        </div>
      `;

      container.innerHTML += cardHTML;
    });

  })
  .catch(err => console.error("Error loading cards:", err));

  fetch('assets/about.json')
  .then(res => res.json())
  .then(data => {

    const aboutContainer = document.getElementById('aboutSection');
    const featuresContainer = document.getElementById('aboutCards');

    data.forEach(section => {

      // ✅ ABOUT SECTION
      if (section.type === "about") {
        aboutContainer.innerHTML = `
          <div class="row align-items-center">
            
            <div class="col-md-6" data-aos="${section.animation}">
              <h3 class="item-heading">${section.heading}</h3>
              <h1 class="item-title">${section.title}</h1>
              <p class="item-description">${section.description}</p>
            </div>

            <div class="col-md-1"></div>

            <div class="col-md-4" data-aos="${section.animation}">
              <img src="${section.image}" class="img-fluid hero-image">
            </div>

          </div>
        `;
      }

      // ✅ FEATURES (Vision / Mission / Values)
      if (section.type === "features") {
        section.items.forEach(item => {
          featuresContainer.innerHTML += `
            <div class="col-md-4">
              <div class="card py-4 text-center h-100 shadow">
                <div class="card-body">
                  <p>
                    <i class="bi ${item.icon} fs-1 text-primary"></i>
                  </p>
                  <h3>${item.title}</h3>
                  <p class="pt-3">${item.description}</p>
                </div>
              </div>
            </div>
          `;
        });
      }

    });

  })
  .catch(err => console.error('Error loading JSON:', err));


fetch('assets/cropboster.json')
  .then(res => res.json())
  .then(data => {

    const aboutContainer = document.getElementById('cropSection');

    data.forEach(section => {


      if (section.type === "crops") {
        aboutContainer.innerHTML = `
          <div class="row align-items-center">
            <div class="col-md-4" data-aos="${section.animation}">
              <img src="${section.image}" class="img-fluid hero-image">
            </div>
            <div class="col-md-1"></div>
            <div class="col-md-6" data-aos="${section.animation}">
              <h3 class="item-heading">${section.heading}</h3>
              <h1 class="item-title">${section.title}</h1>
              <p class="item-description">${section.description}</p>
            </div>
          </div>
        `;
      }

    });

  })
  .catch(err => console.error('Error loading JSON:', err));


  fetch('assets/ladygrow.json')
  .then(res => res.json())
  .then(data => {

    const aboutContainer = document.getElementById('ladygrowSection');

    data.forEach(section => {

     if (section.type === "ladygrow") {
        aboutContainer.innerHTML = `
          <div class="row align-items-center">

            <div class="col-md-3" data-aos="${section.animation}">
              <img src="${section.image1}" class="img-fluid hero-image">
            </div> 
            <div class="col-md-3" data-aos="${section.animation}">
              <img src="${section.image2}" class="img-fluid hero-image">
            </div>           
            <div class="col-md-6 ps-5" data-aos="${section.animation}">
              <h3 class="item-heading">${section.heading}</h3>
              <h1 class="item-title">${section.title}</h1>
              <p class="item-description">${section.description}</p>
            </div>

          </div>
        `;
      }

    });

  })
  .catch(err => console.error('Error loading JSON:', err));


document.addEventListener("DOMContentLoaded", function () {
  const currentPage = window.location.pathname.split("/").pop();

  document.querySelectorAll(".nav-link").forEach(link => {
    const linkPage = link.getAttribute("href");

    if (linkPage === currentPage) {
      link.classList.add("nav-link-active");
    }
  });
});

