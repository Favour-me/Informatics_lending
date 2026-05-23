var slideIndex = 1;
showSlides(slideIndex);
function plusSlider(){
    showSlides(slideIndex +=1);
}
function minusSlider(){
    showSlides(slideIndex -=1);
}
function currentSlide(n){
    showSlides(slideIndex = n);
}
function showSlides(n){
    var i;
    var slides = document.getElementsByClassName("item");
    var spans = document.getElementsByClassName("span_slider");
    if(n > slides.length){
        slideIndex = 1
    }
    if(n < 1){
        slideIndex = slides.length
    }
    for(i = 0; i < slides.length; i++){
        slides[i].style.display = "none";
        spans[i].style.backgroundColor = "#ffffff";
    }
    slides[slideIndex - 1].style.display = "block";
    spans[slideIndex - 1].style.backgroundColor = "#da3a27";
}