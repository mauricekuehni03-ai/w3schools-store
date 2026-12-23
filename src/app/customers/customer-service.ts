import { HttpClient } from '@angular/common/http';
import { Service, inject } from '@angular/core';
import { Observable, map } from 'rxjs';
import { API_BASE_URL, ChangeResult, CreateResult } from '../api';
import { Customer } from './customer';
import { NewCustomer } from './new-customer';

@Service()
export class CustomerService {
  private readonly http = inject(HttpClient);

  getCustomers(): Observable<Customer[]> {
    return this.http.get<Customer[]>(`${API_BASE_URL}/customers`);
  }

  getCustomer(id: number): Observable<Customer | undefined> {
    return this.http
      .get<Customer[]>(`${API_BASE_URL}/customers/${id}`)
      .pipe(map((rows) => rows[0]));
  }

  createCustomer(customer: NewCustomer): Observable<number> {
    return this.http
      .post<CreateResult>(`${API_BASE_URL}/customers`, customer)
      .pipe(map((result) => result.insertId));
  }

  updateCustomer(id: number, customer: NewCustomer): Observable<number> {
    return this.http
      .patch<ChangeResult>(`${API_BASE_URL}/customers/${id}`, customer)
      .pipe(map((result) => result.affectedRows));
  }
}
