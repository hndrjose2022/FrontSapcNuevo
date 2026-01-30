import { Component, OnInit } from '@angular/core';



@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css']
})
export class SidebarComponent implements OnInit {

 toSidebar(){
    console
      // Controla los submenús con flecha animada
    document.querySelectorAll(".dropdown").forEach(item => {
      item.addEventListener("click", () => {
        const nextSubmenu = item.nextElementSibling;
        nextSubmenu.classList.toggle("show");
        item.classList.toggle("active");
      });
    });
  }


  ngOnInit(): void {
    this.toSidebar();
  }

}


