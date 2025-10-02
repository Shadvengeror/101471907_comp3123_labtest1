//Kathan Yatin Parikh: 101471907

// Question 1

// Starting Question 1
const lowerCaseWords = (mixedArray) => {
  return new Promise((resolved, rejected) => {
    // Checking if the input is an array or not
    if (!Array.isArray(mixedArray)) {
      rejected('Input must be an array.');
      return;
    }

    // Filtering the non-strings elements and then lowercasing the remaining
    const result = mixedArray
      .filter(item => typeof item === 'string')  // This will keep only strings
      .map(word => word.toLowerCase());       // This will convert to lowercase

    // Resolving the result now
    resolved(result);
  });
};

// Example input
const mixedArray = ['Kathan', 'PIZZA', 10, true, 25, false, 'Wings'];

// Testing the function
lowerCaseWords(mixedArray)
  .then((output) => {
    console.log(output);  // The expected output: ['kathan', 'pizza', 'wings']
  })
  .catch((error) => {
    console.error(error); // Just in case there's an error
  });
