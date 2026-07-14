// cypress/e2e/checkout.cy.ts

import { ProductPage } from '../pages/ProductPage';

describe('E-Commerce Checkout Flow', () => {
  let productPage: ProductPage;

  beforeEach(() => {
    productPage = new ProductPage();
  });

  it('should successfully add a configured item to the cart', () => {
    // Elegant, self-documenting fluent API execution
    const cartPage = productPage
      .visit()
      .configureProduct({ size: 'M', quantity: 2 })
      .addToCart()
      .navigateToCart();

    // Verification occurs neatly on the final page target
    cartPage.getLineItemCount().should('eq', 2);
    cartPage.getCartTotal().should('contain', '$120.00');
  });
});