import { env } from './config/env';
import { connectDB } from './config/db';
import createApp from './app';

const start = async () => {
  await connectDB();
  const app = createApp();
  const server = app.listen(env.port, () => {
    console.log(`🚀 API: http://localhost:${env.port}`);
    console.log(`   Env: ${env.nodeEnv}`);
  });
  process.on('SIGTERM', () => server.close(() => process.exit(0)));
  process.on('SIGINT', () => server.close(() => process.exit(0)));
};

start().catch(err => { console.error('💥 Startup error:', err); process.exit(1); });
