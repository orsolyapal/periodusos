/*
* File: element-component.ts
* Author: Pál Orsolya
* Copyright: 2026, Pál Orsolya
* Group: II-E
* Date: 2026-12-01
* Github: https://github.com/orsolyapal/
* Licenc: MIT
*/

import { Component } from '@angular/core';

@Component({
  selector: 'app-element-component',
  imports: [],
  templateUrl: './element-component.html',
  styleUrl: './element-component.css',
})
export class ElementComponent {
  protected kemiaiElemek = [
    { nev: 'Hidrogén', vegyjel: 'H', rendszam: 1, atomtomeg: 1.008, allapot: 'Gáz' },
    { nev: 'Hélium', vegyjel: 'He', rendszam: 2, atomtomeg: 4.003, allapot: 'Gáz' },
    { nev: 'Lítium', vegyjel: 'Li', rendszam: 3, atomtomeg: 6.94, allapot: 'Szilárd' },
    { nev: 'Szén', vegyjel: 'C', rendszam: 6, atomtomeg: 12.011, allapot: 'Szilárd' },
    { nev: 'Nitrogén', vegyjel: 'N', rendszam: 7, atomtomeg: 14.007, allapot: 'Gáz' },
    { nev: 'Oxigén', vegyjel: 'O', rendszam: 8, atomtomeg: 15.999, allapot: 'Gáz' },
    { nev: 'Fluor', vegyjel: 'F', rendszam: 9, atomtomeg: 18.998, allapot: 'Gáz' },
    { nev: 'Neon', vegyjel: 'Ne', rendszam: 10, atomtomeg: 20.180, allapot: 'Gáz' }
  ];
}
