import { HttpClient } from '@angular/common/http';
import { Service, inject } from '@angular/core';
import { Observable, map } from 'rxjs';
import { API_BASE_URL, CreateResult } from '../api';
import { Customer } from './customer';
import { NewCustomer } from './new-customer';

@Service()
export class CustomerService {
  private readonly http = inject(HttpClient);

  getCustomers(): Observable<Customer[]> {
    return this.http.get<Customer[]>(`${API_BASE_URL}/customers`);
  }

  createCustomer(customer: NewCustomer): Observable<number> {
    return this.http
      .post<CreateResult>(`${API_BASE_URL}/customers`, customer)
      .pipe(map((result) => result.insertId));
  }
}
