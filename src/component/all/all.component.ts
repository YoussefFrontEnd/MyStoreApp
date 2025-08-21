import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TestService } from '../../servies/test.service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-all',
  standalone: true,
  imports: [CommonModule , RouterLink],
  templateUrl: './all.component.html',
  styleUrls: ['./all.component.css']
})
export class AllComponent implements OnInit {
  products: any[] = [];

  constructor(private _TestService: TestService) {}

  ngOnInit(): void {
    this._TestService.All().subscribe((res: any) => {
      this.products = res.products; // ✅ array ready for *ngFor
      console.log('Products:', this.products);
    });
  }
}
