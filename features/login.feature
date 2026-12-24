Feature: Login

  Scenario: Successful login
    Given I am on the login page
    When I enter my username "standard_user"
    And I enter my password "secret_sauce"
    And I click the login button
    Then I should be redirected to the products page

  Scenario: Locked out user cannot log in
    Given I am on the login page
    When I enter my username "locked_out_user"
    And I enter my password "secret_sauce"
    And I click the login button
    Then I should see the error message "Sorry, this user has been locked out."
