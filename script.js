$(document).ready(function () {
  console.log("Website sederhana sudah jalan!");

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
