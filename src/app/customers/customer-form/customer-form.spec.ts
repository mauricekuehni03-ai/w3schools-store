import { HttpErrorResponse } from '@angular/common/http';
import { TestBed } from '@angular/core/testing';
import { Observable, of, throwError } from 'rxjs';
import { CustomerService } from '../customer-service';
import { NewCustomer } from '../new-customer';
import { CustomerForm } from './customer-form';

const apiNotReachable = throwError(() => new Error('API not reachable'));
const apiRefuses = throwError(
  () => new HttpErrorResponse({ status: 400, error: { error: 'Data too long for column' } }),
);

function showCustomerForm(createCustomer: (customer: NewCustomer) => Observable<number>) {
  TestBed.configureTestingModule({
    imports: [CustomerForm],
    providers: [{ provide: CustomerService, useValue: { createCustomer } }],
  });
  const fixture = TestBed.createComponent(CustomerForm);
  fixture.detectChanges();
  return fixture;
}

function typeInto(page: HTMLElement, selector: string, text: string) {
  const input = page.querySelector(selector) as HTMLInputElement;
  input.value = text;
  input.dispatchEvent(new Event('input'));
}

describe('CustomerForm', () => {
  it('points out an empty name, moves to it and sends nothing', async () => {
    let sentCustomer: NewCustomer | undefined;
    const fixture = showCustomerForm((customer) => {
      sentCustomer = customer;
      return of(92);
    });
    const page: HTMLElement = fixture.nativeElement;

    page.querySelector('button')?.click();
    await fixture.whenStable();

    expect(page.querySelector('#customer-name-error')?.textContent).toContain('Enter the name');
    expect(document.activeElement?.id).toBe('customer-name');
    expect(sentCustomer).toBeUndefined();
  });

  it('saves the customer and shows its new number', async () => {
    let sentCustomer: NewCustomer | undefined;
    const fixture = showCustomerForm((customer) => {
      sentCustomer = customer;
      return of(92);
    });
    const page: HTMLElement = fixture.nativeElement;

    typeInto(page, '#customer-name', 'Feusi Shop');
    typeInto(page, '#customer-city', 'Bern');
    page.querySelector('button')?.click();
    await fixture.whenStable();

    expect(sentCustomer).toEqual({
      CustomerName: 'Feusi Shop',
      ContactName: '',
      Address: '',
      City: 'Bern',
      PostalCode: '',
      Country: '',
    });
    expect(page.querySelector('[role="status"]')?.textContent).toContain('no. 92');
    expect(page.querySelector<HTMLInputElement>('#customer-name')?.value).toBe('');
  });

  it('shows the reason when the REST API refuses the customer', async () => {
    const fixture = showCustomerForm(() => apiRefuses);
    const page: HTMLElement = fixture.nativeElement;

    typeInto(page, '#customer-name', 'Feusi Shop');
    page.querySelector('button')?.click();
    await fixture.whenStable();

    expect(page.querySelector('[role="alert"]')?.textContent).toContain('Data too long for column');
  });

  it('explains what to check when the REST API cannot be reached', async () => {
    const fixture = showCustomerForm(() => apiNotReachable);
    const page: HTMLElement = fixture.nativeElement;

    typeInto(page, '#customer-name', 'Feusi Shop');
    page.querySelector('button')?.click();
    await fixture.whenStable();

    expect(page.querySelector('[role="alert"]')?.textContent).toContain(
      'cannot reach the REST API',
    );
    expect(page.querySelector<HTMLInputElement>('#customer-name')?.value).toBe('Feusi Shop');
  });
});
