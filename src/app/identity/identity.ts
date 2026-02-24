import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-identity',
  imports: [CommonModule],
  styles: [`
    :host {
      display: block;
      border: 2px solid #2c3e50;
      border-radius: 10px;
      padding: 15px;
      margin: 10px;
      background-color: white;
      box-shadow: 2px 2px 10px rgba(0,0,0,0.1);
      width: fit-content;
    }

    .info-container {
      font-family: Arial, sans-serif;
      color: #333;
    }

    img {
      border-radius: 5px;
      margin-bottom: 10px;
    }

    button {
      margin-top: 10px;
      background-color: #3498db;
      color: white;
      border: none;
      padding: 5px 15px;
      cursor: pointer;
    }
  `],
  templateUrl: './identity.html',
  styleUrl: './identity.scss',
})
export class Identity {
  isIsraeli: boolean = true;
  firstName: string = 'ישראל';
  lastName: string = 'ישראלי';
  childrenCount: number = 3;
  idNumber: string = '123456789';
  birthDate: Date = new Date(1990, 5, 15);
  image: string = 'profil.png';

  isImageHidden: boolean = false;

  calculateAge(): number {
    const today = new Date();
    let age = today.getFullYear() - this.birthDate.getFullYear();
    return age;
  }

  toggleImage() {
    this.isImageHidden = !this.isImageHidden;
  }
}
