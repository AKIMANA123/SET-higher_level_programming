#!/usr/bin/node

const fs = require('fs');
const request = require('request');

request.get(process.argv[2], (err, response, body) => {
  if (err) {
    console.log(err);
  } else {
    fs.writeFile(process.argv[3], body, 'utf-8', (writeErr) => {
      if (writeErr) {
        console.log(writeErr);
      }
    });
  }
});
