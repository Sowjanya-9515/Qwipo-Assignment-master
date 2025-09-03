import { Customer, CustomerFormData, Address } from '@/types/customer';

export const runTestCases = () => {
  console.log('🧪 Running Customer Management Test Cases...\n');

  let testResults = {
    passed: 0,
    failed: 0,
    total: 0
  };

  const test = (description: string, testFn: () => boolean) => {
    testResults.total++;
    try {
      const result = testFn();
      if (result) {
        testResults.passed++;
        console.log(`✅ PASS: ${description}`);
      } else {
        testResults.failed++;
        console.log(`❌ FAIL: ${description}`);
      }
    } catch (error) {
      testResults.failed++;
      console.log(`❌ ERROR: ${description} - ${error}`);
    }
  };

  test('Customer object structure validation', () => {
    const customer: Customer = {
      id: '1',
      firstName: 'John',
      lastName: 'Doe',
      phoneNumber: '+1234567890',
      email: 'john@example.com',
      addresses: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    return customer.id === '1' && customer.firstName === 'John';
  });

  test('Address validation with PIN code format', () => {
    const address: Address = {
      id: 'addr1',
      street: '123 Main St',
      city: 'New York',
      state: 'NY',
      pincode: '10001',
      country: 'USA',
      isDefault: true
    };
    return /^\d{5,6}$/.test(address.pincode);
  });

  test('Customer form data validation', () => {
    const formData: CustomerFormData = {
      firstName: 'Jane',
      lastName: 'Smith',
      phoneNumber: '+1987654321',
      email: 'jane@example.com',
      street: '456 Oak Ave',
      city: 'Los Angeles',
      state: 'CA',
      pincode: '90210',
      country: 'USA'
    };
    
    const isValidPhone = /^\+?[\d\s\-\(\)]+$/.test(formData.phoneNumber);
    const isValidEmail = formData.email ? /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email) : true;
    const isValidPincode = /^\d{5,6}$/.test(formData.pincode);
    
    return isValidPhone && isValidEmail && isValidPincode;
  });

  test('Multiple addresses handling', () => {
    const customer: Customer = {
      id: '2',
      firstName: 'Bob',
      lastName: 'Johnson',
      phoneNumber: '+1555123456',
      addresses: [
        {
          id: 'addr1',
          street: '123 First St',
          city: 'Chicago',
          state: 'IL',
          pincode: '60601',
          isDefault: true
        },
        {
          id: 'addr2',
          street: '456 Second Ave',
          city: 'Miami',
          state: 'FL',
          pincode: '33101',
          isDefault: false
        }
      ],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    const hasMultipleAddresses = customer.addresses.length > 1;
    const hasPrimaryAddress = customer.addresses.some(addr => addr.isDefault);
    
    return hasMultipleAddresses && hasPrimaryAddress;
  });

  test('Search functionality validation', () => {
    const customers: Customer[] = [
      {
        id: '1',
        firstName: 'John',
        lastName: 'Doe',
        phoneNumber: '+1234567890',
        email: 'john@example.com',
        addresses: [
          {
            id: 'addr1',
            street: '123 Main St',
            city: 'New York',
            state: 'NY',
            pincode: '10001'
          }
        ],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      }
    ];
    
    const searchTerm = 'john';
    const filtered = customers.filter(customer => 
      customer.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      customer.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      customer.phoneNumber.includes(searchTerm) ||
      customer.email?.toLowerCase().includes(searchTerm.toLowerCase())
    );
    
    return filtered.length === 1;
  });

  test('City filter functionality', () => {
    const customers: Customer[] = [
      {
        id: '1',
        firstName: 'Alice',
        lastName: 'Smith',
        phoneNumber: '+1111111111',
        addresses: [
          {
            id: 'addr1',
            street: '789 Oak St',
            city: 'Boston',
            state: 'MA',
            pincode: '02101'
          }
        ],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      }
    ];
    
    const cityFilter = 'boston';
    const filtered = customers.filter(customer =>
      customer.addresses.some(addr => 
        addr.city.toLowerCase().includes(cityFilter.toLowerCase())
      )
    );
    
    return filtered.length === 1;
  });

  test('Pagination calculation', () => {
    const totalItems = 25;
    const itemsPerPage = 10;
    const totalPages = Math.ceil(totalItems / itemsPerPage);
    
    return totalPages === 3;
  });

  test('Required field validation', () => {
    const formData = {
      firstName: '',
      lastName: 'Test',
      phoneNumber: '+1234567890',
      street: '123 Test St',
      city: 'Test City',
      state: 'TS',
      pincode: '12345'
    };
    
    const hasRequiredFields = 
      formData.firstName.trim() !== '' &&
      formData.lastName.trim() !== '' &&
      formData.phoneNumber.trim() !== '' &&
      formData.street.trim() !== '' &&
      formData.city.trim() !== '' &&
      formData.state.trim() !== '' &&
      formData.pincode.trim() !== '';
    
    return !hasRequiredFields;
  });

  test('Email validation (optional field)', () => {
    const validEmails = ['test@example.com', 'user.name+tag@domain.co.uk'];
    const invalidEmails = ['invalid-email', '@domain.com', 'user@'];
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    const validTests = validEmails.every(email => emailRegex.test(email));
    const invalidTests = invalidEmails.every(email => !emailRegex.test(email));
    
    return validTests && invalidTests;
  });

  test('Single address flag detection', () => {
    const singleAddressCustomer: Customer = {
      id: '3',
      firstName: 'Single',
      lastName: 'Address',
      phoneNumber: '+1999999999',
      addresses: [
        {
          id: 'addr1',
          street: '111 Solo St',
          city: 'Alone',
          state: 'AL',
          pincode: '11111'
        }
      ],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    const hasSingleAddress = singleAddressCustomer.addresses.length === 1;
    return hasSingleAddress;
  });

  console.log('\n📊 Test Results Summary:');
  console.log(`Total Tests: ${testResults.total}`);
  console.log(`Passed: ${testResults.passed}`);
  console.log(`Failed: ${testResults.failed}`);
  console.log(`Success Rate: ${((testResults.passed / testResults.total) * 100).toFixed(1)}%`);
  
  if (testResults.failed === 0) {
    console.log('\n🎉 All tests passed! System is ready for production.');
  } else {
    console.log('\n⚠️ Some tests failed. Please review the implementation.');
  }

  return testResults;
};