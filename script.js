<<<<<<< HEAD
﻿const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
menuToggle.addEventListener('click', () => { const open = navLinks.classList.toggle('open'); menuToggle.setAttribute('aria-expanded', open); });
document.querySelectorAll('.nav-links a').forEach(link => link.addEventListener('click', () => { navLinks.classList.remove('open'); menuToggle.setAttribute('aria-expanded', 'false'); }));
const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); } }), { threshold: .12 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
=======
$(document).ready(function () {

  $(".navbar a").on("click", function (e) {
    e.preventDefault();
    const target = $(this).attr("href");
    $("html, body").animate({ scrollTop: $(target).offset().top - 50 }, 500);
  });

  $("#changeTextBtn").on("click", function () {
    $("#hero-title").text("What you need? Colaboration with me?");
    $("#hero-title2").text("Contact Me --> nafarielkom@gmail.com");
    const alertEl = $(`
      <div class="alert alert-success">
        <strong>Succes!</strong> Text was changed.
        <span class="close-btn">&times;</span>
      </div>
    `);

    $("#alertBox").html(alertEl);

    alertEl.hide().fadeIn(500);

    $(".close-btn").on("click", function () {
      $(this).parent(".alert").fadeOut(500);
    });

    setTimeout(function () {
      alertEl.fadeOut(500, function () {
        $(this).remove();
      });
    }, 3000);
  });
});

>>>>>>> 5770bb7be814d60d12a7c936453d13cf94af770e
