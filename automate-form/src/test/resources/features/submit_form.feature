Feature: Multi-step registration form submission

  Scenario: Successfully submit the registration form
    Given I open the registration form
    When I fill in personal information
      | firstName   | Jane       |
      | lastName    | Doe        |
      | dateOfBirth | 1990-06-15 |
      | gender      | female     |
    And I click Next on step 1
    When I fill in contact details
      | email | jane.doe@example.com |
      | phone | +15550001234         |
    And I click Next on step 2
    When I fill in address details
      | street  | 123 Main St   |
      | city    | Springfield   |
      | state   | IL            |
      | zip     | 62701         |
      | country | United States |
    And I click Next on step 3
    Then I should see the review page
    When I submit the form
    Then I should see the success confirmation