// cypress/support/pages/ProductPage.ts

import { BasePage } from './BasePage';
import { CartPage } from './CartPage';

// Strongly typed interface for data injection
interface ProductDetails {
  size: 'S' | 'M' | 'L' | 'XL';
  quantity: number;
}

export class ProductPage extends BasePage {
  protected readonly pagePath = '/products/running-shoes';

  // Locators are private & read-only. 
  // No test spec should EVER touch a raw selector or cy.get() directly.
  private readonly locators = {
    sizeDropdown: '[data-testid="product-size-select"]',
    quantityInput: '[data-testid="product-qty-input"]',
    addToCartBtn: '[data-testid="add-to-cart-button"]',
    cartNotification: '.mini-cart-success-toast',
    viewCartLink: '[data-testid="view-cart-link"]'
  } as const;

  public waitForPageLoad(): this {
    // Assert against a reliable state-defining element instead of a static timeout
    this.getElement(this.locators.addToCartBtn).should('be.visible');
    return this;
  }

  /**
   * Configures product configurations dynamically using custom types
   */
  public configureProduct({ size, quantity }: ProductDetails): this {
    cy.log(`Configuring product: Size ${size}, Qty ${quantity}`);
    
    this.getElement(this.locators.sizeDropdown).select(size);
    this.getElement(this.locators.quantityInput)
      .clear()
      .type(quantity.toString());
      
    return this; // Allows chaining
  }

  /**
   * Interacts with the page and asserts internal state changes immediately
   */
  public addToCart(): this {
    this.getElement(this.locators.addToCartBtn).click();
    
    // Explicit wait on DOM mutations to prevent race conditions
    this.getElement(this.locators.cartNotification)
      .should('be.visible')
      .and('contain.text', 'Added to cart');
      
    return this;
  }

  /**
   * Action causes navigation -> Returns the next logical Page Object Model
   */
  public navigateToCart(): CartPage {
    this.getElement(this.locators.viewCartLink).click();
    return new CartPage().waitForPageLoad();
  }
}