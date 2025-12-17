/**
* Template Name: QuickStart
* Template URL: https://bootstrapmade.com/quickstart-bootstrap-startup-website-template/
* Updated: Aug 07 2024 with Bootstrap v5.3.3
* Author: BootstrapMade.com
* License: https://bootstrapmade.com/license/
*/

(function() {
  "use strict";
  const images = [
    'assets/img/auto-smart-1.png',
    'assets/img/auto-smart-2.png',
    'assets/img/auto-smart-3.png'
  ];

  let currentIndex = 0;

  function changeImage() {
    const heroImg = document.getElementById('hero-img');
    currentIndex = (currentIndex + 1) % images.length; // Increment index and loop back to 0
    heroImg.src = images[currentIndex]; // Change the image source
  }

  // Change image every 2 seconds
  setInterval(changeImage, 2000);
  /**
   * Change header background image
   * @param {string} imagePath - The path to the image
   */
  function changeBackground(imagePath) {
    const header = document.getElementById('header');
    header.style.backgroundImage = 'url(' + imagePath + ')';
    header.style.backgroundSize = 'cover'; // Cover the entire background
    header.style.backgroundPosition = 'center'; // Center the image
  }

  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault(); // لمنع الانتقال الفوري
      const imagePath = this.getAttribute('data-bg');
      changeBackground(imagePath); // استدعاء الوظيفة

      const targetSection = this.getAttribute('href'); // الحصول على مسار القسم
      window.location.href = targetSection; // الانتقال إلى القسم
    });
  });

  /**
   * Apply .scrolled class to the body as the page is scrolled down
   */
  function toggleScrolled() {
    const selectBody = document.querySelector('body');
    const selectHeader = document.querySelector('#header');
    if (!selectHeader.classList.contains('scroll-up-sticky') && !selectHeader.classList.contains('sticky-top') && !selectHeader.classList.contains('fixed-top')) return;
    window.scrollY > 100 ? selectBody.classList.add('scrolled') : selectBody.classList.remove('scrolled');
  }

  document.addEventListener('scroll', toggleScrolled);
  window.addEventListener('load', toggleScrolled);

  /**
   * Mobile nav toggle
   */
  const mobileNavToggleBtn = document.querySelector('.mobile-nav-toggle');

  function mobileNavToogle() {
    document.querySelector('body').classList.toggle('mobile-nav-active');
    mobileNavToggleBtn.classList.toggle('bi-list');
    mobileNavToggleBtn.classList.toggle('bi-x');
  }
  mobileNavToggleBtn.addEventListener('click', mobileNavToogle);

  /**
   * Hide mobile nav on same-page/hash links
   */
  document.querySelectorAll('#navmenu a').forEach(navmenu => {
    navmenu.addEventListener('click', () => {
      if (document.querySelector('.mobile-nav-active')) {
        mobileNavToogle();
      }
    });
  });

  /**
   * Toggle mobile nav dropdowns
   */
  document.querySelectorAll('.navmenu .toggle-dropdown').forEach(navmenu => {
    navmenu.addEventListener('click', function(e) {
      e.preventDefault();
      this.parentNode.classList.toggle('active');
      this.parentNode.nextElementSibling.classList.toggle('dropdown-active');
      e.stopImmediatePropagation();
    });
  });

  /**
   * Preloader
   */
  const preloader = document.querySelector('#preloader');
  if (preloader) {
    window.addEventListener('load', () => {
      preloader.remove();
    });
  }

  /**
   * Scroll top button
   */
  let scrollTop = document.querySelector('.scroll-top');

  function toggleScrollTop() {
    if (scrollTop) {
      window.scrollY > 100 ? scrollTop.classList.add('active') : scrollTop.classList.remove('active');
    }
  }
  scrollTop.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

  window.addEventListener('load', toggleScrollTop);
  document.addEventListener('scroll', toggleScrollTop);

  /**
   * Animation on scroll function and init
   */
  function aosInit() {
    AOS.init({
      duration: 600,
      easing: 'ease-in-out',
      once: true,
      mirror: false
    });
  }
  window.addEventListener('load', aosInit);

  /**
   * Initiate glightbox
   */
  const glightbox = GLightbox({
    selector: '.glightbox'
  });

  /**
   * Frequently Asked Questions Toggle
   */
  document.querySelectorAll('.faq-item h3, .faq-item .faq-toggle').forEach((faqItem) => {
    faqItem.addEventListener('click', () => {
      faqItem.parentNode.classList.toggle('faq-active');
    });
  });

  /**
   * Init swiper sliders
   */
  function initSwiper() {
    document.querySelectorAll(".init-swiper").forEach(function(swiperElement) {
      let config = JSON.parse(
        swiperElement.querySelector(".swiper-config").innerHTML.trim()
      );

      if (swiperElement.classList.contains("swiper-tab")) {
        initSwiperWithCustomPagination(swiperElement, config);
      } else {
        new Swiper(swiperElement, config);
      }
    });
  }

  window.addEventListener("load", initSwiper);

  /**
   * Correct scrolling position upon page load for URLs containing hash links.
   */
  window.addEventListener('load', function(e) {
    if (window.location.hash) {
      if (document.querySelector(window.location.hash)) {
        setTimeout(() => {
          let section = document.querySelector(window.location.hash);
          let scrollMarginTop = getComputedStyle(section).scrollMarginTop;
          window.scrollTo({
            top: section.offsetTop - parseInt(scrollMarginTop),
            behavior: 'smooth'
          });
        }, 100);
      }
    }
  });

  /**
   * Navmenu Scrollspy
   */
  let navmenulinks = document.querySelectorAll('.navmenu a');

  function navmenuScrollspy() {
    navmenulinks.forEach(navmenulink => {
      if (!navmenulink.hash) return;
      let section = document.querySelector(navmenulink.hash);
      if (!section) return;
      let position = window.scrollY + 200;
      if (position >= section.offsetTop && position <= (section.offsetTop + section.offsetHeight)) {
        document.querySelectorAll('.navmenu a.active').forEach(link => link.classList.remove('active'));
        navmenulink.classList.add('active');
      } else {
        navmenulink.classList.remove('active');
      }
    });
  }

  window.addEventListener('load', navmenuScrollspy);
  document.addEventListener('scroll', navmenuScrollspy);

  /**
   * Toggle details on click
   */
/**
 * Toggle details on click
 */
function toggleDetails(event) {
  event.preventDefault(); // يمنع الانتقال إلى الرابط
  const details = event.target.closest('.service-item').querySelector('.details');
  if (details) {
      details.style.display = details.style.display === 'none' ? 'block' : 'none';
  }
}

// إضافة مستمع حدث لرابط "أعرف أكثر"
document.querySelectorAll('.read-more').forEach(link => {
  link.addEventListener('click', toggleDetails);
});
//  Toggle read more text

function toggleReadMore(event) {
  event.preventDefault(); // يمنع الانتقال إلى الرابط
  const longTextElements = document.querySelectorAll('.long-text');
  longTextElements.forEach(element => {
      element.style.display = (element.style.display === 'none' || element.style.display === '') ? 'block' : 'none';
  });
  const readMoreButton = event.currentTarget;
  readMoreButton.querySelector('span').textContent = readMoreButton.querySelector('span').textContent.includes('اقرأ المزيد') ? 'اقرأ أقل' : 'اقرأ المزيد';
}

// إضافة مستمع حدث لزر "اقرأ المزيد"
document.querySelectorAll('.read-more-text').forEach(button => {
  button.addEventListener('click', toggleReadMore);
});
  // كود عرض المدونات
// كود عرض المدونات
const blogs = document.querySelectorAll('.blogs');
const totalBlogs = blogs.length;
const blogsToShow = 3; // عدد المدونات التي نريد عرضها في كل مرة
let currentBlogIndex = 0;
let interval;

// دالة لعرض المدونات
function showBlogs() {
    // إخفاء جميع البطاقات
    blogs.forEach(blog => blog.style.display = 'none');

    // عرض الثلاث بطاقات الحالية
    for (let i = currentBlogIndex; i < currentBlogIndex + blogsToShow; i++) {
        if (i < totalBlogs) {
            blogs[i].style.display = 'block'; // عرض البطاقة
        }
    }

    currentBlogIndex = (currentBlogIndex + blogsToShow) % totalBlogs; // تحديث الفهرس
}

// دالة لإيقاف العرض التلقائي
function stopAutoShow() {
    clearInterval(interval);
}

// دالة لإعادة بدء العرض التلقائي
function startAutoShow() {
    interval = setInterval(showBlogs, 5000);
}

// عرض المدونات عند التحميل
showBlogs();
startAutoShow();

// إضافة مستمع للأحداث لتوقف العرض عند التفاعل مع المدونات
blogs.forEach(blog => {
    blog.addEventListener('mouseover', stopAutoShow);
    blog.addEventListener('mouseout', startAutoShow);
});
const swiper = new Swiper('.swiper', {
  direction: 'horizontal',
  loop: true,

  // Autoplay settings
  autoplay: {
      delay: 3000, // زمن الانتقال بين الشرائح بالميلي ثانية
      disableOnInteraction: false, // لا يتوقف عند التفاعل
  },

  // Navigation arrows
  navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev',
  },

  // Breakpoints
  breakpoints: {
      320: {
          slidesPerView: 1,
          spaceBetween: 20,
      },
      640: {
          slidesPerView: 2,
          spaceBetween: 20,
      },
      768: {
          slidesPerView: 3,
          spaceBetween: 40,
      },
  },
});
const swiperFag = new Swiper('.swiper-container', {
  slidesPerView: 1, // عدد الشرائح المعروضة
  spaceBetween: 370, // المسافة بين الشرائح
  autoplay: {
      delay: 5000, // وقت الانتقال إلى الشريحة التالية (بالمللي ثانية)
      disableOnInteraction: false, // استمرار التشغيل حتى بعد التفاعل
  },
  navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev',
  },
  loop: true, // التكرار في السلايدر
});

// تفعيل عرض المحتوى عند النقر
document.querySelectorAll('.faq-toggle').forEach(toggle => {
  toggle.addEventListener('click', function() {
      const parent = this.parentElement;
      parent.classList.toggle('active');
  });
});




})();