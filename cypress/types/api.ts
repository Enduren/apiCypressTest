// cypress/support/types/api.ts

export interface UserPayload {
  name: string;
  job: string;
}

export interface UserResponse extends UserPayload {
  id: string;
  createdAt?: string;
  updatedAt?: string;
}