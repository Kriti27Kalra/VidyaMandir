
const stateCityMap = {
  "Andhra Pradesh": ["Vijayawada", "Visakhapatnam"],
  "Bihar": ["Gaya","Muzaffarpur","Purnia","Saharsa"],
  "Chhattisgarh": ["Bhilai","Raipur"],
  "Chandigarh": ["Chandigarh"],
  "Gujarat": ["Ahmadabad","Rajkot","Vadodara","Surat"],
  "Haryana": ["Ambala","kurukshetra","Karnal","Hisar","Panchkula","Rewari","Panipat","Sirsa","Sonipat","Yamunanagar"],
  "Jammu and Kashmir": ["Srinagar"],
  "Jharkhand": ["Bokaro","Dhanbad","Jamshedpur","Ranchi"],
  "Karnataka": ["Bengaluru","Belgaum","Mysore","Hubli-Dharwar","Mangalore"],
  "Madhya Pradesh": ["Indore","Bhopal","Sagar","Dewas","Satna","Jabalpur","Rewa","Gwalior"],
  "Maharashtra": ["Mumbai","Navi Mumbai","Pune","Nagpur","Aurangabad","Nashik"],
  "Odisha": ["Bhubaneswar","Cuttack"],
  "Punjab": ["Bathinda","Amritsar","Jalandhar","Ludhiana","Pathankot","Patiala"],
  "Rajasthan": ["Ajmer","Alwar","Jaipur","Bhilwara","Bikaner","Jodhpur","Sikar","Udaipur"],
  "Tamil Nadu": ["Chennai","Coimbatore","Madurai","Salem","Tirunelveli","Vellore","Tiruchirappalli/Tiruchi"],
  "Telangana": ["Adilabad","Hyderabad","Sangareddy","Karim Nagar","Nellor","Warangal"],
  "Uttar Pradesh": ["Aligarh","Ayodhya-Faizabad","Bareilly","Agra","Prayagraj","Farrukhabad","Hapur","Hardoi","Jhansi","Gorakhpur","Mathura","Kanpur","Moradabad","Muzaffarnagar","Meerut","Saharanpur","Varanasi"],
  "Uttarakhand": ["Haldwani","Haridwar","Dehra Dun","Roorkee","Rudrapur"]
  
};


  const stateSelect = document.getElementById("state-select");
  const stateSelect1 = document.getElementById("state-select1");
  const citySelect = document.getElementById("city-select");
  const citySelect1 = document.getElementById("city-select1");

  // Populate states
  Object.keys(stateCityMap).forEach(state => {
    const option = document.createElement("option");
    option.value = state;
    option.textContent = state;
    stateSelect.appendChild(option);
  });
  Object.keys(stateCityMap).forEach(state => {
    const option = document.createElement("option");
    option.value = state;
    option.textContent = state;
    stateSelect1.appendChild(option);
  });
  // Handle state change
stateSelect.addEventListener("change", function () {
    const cities = stateCityMap[this.value] || [];
    citySelect.innerHTML = '<option value="">Select City *</option>';

    if (cities.length > 0) {
      cities.forEach(city => {
        const option = document.createElement("option");
        option.value = city;
        option.textContent = city;
        citySelect.appendChild(option);
      });
      citySelect.disabled = false;
    } else {
      citySelect.disabled = true;
    }
  });
stateSelect1.addEventListener("change", function () {
    const cities = stateCityMap[this.value] || [];
    citySelect1.innerHTML = '<option value="">Select City *</option>';

    if (cities.length > 0) {
    cities.forEach(city => {
        const option = document.createElement("option");
        option.value = city;
        option.textContent = city;
        citySelect1.appendChild(option);
    });
    citySelect1.disabled = false;
    } else {
    citySelect1.disabled = true;
    }
});


//   const swiper = new Swiper('.slider-swiper', {
//     slidesPerView: 1,
//     autoplay: true,
//     spaceBetween: 30,
//     loop: true,
//     // navigation: {
//     //   nextEl: '.swiper-button-next',
//     //   prevEl: '.swiper-button-prev',
//     // },
//     breakpoints: {
//       1024: {
//         slidesPerView: 5,
//       },
//       1025: {
//         slidesPerView: 5,
//       },
//     }
//   });

  const testimonialSwiper = new Swiper('.testimonial-swiper', {
  loop: true,
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },
  on: {
    slideChange: function () {
      const current = this.realIndex + 1;
      const total = this.slides.length - this.loopedSlides * 2;
      document.querySelector('.testimonial-pagination').textContent = `${current} / 5`; //use this in the name of 5 ${total}
    }
  }
});


document.querySelectorAll('.faq-question').forEach(button => {
    button.addEventListener('click', () => {
      const answer = button.nextElementSibling;
      const isOpen = button.classList.contains('active');

      // Close all
      document.querySelectorAll('.faq-answer').forEach(a => {
        a.style.maxHeight = null;
        a.classList.remove('open');
      });
      document.querySelectorAll('.faq-question').forEach(q => q.classList.remove('active'));

      if (!isOpen) {
        button.classList.add('active');
        answer.classList.add('open');
        answer.style.maxHeight = answer.scrollHeight + "px";
      }
    });
  });

  window.onload = function() {
    setTimeout(function() {
      document.getElementById('custom-popup').style.display = 'flex';
    }, 1000);
  };

  function showpopup() {
    document.getElementById('custom-popup').style.display = 'flex';
  }
  // Close popup
  document.getElementById('popup-close').onclick = function() {
    document.getElementById('custom-popup').style.display = 'none';
  };



// form submission

// document.getElementById('franchiseForm').addEventListener('submit', function(e) {
//     e.preventDefault();

//     const form = e.target;
//     const formData = new FormData(form);

//     fetch('submit-form.php', {
//         method: 'POST',
//         body: formData
//     })
//     .then(response => response.json())
//     .then(data => {
//         const msgBox = document.getElementById('form-response');
//         msgBox.textContent = data.message;
//         msgBox.style.color = data.success ? 'green' : 'red';
//         if (data.success) form.reset();
//     })
//     .catch(() => {
//         document.getElementById('form-response').textContent = 'An error occurred. Try again.';
//     });
// });