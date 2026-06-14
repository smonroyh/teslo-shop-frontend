import { Component, ElementRef, inject, signal, viewChild } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { ProductTable } from "@products/components/product-table/product-table";
import { ProductsService } from '@products/services/products.service';
import { Pagination } from '@shared/components/pagination/pagination';
import { PaginationService } from '@shared/components/pagination/pagination.service';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-products-admin-page',
  imports: [ProductTable, Pagination, RouterLink],
  templateUrl: './products-admin-page.html',
})
export class ProductsAdminPage {

  paginationService = inject(PaginationService);
  productsService = inject(ProductsService);


  // nati = viewChild<ElementRef>("selectTag")


  productPerPages = signal(10);

  productsResource = rxResource({
    params: () => ({
      page: this.paginationService.currentPage(),
      productsPerPage: this.productPerPages()

    }),
    stream: ({ params }) => (this.productsService.getProducts({ offset: (params.page - 1) * 10, limit: params.productsPerPage }))
  })
}
