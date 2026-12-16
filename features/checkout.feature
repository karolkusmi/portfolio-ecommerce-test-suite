Feature: checkout

    
    Scenario: Log in and complete the purchase of the first product
    Given I am on the login page
    When I log in with valid credentials
    And I add the first product to the cart
    And I go to the cart page
    And I click on proceed to checkout
    And I click on place order
    And I fill in the payment details
    And I click on pay and confirm order
    Then I should see the order confirmation