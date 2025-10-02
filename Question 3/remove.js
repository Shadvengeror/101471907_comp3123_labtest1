// Kathan Yatin Parikh: 101471907

// Question 3 - Part 2: remove.js

const fs = require('fs');
const path = require('path');

// // The path of the directory will be: ./Logs (relative to current file)
const logsDir = path.join(__dirname, 'Logs');

// Now checking if Logs directory exists or not
if (fs.existsSync(logsDir)) {
  // Reading all files in Logs directory
  const files = fs.readdirSync(logsDir);

  // Deleting each and every file and printing the filename
  files.forEach(file => {
    const filePath = path.join(logsDir, file);
    fs.unlinkSync(filePath);
    console.log(`deleting files...${file}`);
  });

  // Removing the Logs directory
  fs.rmdirSync(logsDir);
} else {
  console.log('Logs directory does not exist.');
}
