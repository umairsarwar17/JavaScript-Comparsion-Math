let currentMomentValue = new Date();
console.log(currentMomentValue);
//Sirf Current Date
let todayDateObject = new Date();
console.log(todayDateObject.toDateString());
//Current Time
let presentClockObject = new Date();
console.log(presentClockObject.toTimeString());
//Custom Date
let customBirthdayObject = new Date(2000, 4, 15);
console.log(customBirthdayObject);
//String Format Se
let stringBasedDateObject = new Date("2026-12-25");
console.log(stringBasedDateObject);
//Date Se Values Nikalna (Get Methods
let dateExtractionObject = new Date();
let extractedYearValue = dateExtractionObject.getFullYear();
let extractedMonthValue = dateExtractionObject.getMonth();
let extractedDateValue = dateExtractionObject.getDate();
let extractedDayValue = dateExtractionObject.getDay();
let extractedHourValue = dateExtractionObject.getHours();
let extractedMinuteValue = dateExtractionObject.getMinutes();
console.table([
  dateExtractionObject,
  extractedYearValue,
  extractedMonthValue,
  extractedDayValue,
  extractedHourValue,
  extractedMinuteValue,
]);
//Date Set Karna (Set Methods)
let modifyDateObject = new Date();
modifyDateObject.setFullYear(2030);
modifyDateObject.setMonth(11);
modifyDateObject.setDate(20);
console.log(modifyDateObject);
//Timestamp (Milliseconds)
let timestampNowValue = Date.now();
console.log(timestampNowValue);
//Date Difference Nikalna
let startDateObject = new Date("2026-01-01");
let endDateObject = new Date("2026-12-31");
let differenceMillisecondsValue = endDateObject - startDateObject;
let differenceDaysValue = differenceMillisecondsValue / (1000 * 60 * 60 * 24);
console.log(differenceDaysValue);
//Real Time Clock Banana
let liveClockObject = new Date();
console.log(liveClockObject.toLocaleTimeString());
//toLocaleString()
let localeDateObject = new Date();
console.log(localeDateObject.toLocaleString());

//Mini Project:
let birthYearObject = new Date(2002, 10, 11);
let currentYearObject = new Date();
let calculatedAgeValue =
  currentYearObject.getFullYear() - birthYearObject.getFullYear();
console.log(calculatedAgeValue);
