import { env } from "./config/env";
import { prisma } from "./config/prisma";

import { app } from "./app";

app.listen(env.port, () => {
  // eslint-disable-next-line no-console
  console.log(`Сервер запущен на порту ${env.port}`);
});

const gracefulShutdown = async () => {
  await prisma.$disconnect();
  process.exit(0);
};

process.on("SIGINT", gracefulShutdown);
process.on("SIGTERM", gracefulShutdown);
