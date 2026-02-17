import { NgForOf } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-usuarios',
  imports: [NgForOf],
  templateUrl: './usuarios.html',
  styleUrl: './usuarios.css',
})


export class Usuarios {
  nombre = "Alessandro";
  usuarios = ["Ana", "Luis", "Carlos"];
  
  saludar = () => {
    alert("Hola desde Angular 🚀");
  }
}


