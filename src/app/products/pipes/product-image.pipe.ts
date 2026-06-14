import { Pipe, PipeTransform } from '@angular/core';
import { environment } from 'src/environments/environment';


const baseUrl = environment.baseUrl;


@Pipe({
    name: 'productImage'
})


export class ProductImagePipe implements PipeTransform {
    transform(value: null | string | string[], ...args: any[]): string {



        if (value == null) {
            return `./assets/images/no-image.jpg`
        }

        if (value.includes("blob")) {
            return value.toString();
        }


        if (typeof value === 'string') {
            return `${baseUrl}/files/product/${value}`;
        }

        if (Array.isArray(value) && value.length > 0) {
            return `${baseUrl}/files/product/${value[0]}`;
        }

        return `./assets/images/no-image.jpg`;

    }
}