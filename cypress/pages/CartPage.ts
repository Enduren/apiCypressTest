// cypress/support/pages/CartPage.ts

import { BasePage } from './BasePage';

export class CartPage extends BasePage {
  protected readonly pagePath = '/cart';

  private readonly locators = {
    cartHeader: '[data-testid="cart-title"]',
    cartItemsList: '[data-testid="cart-item-row"]',
    cartTotalAmount: '[data-testid="cart-total-price"]',
    checkoutButton: '[data-testid="proceed-to-checkout"]',
    emptyCartMessage: '[data-testid="empty-cart-alert"]'
  } as const;

  public waitForPageLoad(): this {
    // Ensure the cart grid or container is rendered and stable before interacting
    this.getElement(this.locators.cartHeader)
      .should('be.visible')
      .and('contain.text', 'Your Shopping Cart');
    return this;
  }

  /**
   * Retrieves the total count of distinct product line items currently in the cart
   * @returns Cypress.Chainable<number>
   */
  public getLineItemCount(): Cypress.Chainable<number> {
    return this.getElement(this.locators.cartItemsList).then(($items) => {
      return $items.length;
    });
  }

  /**
   * Extracts and normalizes the text representing the overall cart total
   * @returns Cypress.Chainable<string>
   */
  public getCartTotal(): Cypress.Chainable<string> {
    return this.getElement(this.locators.cartTotalAmount)
      .invoke('text')
      .then((text) => text.trim());
  }

  /**
   * Proceeds to the checkout flow
   * In a full framework, this would return a new CheckoutPage instance
   */
  public proceedToCheckout(): void {
    cy.log('Proceeding to checkout funnel');
    this.getElement(this.locators.checkoutButton)
      .should('not.be.disabled')
      .click();
  }
}