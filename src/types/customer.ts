export interface Address {
  id: string;
  street: string;
  city: string;
  state: string;
  pincode: string;
  country?: string;
  isDefault?: boolean;
}

export interface Customer {
  id: string;
  firstName: string;
  lastName: string;
  phoneNumber: string;
  email?: string;
  addresses: Address[];
  createdAt: string;
  updatedAt: string;
}

export interface CustomerFormData {
  firstName: string;
  lastName: string;
  phoneNumber: string;
  email?: string;
  street: string;
  city: string;
  state: string;
  pincode: string;
  country?: string;
}