# BullMQ in Express

This project shows how to use BullMQ with Node.js and Redis.

It has two parts:
1. An Express server. It adds email jobs to a queue.
2. A worker. It takes jobs from the queue and “sends” the email (fake send with a delay).


## How it works

When you make a POST request to /send-email, the server puts a job inside the emailQueue.

The worker reads that job, waits 3 seconds, and prints a message in the terminal.

## Starting the server and worker

Clone and repo and install the dependencies using
```
npm install
```

Then start redis as it should be running in order to use BullMQ.

In one terminal execute
```
npm run dev:server
```

In another terminal execute
```
npm run dev:worker
```

You can find both commands in package.json

## Testing

Make any post request with email, subject and body fields using Postman, curl etc.

You will see logs in the worker terminal.
