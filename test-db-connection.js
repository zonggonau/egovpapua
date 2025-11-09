const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient({
  log: ['query', 'info', 'warn', 'error'],
});

async function testConnection() {
  console.log('Testing database connection...');
  
  try {
    // Test connection
    await prisma.$connect();
    console.log('✓ Database connected successfully');
    
    // Test Blog table exists
    const blogCount = await prisma.blog.count();
    console.log(`✓ Blog table accessible, found ${blogCount} blogs`);
    
    // Test query with published filter
    const publishedBlogs = await prisma.blog.count({
      where: { published: true }
    });
    console.log(`✓ Found ${publishedBlogs} published blogs`);
    
    // Fetch actual blogs
    const blogs = await prisma.blog.findMany({
      where: { published: true },
      take: 5
    });
    console.log(`✓ Successfully fetched ${blogs.length} blog records`);
    console.log('\nSample blog:', blogs[0]);
    
  } catch (error) {
    console.error('✗ Error:', error.message);
    console.error('\nFull error:', error);
    
    if (error.message.includes('P1001')) {
      console.error('\n❌ Cannot reach database server');
      console.error('Please check:');
      console.error('1. Database server is running');
      console.error('2. DATABASE_URL in .env is correct');
      console.error('3. Network connectivity');
    } else if (error.message.includes('P1003')) {
      console.error('\n❌ Database does not exist');
      console.error('Run: npx prisma migrate dev');
    } else if (error.message.includes('P2021')) {
      console.error('\n❌ Table does not exist');
      console.error('Run: npx prisma migrate dev');
    }
  } finally {
    await prisma.$disconnect();
  }
}

testConnection();
