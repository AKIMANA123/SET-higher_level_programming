#!/usr/bin/node

const request = require('request');

request.get(process.argv[2], (err, response, body) => {
  if (err) {
    console.log(err);
  } else {
    const data = JSON.parse(body);
    const films = data.results || data;
    let count = 0;

    for (const film of films) {
      if (film.characters && film.characters.some((charUrl) => charUrl.includes('/18/'))) {
        count++;
      }
    }
    console.log(count);
  }
});
