function listo() {
    console.log("Listo!!");
}
function imprim1Hola(){
   console.log("Listo App");
   var printContents = document.getElementById("impresionTike").innerHTML;
   var contenidoOriginal= document.body.innerHTML;
   document.body.innerHTML = printContents;
   window.print();
   document.body.innerHTML = contenidoOriginal;
   window.location.reload();
}
function JSpdf(){
    // console.log("Listo App");
   const doc = new jsPDF('p', 'pt', 'a4');
   var printContents = document.getElementById('imp').innerHTML;
   var contenidoOriginal= document.body.innerHTML;
   document.body.innerHTML = printContents;
//    window.print();
   document.body.innerHTML = contenidoOriginal;
//    window.location.reload();
  doc.text(document.body.innerHTML , 10, 10);
  doc.save('hello-world.pdf');
}

// function toSidebar(){
//       // Controla los submenús con flecha animada
//     document.querySelectorAll(".dropdown").forEach(item => {
//       item.addEventListener("click", () => {
//         const nextSubmenu = item.nextElementSibling;
//         nextSubmenu.classList.toggle("show");
//         item.classList.toggle("active");
//       });
//     });
// }