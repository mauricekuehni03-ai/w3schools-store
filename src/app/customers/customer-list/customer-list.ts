import { Component, inject } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { CustomerService } from '../customer-service';

@Component({
  selector: 'app-customer-list',
  templateUrl: './customer-list.html',
})
export class CustomerList {
  private readonly customerService = inject(CustomerService);

  protected readonly customers = rxResource({
    stream: () => this.customerService.getCustomers(),
  });
}