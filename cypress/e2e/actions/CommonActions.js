export class CommonActions {
  // enter value into a field
  enterValueInfield(webelement_identifier, value) {
    cy.get(webelement_identifier).clear();
    cy.get(webelement_identifier).type(value);
  }
  // select a value from a dropdown list by its text
  selectItemFromDropDown(webelement_identifier, expectedValue) {
    cy.get(webelement_identifier).select(expectedValue)
  }
  // Click on a web element
  clickOnWebElement(webelement_identifier) {
    cy.get(webelement_identifier).click();
  }

  // assert that a web element is visible
  verifyWebElementIsVisible(webelement_identifier) {
    cy.get(webelement_identifier).should("be.visible");
  }
}
