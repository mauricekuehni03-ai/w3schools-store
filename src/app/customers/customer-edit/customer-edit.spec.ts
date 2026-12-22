import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap, provideRouter } from '@angular/router';
import { Observable, of, throwError } from 'rxjs';
import { Customer } from '../customer';
import { CustomerService } from '../customer-service';
import { NewCustomer } from '../new-customer';
import { CustomerEdit } from './customer-edit';

const alfreds: Customer = {
  CustomerID: 1,
  CustomerName: 'Alfreds Futterkiste',
  ContactName: 'Maria Anders',
  Address: 'Obere Str. 57',
  City: 'Berlin',
  PostalCode: '12209',
  Country: 'Germany',
};

async function showCustomerEdit(
  getCustomer: (id: number) => Observable<Customer | undefined>,
  updateCustomer: (id: number, customer: NewCustomer) => Observable<number> = () => of(1),
) {
  TestBed.configureTestingModule({
    imports: [CustomerEdit],
    providers: [
      provideRouter([]),
      {
        provide: ActivatedRoute,
        useValue: { snapshot: { paramMap: convertToParamMap({ id: '1' }) } },
      },
      { provide: CustomerService, useValue: { getCustomer, updateCustomer } },
    ],
  });
  const fixture = TestBed.createComponent(CustomerEdit);
  await fixture.whenStable();
  return fixture;
}

function typeInto(page: HTMLElement, selector: string, text: string) {
  const input = page.querySelector(selector) as HTMLInputElement;
  input.value = text;
  input.dispatchEvent(new Event('input'));
}

describe('CustomerEdit', () => {
  it('loads the customer with the ID from the address into the form', async () => {
    let loadedId: number | undefined;
    const fixture = await showCustomerEdit((id) => {
      loadedId = id;
      return of(alfreds);
    });
    const page: HTMLElement = fixture.nativeElement;

    expect(loadedId).toBe(1);
    expect(page.querySelector<HTMLInputElement>('#customer-name')?.value).toBe(
      'Alfreds Futterkiste',
    );
    expect(page.querySelector<HTMLInputElement>('#customer-city')?.value).toBe('Berlin');
  });

  it('shows a message instead of the form when the customer does not exist', async () => {
    const fixture = await showCustomerEdit(() => of(undefined));
    const page: HTMLElement = fixture.nativeElement;

    expect(page.querySelector('[role="alert"]')?.textContent).toContain('does not exist');
    expect(page.querySelector('form')).toBeNull();
  });

  it('explains what to check when the customer cannot be loaded', async () => {
    const fixture = await showCustomerEdit(() => throwError(() => new Error('API not reachable')));
    const page: HTMLElement = fixture.nativeElement;

    expect(page.querySelector('[role="alert"]')?.textContent).toContain(
      'cannot reach the REST API',
    );
    expect(page.querySelector('form')).toBeNull();
  });

  it('saves the changes for this ID and says so', async () => {
    let sentId: number | undefined;
    let sentCustomer: NewCustomer | undefined;
    const fixture = await showCustomerEdit(
      () => of(alfreds),
      (id, customer) => {
        sentId = id;
        sentCustomer = customer;
        return of(1);
      },
    );
    const page: HTMLElement = fixture.nativeElement;

    typeInto(page, '#customer-city', 'Hamburg');
    page.querySelector('button')?.click();
    await fixture.whenStable();

    expect(sentId).toBe(1);
    expect(sentCustomer).toEqual({
      CustomerName: 'Alfreds Futterkiste',
      ContactName: 'Maria Anders',
      Address: 'Obere Str. 57',
      City: 'Hamburg',
      PostalCode: '12209',
      Country: 'Germany',
    });
    expect(page.querySelector('[role="status"]')?.textContent).toContain('saved');
  });

  it('points out an empty name and sends nothing', async () => {
    let sentCustomer: NewCustomer | undefined;
    const fixture = await showCustomerEdit(
      () => of(alfreds),
      (_id, customer) => {
        sentCustomer = customer;
        return of(1);
      },
    );
    const page: HTMLElement = fixture.nativeElement;

    typeInto(page, '#customer-name', '');
    page.querySelector('button')?.click();
    await fixture.whenStable();

    expect(page.querySelector('#customer-name-error')?.textContent).toContain('Enter the name');
    expect(sentCustomer).toBeUndefined();
  });
});
