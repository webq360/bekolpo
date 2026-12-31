/**
 * Fix sub-category flags in database
 * Run this once after updating the code:
 * node fix-subcategories.js
 */

const mongoose = require('mongoose');

// Database connection
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/bekolpo';

async function fixSubCategories() {
  try {
    // Connect to MongoDB
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB');

    // Get the category collection
    const db = mongoose.connection.db;
    const collection = db.collection('categories');

    // Fix all categories with parentCategory to have isSubCategory = true
    const result = await collection.updateMany(
      {
        parentCategory: { $ne: null },
        isSubCategory: { $ne: true }
      },
      {
        $set: { isSubCategory: true }
      }
    );

    console.log('✅ Fix completed:');
    console.log(`   - Modified: ${result.modifiedCount} records`);
    console.log(`   - Matched: ${result.matchedCount} records`);

    // Show statistics
    const stats = await collection.aggregate([
      {
        $group: {
          _id: null,
          totalCategories: { $sum: 1 },
          subCategories: {
            $sum: {
              $cond: [{ $eq: ['$isSubCategory', true] }, 1, 0]
            }
          },
          parentCategories: {
            $sum: {
              $cond: [{ $eq: ['$isSubCategory', false] }, 1, 0]
            }
          }
        }
      }
    ]).toArray();

    if (stats.length > 0) {
      console.log('\n📊 Category Statistics:');
      console.log(`   - Total Categories: ${stats[0].totalCategories}`);
      console.log(`   - Sub-Categories: ${stats[0].subCategories}`);
      console.log(`   - Parent Categories: ${stats[0].parentCategories}`);
    }

    process.exit(0);
  } catch (error) {
    console.error('❌ Error fixing sub-categories:', error);
    process.exit(1);
  }
}

fixSubCategories();
