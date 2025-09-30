var slideIndex = 0;
showSlides();
setInterval("showSlides()", 4000); // Change image every 4 seconds

function showSlides() {
  var i;
  var slides = document.getElementsByClassName("mySlides");
  var dots = document.getElementsByClassName("dot");
  for (i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
    // slides.length =3    i=0  0<3 True,  0+1=1  1<3 True,  1+1=2 2<3 True , 2+1=3  3<3 False  
  }  // 1st round slides[0],slides[1] ,slides[2] -> dipslay :none      hide all slides
  // 2rd round slides[0],slides[1] ,slides[2] -> dipslay :none      hide all slidesslides[0]--->dipslay :none
  // 3th round slides[0],slides[1] ,slides[2] -> dipslay :none      hide all slidesslides[0]--->dipslay :none
  // 4th round slides[0],slides[1] ,slides[2] -> dipslay :none      hide all slidesslides[0]--->dipslay :none

  slideIndex++;
  // slides.length=3   1st round slideIndex=0+1=1, 2rd round 1+1=2 , 3th round 2+1=3 , 4th roun3+1=4  
  if (slideIndex > slides.length) { slideIndex = 1 }
  // 4th round 4>3 True        slideIndex =1   

  for (i = 0; i < dots.length; i++) {
    // i=0   dots.length=3  i=0  0<3 True,  0+1=1  1<3 True,  1+1=2 2<3 True , 2+1=3  3<3 False   
    dots[i].className = dots[i].className.replace("active1", "dot");
  }
  // change active class name to dot class name  
  // 1st dot[0]-dot[2] beginning all are dot class names,  do nothing
  // 2rd round dots[0].active --> dots[0].dot    brown to grey        
  // 3th round dots[1].active --> dots[1].dot    brown to grey 
  // 4th round dots[2].active --> dots[2].dot    brown to grey 

  slides[slideIndex - 1].style.display = "block";
  //  1st round   slides[1-1=0] -> display:block
  //  2rd round   slides[2-1=1] -> display:block
  //  3rd round   slides[3-1=2] -> display:block
  //  4rd round   slides[1-1=0] -> display:block

  dots[slideIndex - 1].className += " active1";
  //  1st round   dots[0].active -->brown         brown grey grey
  //  2rd round   dots[1].active -->brown         grey brown grey
  //  3rd round   dots[2].active -->brown         grey grey brown
  //  4rd round   dots[0].active -->brown         brown grey grey 
  }

  