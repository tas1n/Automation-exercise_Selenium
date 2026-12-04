const unique = Date.now();

const testData = {
  baseUrl: 'https://www.automationexercise.com',
  productToSearch: 'Blue Top',
  registrationUser: {
    name: `QA Student ${unique}`,
    email: `qa.student.${unique}@example.com`,
    password: 'QaTest@12345',
    title: 'Mrs',
    birthDay: '10',
    birthMonth: '5',
    birthYear: '1999',
    firstName: 'QA',
    lastName: 'Student',
    company: 'Academic Project',
    address1: 'House 10, Road 5',
    address2: 'Dhanmondi',
    country: 'India',
    state: 'Dhaka',
    city: 'Dhaka',
    zipcode: '1209',
    mobile: '01700000000'
  },
  // Supply these through environment variables for login and checkout:
  // TEST_USER_EMAIL and TEST_USER_PASSWORD
  existingUser: {
    email: process.env.TEST_USER_EMAIL || '',
    password: process.env.TEST_USER_PASSWORD || ''
  },
  payment: {
    name: 'QA Student',
    cardNumber: '4111111111111111',
    cvc: '123',
    month: '12',
    year: '2030'
  }
};

module.exports = testData;