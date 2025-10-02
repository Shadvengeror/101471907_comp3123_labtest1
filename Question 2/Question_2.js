// Kathan Yatin Parikh: 101471907

// Question 2

// Function that will be resolving a promise after 500ms
const resolvedPromise = () => {
  return new Promise((resolved) => {
    setTimeout(() => {
      resolved({ message: 'delayed success!' });
    }, 500);
  });
};

// Function that will be rejecting a promise after 500ms
const rejectedPromise = () => {
  return new Promise((_, rejectd) => {
    setTimeout(() => {
      rejectd(new Error('error: delayed exception!'));
    }, 500);
  });
};

// Calling the resolvedPromise and handling the result
resolvedPromise()
  .then((result) => {
    console.log('Resolved:', result);
  })
  .catch((err) => {
    console.error('Error:', err.message);
  });

// Calling the rejectedPromise and handling the error
rejectedPromise()
  .then((result) => {
    console.log('Resolved:', result);
  })
  .catch((err) => {
    console.error('Rejected:', err.message);
  });

