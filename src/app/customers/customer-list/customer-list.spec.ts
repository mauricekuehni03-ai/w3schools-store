import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { NEVER, Observable, of, throwError } from 'rxjs';
import { Customer } from '../customer';
import { CustomerService } from '../customer-service';
import { CustomerList } from './customer-list';

const alfreds: Customer = {
  CustomerID: 1,
  CustomerName: 'Alfreds Futterkiste',
  ContactName: 'Maria Anders',
  Address: 'Obere Str. 57',
  City: 'Berlin',
  PostalCode: '12209',
  Country: 'Germany',
};

const apiNotReachable = throwError(() => new Error('API not reachable'));

function showCustomerList(getCustomers: () => Observable<Customer[]>) {
  TestBed.configureTestingModule({
    imports: [CustomerList],
    providers: [provideRouter([]), { provide: CustomerService, useValue: { getCustomers } }],
  });
  const fixture = TestBed.createComponent(CustomerList);
  fixture.detectChanges();
  return fixture;
}

describe('CustomerList', () => {
  it('shows a loading message until the API answers', () => {
    const page: HTMLElement = showCustomerList(() => NEVER).nativeElement;

    expect(page.querySelector('[role="status"]')?.textContent).toContain('Loading customers');
  });

  it('shows name, contact and place of each customer with a link to change it', async () => {
    const fixture = showCustomerList(() => of([alfreds]));
    await fixture.whenStable();
    const page: HTMLElement = fixture.nativeElement;

    const customers = page.querySelectorAll('li');
    expect(customers).toHaveLength(1);
    expect(customers[0].querySelector('h2')?.textContent).toContain('Alfreds Futterkiste');
    expect(customers[0].textContent).toContain('Maria Anders');
    expect(customers[0].textContent).toContain('12209 Berlin, Germany');
    expect(customers[0].querySelector('a')?.getAttribute('href')).toBe('/customers/1/edit');
  });

  it('says so when there are no customers', async () => {
    const fixture = showCustomerList(() => of([]));
    await fixture.whenStable();
    const page: HTMLElement = fixture.nativeElement;

    expect(page.textContent).toContain('No customers found.');
  });

  it('shows an error message when the API cannot be reached', async () => {
    const fixture = showCustomerList(() => apiNotReachable);
    await fixture.whenStable();
    const page: HTMLElement = fixture.nativeElement;

    expect(page.querySelector('[role="alert"]')?.textContent).toContain('could not be loaded');
  });
});
