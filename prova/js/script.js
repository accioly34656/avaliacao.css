window.addEventListener("scroll", ()=>{

  const navbar = document.querySelector(".navbar");

  navbar.classList.toggle(
    "ativo",
    window.scrollY > 50
  );

});