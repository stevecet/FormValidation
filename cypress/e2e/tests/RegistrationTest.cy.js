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
});
