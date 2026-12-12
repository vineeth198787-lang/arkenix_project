module.exports = {
  apps: [
    {
      name: "arkenix",
      script: "server/index.js",
      instances: 1,
      exec_mode: "fork",
      env_production: {
        NODE_ENV: "production",
        PORT: 3000,
      },
    },
  ],
};
