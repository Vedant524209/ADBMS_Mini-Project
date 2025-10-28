const fs = require('fs');
const path = require('path');

console.log('🚀 Setting up TypeMaster...\n');

// Create .env file from example
const envExamplePath = path.join(__dirname, 'server', 'env.example');
const envPath = path.join(__dirname, 'server', '.env');

if (!fs.existsSync(envPath)) {
  if (fs.existsSync(envExamplePath)) {
    fs.copyFileSync(envExamplePath, envPath);
    console.log('✅ Created .env file from example');
  } else {
    // Create basic .env file
    const envContent = `MONGODB_URI=mongodb://localhost:27017/typemaster
JWT_SECRET=your_jwt_secret_here_${Math.random().toString(36).substring(2, 15)}
PORT=5000`;
    fs.writeFileSync(envPath, envContent);
    console.log('✅ Created .env file with default values');
  }
} else {
  console.log('✅ .env file already exists');
}

console.log('\n📋 Next steps:');
console.log('1. Make sure MongoDB is running on your system');
console.log('2. Run: npm run install-all');
console.log('3. Run: npm run dev');
console.log('\n🎉 Setup complete!');
