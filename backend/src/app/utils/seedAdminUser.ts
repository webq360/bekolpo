import { UserModel } from '../modules/user/user.model';

export const seedAdminUser = async () => {
  const existingAdmin = await UserModel.findOne({ email: 'admin@gmail.com' });

  if (!existingAdmin) {
    await UserModel.create({
      name: 'Admin User',
      email: 'admin@gmail.com',
      password: 'adminadmin',
      role: 'admin',
      status: 'active',
      gender: 'male',
      contactNo: '+8801700000000',
      walletPoint: 1000,
    });

    console.log('✅ Admin user seeded successfully! (admin@gmail.com / adminadmin)');
  } else {
    console.log('⚠️ Admin user already exists, skipping seed.');
  }
};
