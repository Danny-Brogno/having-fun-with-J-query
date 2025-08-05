// HEADER ----------------------------------------------------------------------
function headerFun() {

  $("h1").css("color", "var(--roman-red)");

  // "APPEND" AGGIUNGE
  $("header").append("<h2>HELLO WORLD 2</h2>");
  $("h2").css("color", "var(--scottish-blue)");

  // HOVER EFFECT - TOGGLE CLASS
  $("h1").hover(function() {

    $(this).toggleClass("underline");

  });

  // ON CLICK - SHOW AND HIDE "EVENT"
  $("#show").on("click", function() {
    $(".disappearing-text").show();
  });

  $("#hide").on("click", function() {
    $(".disappearing-text").hide();
  });

  console.log("HELLO WORLD");
}

// MAIN ------------------------------------------------------------------------
function mainFun() {

  $("h3").css("color", "var(--darker-yellow)");
  $("main").append("<p class='lol'>CIAO 1 Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>");
  $("main").append("<p> CIAO 2Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>");
  $("p:first").css("text-decoration", "underline");
  $("p:first, p:last").css("margin-left", "10px").css("margin-right", "10px");

  // USARE LE VARIABILI --------------------------------------------------------
  let newText = $("<p>");
  newText.append("<i> Ho aggiunto questo testo (CIAO 3)</i>");
  $("#textBox").html(newText).css("color", "var(--aqua)");

  // fadeOut -------------------------------------------------------------------
  $("h3").on("click", function() {
    $(".lol").fadeOut("slow");
  });

  // ".lol" è una classe in Jquery aggiunta con append quindi non si trova in html, vedi rigo 33 di script.js

  // fadeIn --------------------------------------------------------------------
  $("h3").on("mouseleave", function() {
    $(".lol").fadeIn("slow");
  });

  // Toggle --------------------------------------------------------------------
  $("#toggle-me").on("click", function() {
    $(".test-paragrafo").toggle(2000, "swing");
  });

  // ANIMATIONS ----------------------------------------------------------------
  $(".anchor-text").css("background-color", "navy");
  $(".random-anchors a:last").css("border", "1px red solid");

  $("#grow").on("click", function() {
    $(".anchor-text").animate({ width: "500px"}, 2000);
  });

  $("#move").on("click", function() {
    $(".anchor-text").animate({marginLeft: "400px"}, 1000);
  });

  $("#bigger").on("click", function() {
    $(".anchor-text").animate({fontSize: "20px"}, 3000);
  });

  $("#many-things").on("click", function() {
    $(".anchor-text").animate({fontSize: "20px", marginLeft: "400px", width: "500px"}, 3000);
  });

  $("#delete-animations").click(function() {
    $(".anchor-text").animate({fontSize: "15px", marginLeft: "0px", width: "100%"}, 3000);
  });

}

// FOOTER ----------------------------------------------------------------------
function footerFun() {

  $("h4").css("color", "var(--emerald-green)");
  $("#slide-up,#slide-down,#slide-toggle").css("color", "var(--ruby-red)").css("font-size", "20px").css("margin-right", "30px");

  // $("footer").append("<p class='sparisce-tutto'>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>");

  // EVENTO CLICK
  $(".random-btn1").on("click", function(){
    $(this).html("<strong> MI HAI CLICCATO! PORCO!!! </strong>");
  });

  // EVENTO Mouseleave
  $(".random-btn1").on("mouseleave", function() {
    $(this).html("<i> NO! NON ANDARTENE! </i>");
  });

  // SLIDE UP / SLIDE DOWN / TOGGLE

  $("#slide-up").click(function() {
    $(".paragrafo-inutile").slideUp("2000", "linear");
  });

  $("#slide-down").click(function() {
    $(".paragrafo-inutile").slideDown("2000", "linear");
  });

  $("#slide-toggle").on("click", function() {
    $(".paragrafo-inutile").slideToggle("2000", "linear");
  });

}



function init () {

  headerFun();
  mainFun();
  footerFun();

}

$(document).ready(init);
