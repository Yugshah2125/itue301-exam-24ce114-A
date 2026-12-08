const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '.env') });

const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const connectDB = require('./config/db');
const Hub = require('./models/Hub');
const Customer = require('./models/Customer');

const seedHubs = [
  {
    name: 'Mumbai Central Hub',
    city: 'Mumbai',
    pincode: '400001',
    isOperational: true,
  },
  {
    name: 'Delhi North Hub',
    city: 'New Delhi',
    pincode: '110001',
    isOperational: true,
  },
  {
    name: 'Bengaluru South Hub',
    city: 'Bengaluru',
    pincode: '560001',
    isOperational: false,
  },
];

const seedDatabase = async () => {
  try {
    await connectDB();

    await Hub.deleteMany({});
    const createdHubs = await Hub.insertMany(seedHubs);
    console.log(`Seeded ${createdHubs.length} hubs.`);

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('password123', salt);

    const agent = await Customer.findOneAndUpdate(
      { email: 'agent@swiftparcel.com' },
      {
        name: 'Demo Agent',
        email: 'agent@swiftparcel.com',
        password: hashedPassword,
        phone: '9876543210',
        role: 'agent',
      },
      {
        upsert: true,
        returnDocument: 'after',
        runValidators: true,
        setDefaultsOnInsert: true,
      }
    );
    console.log(`Upserted demo agent: ${agent.email} (${agent.role})`);

    await mongoose.connection.close();
    console.log('Database seeding completed.');
    process.exit(0);
  } catch (error) {
    console.error(`Error seeding database: ${error.message}`);
    await mongoose.connection.close().catch(() => {});
    process.exit(1);
  }
};

seedDatabase();
