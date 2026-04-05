// Entry point: start the server and handle graceful shutdown.

import app from './app';
import { env } from './config/env';
import { prisma } from './config/prisma';

const server = app.listen(env.PORT, () => {
  console.log(`✅  Server running in ${env.NODE_ENV} mode`);
  console.log(`📡  API → http://localhost:${env.PORT}/api/v1`);
  console.log(`🏥  Health → http://localhost:${env.PORT}/api/v1/health`);
});

// ── Graceful shutdown ────────────────────────────────────────────────────────
const shutdown = async (signal: string): Promise<void> => {
  console.log(`\n${signal} received — shutting down gracefully...`);

  server.close(async () => {
    console.log('HTTP server closed');
    await prisma.$disconnect();
    console.log('Database disconnected');
    process.exit(0);
  });

  // Force-kill if graceful shutdown hangs beyond 10s
  setTimeout(() => {
    console.error('Graceful shutdown timed out — forcing exit');
    process.exit(1);
  }, 10_000);
};

process.on('SIGTERM', () => { void shutdown('SIGTERM'); });
process.on('SIGINT',  () => { void shutdown('SIGINT'); });

process.on('unhandledRejection', (reason: unknown) => {
  console.error('Unhandled Rejection:', reason);
  server.close(() => process.exit(1));
});