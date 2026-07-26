
    // On page load or when changing themes, best to add inline in `head` to avoid FOUC
    if (localStorage.getItem('color-theme') === 'dark' || (!('color-theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
        document.documentElement.classList.add('dark');
    } else {
        document.documentElement.classList.remove('dark')
    }




    var themeToggleDarkIcon = document.getElementById('theme-toggle-dark-icon');
var themeToggleLightIcon = document.getElementById('theme-toggle-light-icon');

// Change the icons inside the button based on previous settings
if (localStorage.getItem('color-theme') === 'dark' || (!('color-theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
    themeToggleLightIcon.classList.remove('hidden');
} else {
    themeToggleDarkIcon.classList.remove('hidden');
}

var themeToggleBtn = document.getElementById('theme-toggle');

themeToggleBtn.addEventListener('click', function() {

    // toggle icons inside button
    themeToggleDarkIcon.classList.toggle('hidden');
    themeToggleLightIcon.classList.toggle('hidden');

    // if set via local storage previously
    if (localStorage.getItem('color-theme')) {
        if (localStorage.getItem('color-theme') === 'light') {
            document.documentElement.classList.add('dark');
            localStorage.setItem('color-theme', 'dark');
        } else {
            document.documentElement.classList.remove('dark');
            localStorage.setItem('color-theme', 'light');
        }

    // if NOT set via local storage previously
    } else {
        if (document.documentElement.classList.contains('dark')) {
            document.documentElement.classList.remove('dark');
            localStorage.setItem('color-theme', 'light');
        } else {
            document.documentElement.classList.add('dark');
            localStorage.setItem('color-theme', 'dark');
        }
    }
    
});

// start animation
ScrollReveal().reveal('.hero-info' , {
    delay: 400 , //تاخير الظهور
    duration: 800,//مدة الحركة
    distance:'50px',//مقدار التحرك قبل الظهور
    origin: 'right',//الحركة
    easing:'ease-in-out'//نوع الحركة
});
ScrollReveal().reveal('.hero-img' , {
    delay: 400 , //تاخير الظهور
    duration: 800,//مدة الحركة
    distance:'50px',//مقدار التحرك قبل الظهور
    origin: 'left',//الحركة
    easing:'ease-in-out'//نوع الحركة
});
ScrollReveal().reveal('.boxes' , {
    delay: 400 , //تاخير الظهور
    duration: 800,//مدة الحركة
    distance:'50px',//مقدار التحرك قبل الظهور
    origin: 'bottom',//الحركة
    easing:'ease-in-out'//نوع الحركة
});

ScrollReveal().reveal('.categories' , {
    delay: 400 , //تاخير الظهور
    duration: 800,//مدة الحركة
    distance:'50px',//مقدار التحرك قبل الظهور
    origin: 'bottom',//الحركة
    easing:'ease-in-out'//نوع الحركة
});

ScrollReveal().reveal('.about' , {
    delay: 400 , //تاخير الظهور
    duration: 800,//مدة الحركة
    distance:'50px',//مقدار التحرك قبل الظهور
    origin: 'bottom',//الحركة
    easing:'ease-in-out'//نوع الحركة
});

ScrollReveal().reveal('.courses' , {
    delay: 400 , //تاخير الظهور
    duration: 800,//مدة الحركة
    distance:'50px',//مقدار التحرك قبل الظهور
    origin: 'bottom',//الحركة
    easing:'ease-in-out'//نوع الحركة
});

ScrollReveal().reveal('.faq' , {
    delay: 400 , //تاخير الظهور
    duration: 800,//مدة الحركة
    distance:'50px',//مقدار التحرك قبل الظهور
    origin: 'bottom',//الحركة
    easing:'ease-in-out'//نوع الحركة
});

ScrollReveal().reveal('.letter' , {
    delay: 400 , //تاخير الظهور
    duration: 800,//مدة الحركة
    distance:'50px',//مقدار التحرك قبل الظهور
    origin: 'bottom',//الحركة
    easing:'ease-in-out'//نوع الحركة
});

const swiper = new Swiper('.swiper', {
  // Optional parameters
  direction: 'horizontal',
  loop: true,
  responsive: true,
  // If we need pagination
  pagination: {
    el: '.swiper-pagination',
  },

  // Navigation arrows
  navigation: {
    nextEl: '.btn-next',
    prevEl: '.btn-prev',
  },

  // And if we need scrollbar
  scrollbar: {
    el: '.swiper-scrollbar',
  },
  breakpoints: {
   320: {
      slidesPerView: 1,
      spaceBetween: 30,
     
    },
    570: {
      slidesPerView: 4,
      spaceBetween: 10,
    },
    768: {
      slidesPerView: 4,
      spaceBetween: 10,
    },
  }
});