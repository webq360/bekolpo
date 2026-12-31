import { SiteSettingsModel } from '../modules/settings/settings.model';

export const seedSiteSettings = async () => {
  const siteSettingsData = {
    siteName: 'Bekolpo',
    siteLogo: '/logo.png',
    contactEmail: 'support@bekolpo.com',
    contactPhone: '+8801712345678',
    contactAddress: 'House #45, Road #12, Dhanmondi, Dhaka-1209, Bangladesh',
    about:
      'Bekolpo is your one-stop online shopping destination for electronics, fashion, groceries, and more. We aim to provide high-quality products at unbeatable prices with fast delivery and trusted service.',
    socialLinks: {
      facebook: 'https://facebook.com/bekolpobd',
      instagram: 'https://instagram.com/bekolpo.bd',
      twitter: 'https://twitter.com/bekolpobd',
      linkedin: 'https://linkedin.com/company/bekolpobd',
      youtube: 'https://youtube.com/@bekolpobd',
      tiktok: 'https://tiktok.com/@bekolpobd',
    },
    discountBanner: 'https://i.ibb.co/mb3jXpq/bekolpo-discount-banner.jpg',
    appInfoBanner: 'https://i.ibb.co/f8Mmf1N/bekolpo-appinfo-banner.jpg',
  };

  const existing = await SiteSettingsModel.findOne();

  if (!existing) {
    await SiteSettingsModel.create(siteSettingsData);
    console.log('✅ Bekolpo site settings seeded successfully!');
  } else {
    await SiteSettingsModel.updateOne({}, siteSettingsData);
    console.log('✅ Bekolpo site settings updated successfully!');
  }
};
