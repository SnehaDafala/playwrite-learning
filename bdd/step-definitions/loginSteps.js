const { Given, When, Then } = require('@cucumber/cucumber');

Given('user is on Amazon login page', function () {
    console.log('User is on Amazon login page');
});

When('user enters valid email and password', function () {
    console.log('User enters valid email and password');
});

Then('user should be redirected to Amazon home page', function () {
    console.log('User should be redirected to Amazon home page');
});