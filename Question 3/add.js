// Kathan Yatin Parikh: 101471907

// Question 3 - Part 1: add.js

const fs = require('fs');
const path = require('path');

// The path of the directory will be: ./Logs (relative to current file)
const logsDir = path.join(__dirname, 'Logs');

// Now checking if Logs directory exists or not, in case of no, create one
if (!fs.existsSync(logsDir)) {
  fs.mkdirSync(logsDir);
}

// Changing the current working directory to Logs
process.chdir(logsDir);

// Creating 10 log files now
for (let i = 0; i < 10; i++) {
  const filename = `log${i}.txt`;
  fs.writeFileSync(filename, `This is log file ${i}`);
  console.log(filename);
}
