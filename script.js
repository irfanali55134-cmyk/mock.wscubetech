

// Online Programs button hover & oncampus Programs button hover
const onlinePrograms = document.getElementById("online_programs");
const hover_box = document.getElementById("hover_box");

onlinePrograms.addEventListener("mouseenter", function () {
  hover_box.style.display = "block";
  hover_box.style.position = "fixed";
});

onlinePrograms.addEventListener("click", function () {
  hover_box.style.display = "none";
});
hover_box.addEventListener("mouseover", function () {
  hover_box.style.display = "block";
});

hover_box.addEventListener("mouseleave", function () {
  hover_box.style.display = "none";
});
onlinePrograms.addEventListener("mouseenter", function () {
  onCampusHover.style.display = "none";
});
const onCampusPrograms = document.getElementById("oncampus_programs");
const onCampusHover = document.getElementById("oncampus_hover");
onCampusPrograms.addEventListener("mouseenter", function () {
  onCampusHover.style.display = "block";
});

onCampusPrograms.addEventListener("click", function () {
  onCampusHover.style.display = "none";
});

onCampusHover.addEventListener("mouseover", function () {
  onCampusHover.style.display = "block";
});

onCampusHover.addEventListener("mouseleave", function () {
  onCampusHover.style.display = "none";
});
onCampusPrograms.addEventListener("mouseenter", function () {
  hover_box.style.display = "none";
});
// function of login page 
function login_page() {
    window.location.href = "index2.html";
}
 function setActive(el) {
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    el.classList.add('active');
  }
