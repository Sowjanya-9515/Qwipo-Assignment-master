import { Customer, CustomerFormData, Address } from '@/types/customer';

const MOCK_CUSTOMERS: Customer[] = [
  {
    id: '1',
    firstName: 'John',
    lastName: 'Doe',
    phoneNumber: '+1234567890',
    email: 'john.doe@email.com',
    addresses: [
      {
        id: 'addr1',
        street: '123 Main St',
        city: 'New York',
        state: 'NY',
        pincode: '10001',
        country: 'USA',
        isDefault: true
      },
      {
        id: 'addr2',
        street: '456 Oak Ave',
        city: 'Brooklyn',
        state: 'NY',
        pincode: '11201',
        country: 'USA',
        isDefault: false
      }
    ],
    createdAt: '2024-01-15T10:30:00Z',
    updatedAt: '2024-01-15T10:30:00Z'
  },
  {
    id: '2',
    firstName: 'Jane',
    lastName: 'Smith',
    phoneNumber: '+1987654321',
    email: 'jane.smith@email.com',
    addresses: [
      {
        id: 'addr3',
        street: '789 Pine St',
        city: 'Los Angeles',
        state: 'CA',
        pincode: '90210',
        country: 'USA',
        isDefault: true
      }
    ],
    createdAt: '2024-01-16T14:20:00Z',
    updatedAt: '2024-01-16T14:20:00Z'
  }
];

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export class CustomerAPI {
  static async getCustomers(page = 1, limit = 10, search = '', city = '', state = '', pincode = ''): Promise<{
    customers: Customer[];
    total: number;
    page: number;
    totalPages: number;
  }> {
    await delay(500);
    
    let filtered = [...MOCK_CUSTOMERS];
    
    if (search) {
      filtered = filtered.filter(customer => 
        customer.firstName.toLowerCase().includes(search.toLowerCase()) ||
        customer.lastName.toLowerCase().includes(search.toLowerCase()) ||
        customer.phoneNumber.includes(search) ||
        customer.email?.toLowerCase().includes(search.toLowerCase())
      );
    }
    
    if (city) {
      filtered = filtered.filter(customer =>
        customer.addresses.some(addr => addr.city.toLowerCase().includes(city.toLowerCase()))
      );
    }
    
    if (state) {
      filtered = filtered.filter(customer =>
        customer.addresses.some(addr => addr.state.toLowerCase().includes(state.toLowerCase()))
      );
    }
    
    if (pincode) {
      filtered = filtered.filter(customer =>
        customer.addresses.some(addr => addr.pincode.includes(pincode))
      );
    }
    
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    const paginatedCustomers = filtered.slice(startIndex, endIndex);
    
    return {
      customers: paginatedCustomers,
      total: filtered.length,
      page,
      totalPages: Math.ceil(filtered.length / limit)
    };
  }

  static async getCustomer(id: string): Promise<Customer | null> {
    await delay(300);
    return MOCK_CUSTOMERS.find(customer => customer.id === id) || null;
  }

  static async createCustomer(data: CustomerFormData): Promise<Customer> {
    await delay(500);
    
    const newCustomer: Customer = {
      id: Date.now().toString(),
      firstName: data.firstName,
      lastName: data.lastName,
      phoneNumber: data.phoneNumber,
      email: data.email,
      addresses: [
        {
          id: Date.now().toString() + '_addr',
          street: data.street,
          city: data.city,
          state: data.state,
          pincode: data.pincode,
          country: data.country || 'USA',
          isDefault: true
        }
      ],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    MOCK_CUSTOMERS.push(newCustomer);
    return newCustomer;
  }

  static async updateCustomer(id: string, data: Partial<CustomerFormData>): Promise<Customer> {
    await delay(500);
    
    const customerIndex = MOCK_CUSTOMERS.findIndex(c => c.id === id);
    if (customerIndex === -1) {
      throw new Error('Customer not found');
    }
    
    const customer = MOCK_CUSTOMERS[customerIndex];
    const updatedCustomer = {
      ...customer,
      ...data,
      updatedAt: new Date().toISOString()
    };
    
    MOCK_CUSTOMERS[customerIndex] = updatedCustomer;
    return updatedCustomer;
  }

  static async deleteCustomer(id: string): Promise<void> {
    await delay(500);
    
    const customerIndex = MOCK_CUSTOMERS.findIndex(c => c.id === id);
    if (customerIndex === -1) {
      throw new Error('Customer not found');
    }
    
    MOCK_CUSTOMERS.splice(customerIndex, 1);
  }

  static async addAddress(customerId: string, address: Omit<Address, 'id'>): Promise<Address> {
    await delay(500);
    
    const customer = MOCK_CUSTOMERS.find(c => c.id === customerId);
    if (!customer) {
      throw new Error('Customer not found');
    }
    
    const newAddress: Address = {
      ...address,
      id: Date.now().toString() + '_addr'
    };
    
    customer.addresses.push(newAddress);
    customer.updatedAt = new Date().toISOString();
    
    return newAddress;
  }

  static async updateAddress(customerId: string, addressId: string, data: Partial<Address>): Promise<Address> {
    await delay(500);
    
    const customer = MOCK_CUSTOMERS.find(c => c.id === customerId);
    if (!customer) {
      throw new Error('Customer not found');
    }
    
    const addressIndex = customer.addresses.findIndex(a => a.id === addressId);
    if (addressIndex === -1) {
      throw new Error('Address not found');
    }
    
    customer.addresses[addressIndex] = { ...customer.addresses[addressIndex], ...data };
    customer.updatedAt = new Date().toISOString();
    
    return customer.addresses[addressIndex];
  }

  static async deleteAddress(customerId: string, addressId: string): Promise<void> {
    await delay(500);
    
    const customer = MOCK_CUSTOMERS.find(c => c.id === customerId);
    if (!customer) {
      throw new Error('Customer not found');
    }
    
    const addressIndex = customer.addresses.findIndex(a => a.id === addressId);
    if (addressIndex === -1) {
      throw new Error('Address not found');
    }
    
    customer.addresses.splice(addressIndex, 1);
    customer.updatedAt = new Date().toISOString();
  }
}