import mongoose from 'mongoose';
import { connectDatabase, disconnectDatabase } from '../shared/config/db.js';
import { hashPassword } from '../modules/auth/auth.service.js';
import { UserModel } from '../modules/auth/auth.model.js';

const accounts = [
  {
    name: 'Admin',
    email: 'admin@gmail.com',
    password: 'Admin123',
    role: 'admin' as const,
  },
  {
    name: 'User',
    email: 'user@gmail.com',
    password: 'User123',
    role: 'user' as const,
  },
];

const run = async (): Promise<void> => {
  await connectDatabase();

  await Promise.all(
    accounts.map(async ({ password, ...account }) =>
      UserModel.updateOne(
        { email: account.email },
        { $set: { ...account, password: await hashPassword(password) } },
        { upsert: true },
      ),
    ),
  );

  console.info(
    'Account seed complete. Admin: admin@gmail.com / Admin123 · User: user@gmail.com / User123',
  );
};

void run()
  .catch((error: unknown) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    if (mongoose.connection.readyState) await disconnectDatabase();
  });
