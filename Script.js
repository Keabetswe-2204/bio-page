
const projects = [
  {
    title: "Bio Page",
    description: "My first HTML and CSS page.",
    category: "HTML"
  },
  {
    title: "Responsive Nav",
    description: "A flexbox nav bar that adapts.",
    category: "CSS"
  },
  {
    title: "Grid Gallery",
    description: "Cards laid out with CSS Grid.",
    category: "CSS"
  },
  {
    title: "Contact Form",
    description: "A form with validation.",
    category: "HTML"
  },
  {
    title: "JavaScript Portfolio",
    description: "A portfolio using JavaScript.",
    category: "HTML"
  }
];


const grid = document.querySelector("#projectsGrid");

function displayProjects(category) {
  grid.innerHTML = "";

  const filteredProjects = projects.filter(function (project) {
    return category === "All" || project.category === category;
  });

  filteredProjects.forEach(function (project) {
    const card = document.createElement("div");
    card.className = "project-card";

    card.innerHTML =
      "<h3>" + project.title + "</h3>" +
      "<p>" + project.description + "</p>" +
      "<p>Category: " + project.category + "</p>";

    grid.appendChild(card);
  });
}


displayProjects("All");


const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    const category = button.dataset.category;
    displayProjects(category);
  });
});

const textarea = document.querySelector("#message");
const charCount = document.querySelector("#charCount");

textarea.addEventListener("input", function () {
  charCount.textContent = "Characters: " + textarea.value.length;
});


const form = document.querySelector("#contactForm");
const formMessage = document.querySelector("#formMessage");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.querySelector("#name").value.trim();
  const message = textarea.value.trim();

  if (name === "" || message.length < 10) {
    formMessage.textContent =
      "Please enter your name and a message of at least 10 characters.";
    return;
  }

  formMessage.textContent =
    "Thanks, " + name + "! Your message was received.";

  form.reset();
  charCount.textContent = "Characters: 0";
});


const darkModeBtn = document.querySelector("#darkModeBtn");

darkModeBtn.addEventListener("click", function () {
  document.body.classList.toggle("dark");
});
