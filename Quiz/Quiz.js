function getMonthName(monthNumber) {
  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  let month = Number(monthNumber);

  if (Number.isInteger(month) && month >= 1 && month <= 12) {
    return months[month - 1];
  } else {
    return "Invalid Month";
  }
}

module.exports = getMonthName;

if (typeof prompt !== "undefined") {
  let userInput = prompt("Enter month number 1-12:");
  let monthName = getMonthName(userInput);
  console.log(monthName);
}