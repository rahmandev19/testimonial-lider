const testimonials = [
  {
    quote: "This is genuinely the best learning resource I have come across.",
    name: "Ayesha Rahman",
    role: "Computer Science Student"
  },
  {
    quote: "I went from knowing nothing to building my first project in three weeks.",
    name: "Carlos Mendez",
    role: "Bootcamp Graduate"
  },
  {
    quote: "They explain the why behind every concept. I actually understand what is happening.",
    name: "Priya Nair",
    role: "Junior Frontend Developer"
  }
];

const quoteText = document.getElementById('quote-text');
const authorName = document.getElementById('author-name');
const authorRole = document.getElementById('author-role');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const dots = document.querySelectorAll('.dot');

let current = 0;

function showSlide(index) {
  const t = testimonials[index];

  quoteText.textContent = `"${t.quote}"`;
  authorName.textContent = t.name;
  authorRole.textContent = t.role;

  dots.forEach(function(dot, i) {
    dot.classList.remove('active');
    if (i === index) {
      dot.classList.add('active');
    }
  });

  current = index;
}

prevBtn.onclick = function() {
  if (current === 0) {
    showSlide(testimonials.length - 1);
  } else {
    showSlide(current - 1);
  }
};

nextBtn.onclick = function() {
  if (current === testimonials.length - 1) {
    showSlide(0);
  } else {
    showSlide(current + 1);
  }
};

showSlide(0);