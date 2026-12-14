$(function () {
  $("#year").text(new Date().getFullYear());
  $("main").hide().fadeIn(600);

  // Dark / light toggle, remembered across pages
  function setTheme(light) {
    $("body").toggleClass("light", light);
    $("#theme").text(light ? "Dark mode" : "Light mode");
  }
  try { setTheme(localStorage.getItem("theme") === "light"); } catch (e) {}
  $("#theme").on("click", function () {
    var light = !$("body").hasClass("light");
    setTheme(light);
    try { localStorage.setItem("theme", light ? "light" : "dark"); } catch (e) {}
  });

  // Click a section heading to collapse or expand it
  $("article h2").attr("title", "Click to show/hide").on("click", function () {
    $(this).nextAll().slideToggle(250);
  });

  $(".print").on("click", function () { window.print(); });

  // Hide the photo if photo.jpg has not been added
  var img = document.getElementById("photo");
  if (img) {
    if (img.complete && !img.naturalWidth) $(img).hide();
    $(img).on("error", function () { $(this).hide(); });
  }

  // Typing effect on the home page
  var $t = $("#typed");
  if ($t.length) {
    var words = $t.data("words").split("|"), w = 0, i = 0, del = false;
    (function type() {
      var word = words[w];
      i += del ? -1 : 1;
      $t.text(word.slice(0, i));
      var wait = del ? 40 : 90;
      if (!del && i === word.length) { del = true; wait = 1400; }
      else if (del && i === 0) { del = false; w = (w + 1) % words.length; wait = 300; }
      setTimeout(type, wait);
    })();
  }
});
