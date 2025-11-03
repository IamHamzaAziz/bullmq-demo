import { Queue } from "bullmq";
import { RedisOptions } from "ioredis";

// Redis connection
const connection: RedisOptions = { host: "127.0.0.1", port: 6379 };

// Creating the queue which will be used
export const emailQueue = new Queue("emailQueue", { connection });
