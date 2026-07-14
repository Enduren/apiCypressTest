// cypress/support/pages/BasePage.ts

export abstract class BasePage {
  /**
   * The page path relative to the baseUrl (e.g., '/login')
   */
  protected abstract readonly pagePath: string;

  /**
   * Navigates to the page and ensures the network/DOM is settled
   */
  public visit(): this {
    cy.visit(this.pagePath);
    this.waitForPageLoad();
    return this;
  }

  /**
   * Hook for pages to declare what makes them "ready" 
   * (Prevents flaky test execution)
   */
  public abstract waitForPageLoad(): this;

  /**
   * Reusable custom wrapper to handle element retrieval with explicit logging
   */
  protected getElement(selector: string, options?: Partial<Cypress.Timeoutable>): Cypress.Chainable<JQuery<HTMLElement>> {
    return cy.get(selector, options);
  }
}