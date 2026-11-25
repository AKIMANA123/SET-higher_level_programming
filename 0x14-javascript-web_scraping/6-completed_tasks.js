#!/usr/bin/node

const request = require('request');

request.get(process.argv[2], (err, response, body) => {
  if (err) {
    console.log(err);
  } else {
    const todos = JSON.parse(body);
    const completedByUser = {};

    for (const todo of todos) {
      if (todo.completed) {
        completedByUser[todo.userId] = (completedByUser[todo.userId] || 0) + 1;
      }
    }
    console.log(completedByUser);
  }
});
