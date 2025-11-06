// import pkg from "@upstash/ratelimit";
// import { Redis } from '@upstash/redis'; 
// import dotenv from 'dotenv';
// dotenv.config();

// const ratelimit = new RateLimit({ 
//     redis: Redis.fromEnv(),//to make connection with upstash and redis database
//     limiter: RateLimit.slidingWindow(5, '60 s'), 
// });

// export default ratelimit;
import pkg from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";
import dotenv from "dotenv";

dotenv.config();

// extract Ratelimit class and helper methods
const { Ratelimit } = pkg;

const ratelimit = new Ratelimit({
  redis: Redis.fromEnv(),           // connect to your Upstash Redis
  limiter: Ratelimit.slidingWindow(5, "60 s"),  // 5 requests every 60 seconds
});

export default ratelimit;
