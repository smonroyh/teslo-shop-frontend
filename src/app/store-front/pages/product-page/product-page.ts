import { Component, inject } from '@angular/core';
import { rxResource, toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { ProductsService } from '@products/services/products.service';
import { map, tap } from 'rxjs';
import { ProductCard } from "@products/components/product-card/product-card";
import { ProductCarousel } from "@products/components/product-carousel/product-carousel";

@Component({
  selector: 'app-product-page',
  imports: [ProductCard, ProductCarousel],
  templateUrl: './product-page.html',
})
export class ProductPage {

  private activedRoute = toSignal(inject(ActivatedRoute).params
    .pipe(
      map(params => params['id']),
    )
  );

  private productService = inject(ProductsService);

  product = rxResource({
    params: () => ({ activedRoute: this.activedRoute() }),
    stream: ({ params }) => this.productService.getProductByIdSlug(params.activedRoute)
  })


}
