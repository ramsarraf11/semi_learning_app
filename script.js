const faqs = document.querySelectorAll(".faq-item");

// faqs.forEach(item => {
//   item.addEventListener("click", () => {
//     const answer = item.querySelector(".answer");

//     answer.style.display =
//       answer.style.display === "block" ? "none" : "block";
//   });
// });

document.querySelectorAll(".faq-item").forEach(item => {
  item.addEventListener("click", () => {

    document.querySelectorAll(".faq-item").forEach(i => {
      if (i !== item) i.classList.remove("active");
    });

    item.classList.toggle("active");
  });
});

function goTo(page) {
  window.location.href = page;
}