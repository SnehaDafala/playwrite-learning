    import { Given, When, Then } from "@cucumber/cucumber";
    import { chromium } from "playwright";

    let browser;
    let page;

    Given("user navigate to {string}", async function(url){
    browser = await chromium.launch({headless: false});
    page = await browser.newPage();
    await page.goto(url);
    });

    When("user enter {string} in {string} textbox", async function(data, dataBox){
    //page.locator("").fill("")
    console.log("")
    })

    When("user click on login button", async function(){
    console.log("")
    })

    When("user validate dashboard", async function(){
    console.log("")
    })

    When("user validate error msg {string}", async function(errorMsg){
console.log("")
})
Feature: login functionality for abcd application

  Background:
    Given user navigate to "https://www.amazon.com"

  Scenario: user able to login successfully
    When user enter "username1" in "username" textbox
    And user enter "password1" in "password" textbox
    And user click on login button
    Then user validate dashboard

  Scenario Outline: verify errormsg for execution
    When user enter "<username>" in "username" textbox
    And user enter "<password>" in "password" textbox
    And user click on login button
    Then user validate error msg "<errormsg>"

    Examples:
      | username  | password  | errormsg                           |
      |           | password1 | Please provide username            |
      | username1 |           | Please provide Password            |
      | adfasd    | asdfasd   | Please provide Correct Credentials |




# Scenario: user verify error msg when user provide empty username
#     When user enter "" in "username" textbox
#     And  user enter "password1" in "password" textbox
#     And user click on login button
#     Then user validate error msg "Please provide username"
# Scenario: user verify error msg when user provide empty password
#     When user enter "username1" in "username" textbox
#     And  user enter "" in "password" textbox
#     And user click on login button
#     Then user validate error msg "Please provide Password"
# Scenario: user verify error msg when user provide wrong credentials
#     When user enter "dfadsf" in "username" textbox
#     And  user enter "asdfad" in "password" textbox
#     And user click on login button
#     Then user validate error msg "Please provide Correct Credentials"