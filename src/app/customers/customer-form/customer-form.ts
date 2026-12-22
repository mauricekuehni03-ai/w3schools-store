import { Component, Injector, afterNextRender, inject, signal } from '@angular/core';
import { FieldTree, FormField, FormRoot, form, maxLength, required } from '@angular/forms/signals';
import { firstValueFrom } from 'rxjs';
import { refusalReason } from '../../api';
import { CustomerService } from '../customer-service';
import { NewCustomer } from '../new-customer';

const longestText = 255;

function emptyCustomer(): NewCustomer {
  return { CustomerName: '', ContactName: '', Address: '', City: '', PostalCode: '', Country: '' };
}

@Component({
  imports: [FormField, FormRoot],
  selector: 'app-customer-form',
  templateUrl: './customer-form.html',
})
export class CustomerForm {
  private readonly customerService = inject(CustomerService);
  private readonly injector = inject(Injector);

  protected readonly customer = signal(emptyCustomer());
  protected readonly savedCustomerId = signal<number | undefined>(undefined);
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

  protected showsError(field: FieldTree<string>): boolean {
    return field().touched() && field().invalid();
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
      const newId = await firstValueFrom(this.customerService.createCustomer(this.customer()));
      this.savedCustomerId.set(newId);
      this.customerForm().reset(emptyCustomer());
    } catch (error) {
      this.showSaveError(error);
    }
  }

  private clearMessages() {
    this.savedCustomerId.set(undefined);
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
