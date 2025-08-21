import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { TestService } from '../../servies/test.service';
import { CartService } from '../../servies/cart.service';
import { Location } from '@angular/common';
import { ToastrService } from 'ngx-toastr'; // ✅ استدعاء Toastr

@Component({
  selector: 'app-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './details.component.html',
  styleUrls: ['./details.component.css']
})
export class DetailsComponent implements OnInit {
  product: any;

  constructor(
    private route: ActivatedRoute,
    private _TestService: TestService,
    private cartService: CartService,
    private location: Location,
    private toastr: ToastrService // ✅ حقنه هنا
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this._TestService.getProductDetails(id).subscribe(res => {
        this.product = res;
        console.log('Product Details:', this.product);
      });
    }
  }

  goBack() {
    this.location.back();
  }

  // ✅ إضافة المنتج مع رسالة
  addToCart(product: any) {
  this.cartService.addToCart(product);
  this.toastr.success(`✅ "${product.title}" has been added to your cart!`, 'Added Successfully'); 
}

}
