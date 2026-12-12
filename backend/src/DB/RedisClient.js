const redis = require("redis");

const redis_connect_url = process.env.REDIS_URL;

const client = redis.createClient({url:redis_connect_url});

client.on("error", err => console.log("Redis Client Error", err));

module.exports = client;
