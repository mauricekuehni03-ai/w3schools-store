import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { firstValueFrom } from 'rxjs';
import { Customer } from './customer';
import { CustomerService } from './customer-service';
import { NewCustomer } from './new-customer';

const alfreds: Customer = {
  CustomerID: 1,
  CustomerName: 'Alfreds Futterkiste',
  ContactName: 'Maria Anders',
  Address: 'Obere Str. 57',
  City: 'Berlin',
  PostalCode: '12209',
  Country: 'Germany',
};

const feusi: NewCustomer = {
  CustomerName: 'Feusi Shop',
  ContactName: 'Anna Muster',
  Address: 'Max-Daetwyler-Platz 1',
  City: 'Bern',
  PostalCode: '3014',
  Country: 'Switzerland',
};

function setUp() {
  TestBed.configureTestingModule({
    providers: [provideHttpClient(), provideHttpClientTesting()],
  });
  return {
    service: TestBed.inject(CustomerService),
    api: TestBed.inject(HttpTestingController),
  };
}

describe('CustomerService', () => {
  it('loads all customers from GET /api/customers', async () => {
    const { service, api } = setUp();

    const customers = firstValueFrom(service.getCustomers());
    const request = api.expectOne('/api/customers');

    expect(request.request.method).toBe('GET');
    request.flush([alfreds]);

    expect(await customers).toEqual([alfreds]);
    api.verify();
  });

  it('saves a customer with POST /api/customers and returns its new ID', async () => {
    const { service, api } = setUp();

    const newId = firstValueFrom(service.createCustomer(feusi));
    const request = api.expectOne('/api/customers');
    request.flush({ affectedRows: 1, insertId: 92 });

    expect(request.request.method).toBe('POST');
    expect(request.request.body).toEqual(feusi);
    expect(await newId).toBe(92);
    api.verify();
  });
});
