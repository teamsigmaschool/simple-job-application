function checkEligibility() {
  let age = prompt('What is your age?');
  let language = prompt('What programming language do you know?');

  age = parseInt(age);
  language = language.toLowerCase();

  if (age >= 18 && language === 'javascript') {
    alert("You're eligible to apply!\nWelcome, JavaScript Developer!");
  } else if (age < 18) {
    alert('You must be at least 18.');
  } else if (language !== 'javascript') {
    alert('We are only hiring JavaScript developers at the moment.');
  } else {
    alert('Something went wrong. Please try again.');
  }
}
