import { CommonActions } from "./../actions/CommonActions";

const ca = new CommonActions();

export class RegistrationPage {
  // Web element identifiers for Registration Page

  name_field_identifier = '[name="ContactName"]';
  number_field_identifier = '[name="contactnumber"]';
  date_field_identifier = '[name="pickupdate"]';
  payment_method_field_identifier = '[name="payment"]';
  signup_button_identifier = '[type="submit"]';

  // Action methods for Registration Page web elements

  enterContactName(value) {
    ca.enterValueInfield(this.name_field_identifier, value);
  }

  enterContactNumber(value) {
    ca.enterValueInfield(this.number_field_identifier, value);
  }

  enterUpDate(value) {
    ca.enterValueInfield(this.date_field_identifier, value);
  }

  selectPaymentMethod(value) {
    ca.selectItemFromDropDown(this.payment_method_field_identifier, value);
  }

  clickOnSignUp() {
    ca.clickOnWebElement(this.signup_button_identifier);
    cy.wait(1500)
  }

  checkTextIsVisible(value) {
    ca.verifyWebElementIsVisible(value);
  }
  checkTextIsNotVisible(value) {
    ca.verifyWebElementIsNotVisible(value);
  }
}
