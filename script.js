$(function () {
  // Theme switch, remembered between pages
  try { if (localStorage.getItem("theme") === "dark") $("body").addClass("dark"); } catch (e) {}
  $("#theme").on("click", function () {
    $("body").toggleClass("dark");
    try { localStorage.setItem("theme", $("body").hasClass("dark") ? "dark" : "light"); } catch (e) {}
  });

  // Collapsible resume sections (mouse and keyboard)
  $(".toggle").attr({ tabindex: 0, role: "button", "aria-expanded": true })
    .on("click keydown", function (e) {
      if (e.type === "keydown" && e.key !== "Enter" && e.key !== " ") return;
      e.preventDefault();
      $(this).toggleClass("closed").next().slideToggle();
      $(this).attr("aria-expanded", !$(this).hasClass("closed"));
    });

  // Ajax: load projects from a JSON file
  $("#load").on("click", function () {
   $.getJSON("projects.json?v=2")
      .done(function (list) {
        $("#projects").empty();
        $.each(list, function (i, p) {
          $("#projects").append($("<li>").append($("<strong>").text(p.name), document.createTextNode(": " + p.about)));
        });
      })
      .fail(function () {
        $("#projects").html("<li>Could not load projects. Open the site through the hosted link or a local server.</li>");
      });
  });

  // Contact form validation
  $("#contact").on("submit", function (e) {
    e.preventDefault();
    var ok = $("#name").val().trim() && /^\S+@\S+\.\S+$/.test($("#email").val()) && $("#msg").val().trim();
    $("#status").text(ok ? "Details are valid. This demo does not send the message." : "Enter your name, a valid email and a message.");
  });
});
