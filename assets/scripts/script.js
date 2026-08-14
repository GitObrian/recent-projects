    $(document).ready(function () {
      // Data Array
      const featuredProjectIndexes = [2, 9, 5];

      const projects = [
        {
          id: 1,
          title: "AELSLAGID",
          description: "Architecture, Engineering, Land Surveying, Landscape Architecture, Geoscience and Interior Design.",
          image: "assets/imgs/aelsgid.jpg",
          urlDisplay: "aelslagid.mn.gov",
          link: "https://mn.gov/aelslagid/"
        },
        {
          id: 2,
          title: "BOA",
          description: "Board of Accountancy.",
          image: "assets/imgs/boa.jpg",
          urlDisplay: "boa.mn.gov",
          link: "https://mn.gov/boa/"
        },
        {
          id: 3,
          title: "BOSA",
          description: "Board Of School Administrators.",
          image: "assets/imgs/bosa.jpg",
          urlDisplay: "mn.gov/bosa",
          link: "https://stage.wcm.mnit.mn.gov/bosa/"
        },
        {
          id: 4,
          title: "GRANTS",
          description: "Grant management and distribution systems.",
          image: "assets/imgs/grants.jpg",
          urlDisplay: "mn.gov/grants",
          link: "https://mn.gov/grants/"
        },
        {
          id: 5,
          title: "MnGeo",
          description: "Minnesota Geospatial Information Office.",
          image: "assets/imgs/mngeo.jpg",
          urlDisplay: "mn.gov/mngeo",
          link: "https://mn.gov/mngeo/"
        },
        {
          id: 6,
          title: "MNNG",
          description: "Minnesota National Guard.",
          image: "assets/imgs/mnng.jpg",
          urlDisplay: "mn.gov/mnng",
          link: "https://mn.gov/mnng/"
        },
        {
          id: 7,
          title: "OBFC",
          description: "Office of the Ombuds for Corrections.",
          image: "assets/imgs/obfc.jpg",
          urlDisplay: "mn.gov/obfc",
          link: "https://mn.gov/obfc/"
        },
        {
          id: 8,
          title: "OEMS",
          description: "The Office of Emergency Medical Services.",
          image: "assets/imgs/oems.jpg",
          urlDisplay: "mn.gov/oems",
          link: "https://mn.gov/oems/"
        },
        {
          id: 9,
          title: "OEOA",
          description: "The Office of Equity, Opportunity, and Accessibility.",
          image: "assets/imgs/oeoa.jpg",
          urlDisplay: "mn.gov/oeoa",
          link: "https://mn.gov/oeoa/"
        },
        {
          id: 10,
          title: "PERB",
          description: "Public Employment Relations Board.",
          image: "assets/imgs/perb.jpg",
          urlDisplay: "mn.gov/perb",
          link: "https://mn.gov/perb/"
        },
        {
          id: 11,
          title: "PUC",
          description: "Public Utilities Commission.",
          image: "assets/imgs/puc.jpg",
          urlDisplay: "mn.gov/puc",
          link: "https://mn.gov/puc/"
        },
        {
          id: 12,
          title: "Sandbox Homepage",
          description: "Internal sandbox testing environment.",
          image: "assets/imgs/sandbox.jpg",
          urlDisplay: "sandbox.internal",
          link: "https://stage.wcm.mnit.mn.gov/sandbox/index.jsp"
        }
      ];

      let currentIndex = 0;

      function renderFeaturedProjects() {
        const $featuredList = $('#featured-list');
        $featuredList.empty();

        featuredProjectIndexes.forEach((index) => {
          const project = projects[index];
          const $item = $(`
            <button class="project-item featured-item" data-index="${index}">
              <span class="item-title"> <span class="featured-star">★</span> ${project.title} </span>
            </button>
          `);
          $featuredList.append($item);
        });
      }

      // Populate Sidebar Navigation
      function renderSidebar() {
        const $list = $('#project-list');
        $list.empty();

        projects.forEach((project, index) => {
          const $item = $(`
            <button class="project-item" data-index="${index}">
              <span class="item-title">${project.title}</span>
            </button>
          `);
          $list.append($item);
        });
      }

      // Update Active Slide Data in Drawer
      function updateSlide(index) {
        const project = projects[index];
        
        // Visual transition on content switch
        $('.carousel-stage').css('opacity', 0.3);

        setTimeout(() => {
          $('#carousel-img').attr('src', project.image);
          $('#carousel-title').text(project.title);
          $('#carousel-description').text(project.description || '');
          $('#carousel-link').attr('href', project.link);
          $('#browser-url').text(project.urlDisplay);
          
          const total = projects.length.toString().padStart(2, '0');
          const current = (index + 1).toString().padStart(2, '0');
          $('#carousel-counter').text(`${current} / ${total}`);

          $('.carousel-stage').css('opacity', 1);
        }, 120);
      }

      // Drawer Triggers
      function openDrawer(index = 0) {
        currentIndex = index;
        updateSlide(currentIndex);
        $('#carousel-drawer').addClass('is-open');
        $('#drawer-backdrop').addClass('is-visible');
        $('.sidebar').removeClass('mobile-open');
      }

      function closeDrawer() {
        $('#carousel-drawer').removeClass('is-open');
        $('#drawer-backdrop').removeClass('is-visible');
      }

      // Navigation Logic (Manual Carousel)
      function nextSlide() {
        currentIndex = (currentIndex + 1) % projects.length;
        updateSlide(currentIndex);
      }

      function prevSlide() {
        currentIndex = (currentIndex - 1 + projects.length) % projects.length;
        updateSlide(currentIndex);
      }

      // Event Binding
      $('#open-drawer-btn').on('click', function () {
        openDrawer(0);
      });

      $('#close-drawer-btn, #drawer-backdrop').on('click', function () {
        closeDrawer();
      });

      $(document).on('click', '.project-item', function () {
        const index = parseInt($(this).data('index'), 10);
        openDrawer(index);
      });

      $('#next-btn').on('click', nextSlide);
      $('#prev-btn').on('click', prevSlide);

      // Keyboard Controls
      $(document).on('keydown', function (e) {
        if (!$('#carousel-drawer').hasClass('is-open')) return;

        if (e.key === 'Escape') closeDrawer();
        if (e.key === 'ArrowRight') nextSlide();
        if (e.key === 'ArrowLeft') prevSlide();
      });

      // Initialize
      renderFeaturedProjects();
      renderSidebar();
    });
