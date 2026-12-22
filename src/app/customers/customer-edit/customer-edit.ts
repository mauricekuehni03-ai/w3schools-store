import { Component, Injector, afterNextRender, inject, signal } from '@angular/core';
import { FieldTree, FormField, FormRoot, form, maxLength, required } from '@angular/forms/signals';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import { refusalReason } from '../../api';
import { CustomerService } from '../customer-service';
import { NewCustomer } from '../new-customer';

const longestText = 255;

@Component({
  imports: [FormField, FormRoot, RouterLink],
  selector: 'app-customer-edit',
  templateUrl: './customer-edit.html',
})
export class CustomerEdit {
  private readonly customerService = inject(CustomerService);
  private readonly injector = inject(Injector);
  protected readonly id = Number(inject(ActivatedRoute).snapshot.paramMap.get('id'));

  protected readonly customer = signal<NewCustomer>({
    CustomerName: '',
    ContactName: '',
    Address: '',
    City: '',
    PostalCode: '',
    Country: '',
  });
  protected readonly loaded = signal(false);
  protected readonly notFound = signal(false);
  protected readonly loadFailed = signal(false);
  protected readonly saved = signal(false);
  protected readonly refusal = signal<string | undefined>(undefined);
  protected readonly saveFailed = signal(false);

  protected readonly customerForm = form(
    this.customer,
    (field) => {
      required(field.CustomerName, { message: 'Enter the name of the customer.' });
      maxLength(field.CustomerName, longestText, {
        message: `The name can have at most ${longestText} characters.`,
      });
      maxLength(field.ContactName, longestText, {
        message: `The contact can have at most ${longestText} characters.`,
      });
      maxLength(field.Address, longestText, {
        message: `The address can have at most ${longestText} characters.`,
      });
      maxLength(field.City, longestText, {
        message: `The city can have at most ${longestText} characters.`,
      });
      maxLength(field.PostalCode, longestText, {
        message: `The postal code can have at most ${longestText} characters.`,
      });
      maxLength(field.Country, longestText, {
        message: `The country can have at most ${longestText} characters.`,
      });
    },
    {
      submission: {
        action: () => this.saveCustomer(),
        onInvalid: () => this.focusFirstInvalidFieldAfterRender(),
      },
    },
  );

  constructor() {
    this.loadCustomer();
  }

  protected showsError(field: FieldTree<string>): boolean {
    return field().touched() && field().invalid();
  }

  private async loadCustomer() {
    try {
      const customer = await firstValueFrom(this.customerService.getCustomer(this.id));
      if (customer === undefined) {
        this.notFound.set(true);
        return;
      }
      this.customer.set({
        CustomerName: customer.CustomerName ?? '',
        ContactName: customer.ContactName ?? '',
        Address: customer.Address ?? '',
        City: customer.City ?? '',
        PostalCode: customer.PostalCode ?? '',
        Country: customer.Country ?? '',
      });
      this.loaded.set(true);
    } catch {
      this.loadFailed.set(true);
    }
  }

  private focusFirstInvalidFieldAfterRender() {
    afterNextRender(
      () => {
        const firstError = this.customerForm().errorSummary()[0];
        firstError?.fieldTree().focusBoundControl();
      },
      { injector: this.injector },
    );
  }

  private async saveCustomer() {
    this.clearMessages();
    try {
      await firstValueFrom(this.customerService.updateCustomer(this.id, this.customer()));
      this.saved.set(true);
    } catch (error) {
      this.showSaveError(error);
    }
  }

  private clearMessages() {
    this.saved.set(false);
    this.refusal.set(undefined);
    this.saveFailed.set(false);
  }

  private showSaveError(error: unknown) {
    const reason = refusalReason(error);
    if (reason) {
      this.refusal.set(reason);
      return;
    }
    this.saveFailed.set(true);
  }
}
