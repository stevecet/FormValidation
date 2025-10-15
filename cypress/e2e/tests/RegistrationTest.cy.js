import { RegistrationPage } from "../pages/RegistrationPage";

const registration = new RegistrationPage();
let user_data_path = "registration.json";

describe("Testing Registration validations", () => {
  let userData = null;
  before(() => {
    // Loading the user Data from fixture
    cy.fixture(user_data_path).then((data) => {
      userData = data;
    });
  });
  beforeEach(function () {
    // Browse to the registration page
    cy.visit("/");
  });

  //Test case 1
  it("Verify successful registration with valid information", () => {
    registration.enterContactName(userData.correct_data.name);
    registration.enterContactNumber(userData.correct_data.number);
    registration.enterUpDate(userData.correct_data.date);
    registration.selectPaymentMethod(userData.correct_data.payment_method);
    registration.clickOnSignUp();
  });

  //Test case 2
  it("Verify failed registration without entering information", () => {
    registration.clickOnSignUp();
  });

  //Test case 3
  it("Verify 'Contact Name' field displays 'Looks good!' beneath it on submitting valid information", () => {
    registration.enterContactName(userData.correct_data.name);
    registration.clickOnSignUp();
    registration.checkTextIsVisible(userData.validation_messages.valid_name);
  });

  //Test case 4
  it("Verify 'Contact number' field turns green on submitting valid number", () => {
    registration.enterContactNumber(userData.correct_data.number);
    registration.clickOnSignUp();
    registration.checkTextIsNotVisible(userData.validation_messages.invalid_number);
  });

  //Test case 5
  it("Verify 'PickUp Date' field turns green on submitting valid date", () => {
    registration.enterUpDate(userData.correct_data.date);
    registration.clickOnSignUp();
    registration.checkTextIsNotVisible(userData.validation_messages.invalid_date);
  });

  //Test case 6
  it("Verify 'PickUp Date' field turns green on submitting valid payment method", () => {
    registration.selectPaymentMethod(userData.correct_data.payment_method);
    registration.clickOnSignUp();
    registration.checkTextIsNotVisible(userData.validation_messages.invalid_payment_method);
  });

  //Test case 7
  it("Verify 'Contact Name' field displays validation error on submitting without filling", () => {
    registration.enterContactNumber(userData.correct_data.number);
    registration.enterUpDate(userData.correct_data.date);
    registration.selectPaymentMethod(userData.correct_data.payment_method);
    registration.clickOnSignUp();
    registration.checkTextIsVisible(userData.validation_messages.invalid_name);
  });

  //Test case 8
  it("Verify 'Contact number' field displays validation error on submitting without filling", () => {
    registration.enterContactName(userData.correct_data.name);
    registration.enterUpDate(userData.correct_data.date);
    registration.selectPaymentMethod(userData.correct_data.payment_method);
    registration.clickOnSignUp();
    registration.checkTextIsVisible(userData.validation_messages.invalid_number);
  });

  //Test case 9
  it("Verify 'PickUp Date' field displays validation error on submitting without filling", () => {
    registration.enterContactName(userData.correct_data.name);
    registration.enterContactNumber(userData.correct_data.number);
    registration.selectPaymentMethod(userData.correct_data.payment_method);
    registration.clickOnSignUp();
    registration.checkTextIsVisible(userData.validation_messages.invalid_date);
  });

  //Test case 10
  it("Verify 'Payment Method' field displays validation error on submitting without filling", () => {
    registration.enterContactName(userData.correct_data.name);
    registration.enterContactNumber(userData.correct_data.number);
    registration.enterUpDate(userData.correct_data.date);
    registration.clickOnSignUp();
    registration.checkTextIsVisible(userData.validation_messages.invalid_payment_method);
  });
  
  //Test case 11
  it(" Verify 'Contact number' field displays validation error on entering an invalid number", () => {
    registration.enterContactName(userData.correct_data.name);
    registration.enterContactNumber(userData.incorrect_data.number);
    registration.enterUpDate(userData.correct_data.date);
    registration.selectPaymentMethod(userData.correct_data.payment_method);
    registration.clickOnSignUp();
  });
});
