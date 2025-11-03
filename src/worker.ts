import { Worker } from "bullmq";
import { RedisOptions } from "ioredis";

const connection: RedisOptions = { host: "127.0.0.1", port: 6379 };

// Worker to process jobs
const worker = new Worker(
  "emailQueue",
  async (job) => {
    const { email, subject, body } = job.data;
    console.log(`Sending email to ${email}...`);
    await new Promise((r) => setTimeout(r, 3000)); // simulating delay
    console.log(`Email sent ${job.id}: (${subject}) ${body}`);
    
    console.log(`Queue ${job.queueName}, Job ${job.name}`);
  },
  { connection }
);

worker.on("completed", (job) => {
  console.log(`Job ${job.id} completed`);
});

worker.on("failed", (job, err) => {
  console.error(`Job ${job?.id} failed:`, err);
});
