import { ShopModel } from '../modules/shop/shop.model';
import { UserModel } from '../modules/user/user.model';

export const seedDefaultShop = async () => {
  try {
    // Check if default shop already exists
    const existingShop = await ShopModel.findOne({ 'basicInfo.name': 'Bekolpo Global' });

    if (!existingShop) {
      // Get admin user
      const adminUser = await UserModel.findOne({ email: 'admin@gmail.com' });

      if (adminUser) {
        // Create default shop with all required fields
        await ShopModel.create({
          vendorId: adminUser._id,
          logo: '/logo.png',
          basicInfo: {
            name: 'Bekolpo Global',
            slug: 'bekolpo-global',
            description: 'Official Bekolpo Global Store',
          },
          shopAddress: {
            country: 'Bangladesh',
            city: 'Dhaka',
            state: 'Dhaka',
            zip: '1200',
            streetAddress: 'Dhaka, Bangladesh',
          },
          notificationEmail: {
            notificationEmail: 'admin@bekolpo.com',
            isEnabled: true,
          },
          shopSetting: {
            contactNo: '+8801700000000',
            currency: 'BDT',
            timezone: 'Asia/Dhaka',
          },
          status: 'active',
          isApproved: true,
        });

        console.log('✅ Default shop "Bekolpo Global" seeded successfully!');
      }
    } else {
      console.log('⚠️ Default shop "Bekolpo Global" already exists, skipping seed.');
    }
  } catch (error) {
    console.error('❌ Error seeding default shop:', error);
  }
};

