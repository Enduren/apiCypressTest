describe('My First TypeScript Test', () => {
  it('should visit the homepage and check the title', () => {
    cy.visit('https://example.cypress.io');
    
    // Explicitly typing a variable to demonstrate TypeScript working
    const expectedText: string = 'Kitchen Sink';
    
    cy.contains('h1', expectedText).should('be.visible');
  });
});