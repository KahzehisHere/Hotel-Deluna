var prevScrollpos = window.pageYOffset;
window.onscroll = function () {
  var currentScrollPos = window.pageYOffset;
  if (prevScrollpos > currentScrollPos) {
    document.getElementById("header").style.top = "0";
    document.getElementById("header").style.transition = "top 0.2s"; // Add transition property
  } else {
    document.getElementById("header").style.top = "-140px";
  }
  prevScrollpos = currentScrollPos;
}