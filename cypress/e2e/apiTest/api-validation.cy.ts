// cypress/e2e/api-validation.cy.ts

import { UserPayload, UserResponse } from '../../types/api';

describe('User Management REST API Verification', () => {
  // Use a base URL specific to your API endpoints if different from the UI
  const apiBaseUrl = 'https://reqres.in/api';
  let createdUserId: string;

  // Ensure clean state before executing suites
  beforeEach(() => {
    cy.log('Initializing API Test Scenario');
  });

  // --- GET REQUEST ---
  it('GET - should retrieve a list of users and validate response structure', () => {
    cy.request({
      method: 'GET',
      url: `${apiBaseUrl}/users?page=2`,
      headers: {
        'Content-Type': 'application/json'
      }
    }).then((response) => {
      // 1. Verify Status Code
      expect(response.status).to.eq(200);

      // 2. Validate Response Timings & Headers
      expect(response.duration).to.be.lessThan(1000); // SLA check (under 1s)
      expect(response.headers['content-type']).to.include('application/json');

      // 3. Assert on Response Body Structure
      expect(response.body).to.have.property('page', 2);
      expect(response.body.data).to.be.an('array');
      expect(response.body.data.length).to.be.greaterThan(0);

      // Validate the first user object schema
      const firstUser = response.body.data[0];
      expect(firstUser).to.have.keys('id', 'email', 'first_name', 'last_name', 'avatar');
    });
  });

  // --- POST REQUEST ---
  it('POST - should create a new user and capture the ID', () => {
    const newUser: UserPayload = {
      name: 'John Doe',
      job: 'Senior QA Engineer'
    };

    cy.request<UserResponse>({
      method: 'POST',
      url: `${apiBaseUrl}/users`,
      body: newUser
    }).then((response) => {
      expect(response.status).to.eq(201); // 201 Created
      
      // Assert payload consistency
      expect(response.body.name).to.eq(newUser.name);
      expect(response.body.job).to.eq(newUser.job);
      
      // Ensure the API generated metadata
      expect(response.body).to.have.property('id');
      expect(response.body).to.have.property('createdAt');

      // Store the ID dynamically for subsequent steps (PUT/DELETE)
      createdUserId = response.body.id;
      cy.log(`Saved Created User ID: ${createdUserId}`);
    });
  });

  // --- PUT REQUEST ---
  it('PUT - should modify an existing user profile', () => {
    // Fail-safe if POST step failed
    const targetId = createdUserId || '2'; 

    const updatedUser: UserPayload = {
      name: 'John Doe',
      job: 'Lead SDET' // Promotion!
    };

    cy.request<UserResponse>({
      method: 'PUT',
      url: `${apiBaseUrl}/users/${targetId}`,
      body: updatedUser
    }).then((response) => {
      expect(response.status).to.eq(200); // 200 OK
      
      // Verify the field was modified successfully
      expect(response.body.name).to.eq(updatedUser.name);
      expect(response.body.job).to.eq(updatedUser.job);
      expect(response.body).to.have.property('updatedAt');
    });
  });

  // --- DELETE REQUEST ---
  it('DELETE - should remove a user and verify empty state response', () => {
    const targetId = createdUserId || '2';

    cy.request({
      method: 'DELETE',
      url: `${apiBaseUrl}/users/${targetId}`
    }).then((response) => {
      expect(response.status).to.eq(204); // 204 No Content
      expect(response.body).to.be.empty;
    });
  });
});