import sequelize from './config/database.js';
import { Campaign, Video, News, Post, User, Follow } from './models/index.js';

async function seedDatabase() {
  try {
    await sequelize.authenticate();
    console.log('Database connected');

    // Get the main user
    const user = await User.findOne({ where: { email: 'nabinb073@gmail.com' } });
    if (!user) {
      console.error('User nabinb073@gmail.com not found');
      process.exit(1);
    }

    console.log(`\nSeeding database for user: ${user.name} (ID: ${user.id})\n`);

    // ===== CREATE CAMPAIGNS =====
    console.log('Creating campaigns...');
    const campaigns = await Promise.all([
      Campaign.create({
        userId: user.id,
        name: 'Climate Action Initiative',
        description: 'A campaign to raise awareness about climate change and promote sustainable practices in our community.',
        status: 'active',
        startDate: new Date('2026-01-15'),
        endDate: new Date('2026-06-15'),
        budget: 5000,
        isApproved: true
      }),
      Campaign.create({
        userId: user.id,
        name: 'Mental Health Awareness',
        description: 'Promoting mental health awareness and breaking the stigma around mental illness.',
        status: 'active',
        startDate: new Date('2026-01-20'),
        endDate: new Date('2026-04-20'),
        budget: 3000,
        isApproved: true
      }),
      Campaign.create({
        userId: user.id,
        name: 'Education for All',
        description: 'Supporting quality education initiatives and providing learning opportunities to underprivileged children.',
        status: 'active',
        startDate: new Date('2025-12-01'),
        endDate: new Date('2026-12-01'),
        budget: 10000,
        isApproved: true
      })
    ]);
    console.log(`✓ Created ${campaigns.length} campaigns`);

    // ===== CREATE NEWS ARTICLES =====
    console.log('\nCreating news articles...');
    const newsArticles = await Promise.all([
      News.create({
        userId: user.id,
        title: 'Global Climate Summit Announces New Emissions Targets',
        slug: 'global-climate-summit-emissions',
        excerpt: 'World leaders commit to reducing carbon emissions by 50% by 2030.',
        content: 'At the recent global climate summit, leaders from over 190 countries have announced ambitious new targets to combat climate change. The key focus areas include renewable energy adoption, reforestation initiatives, and sustainable transportation. Industry experts believe these targets are achievable with proper implementation and international cooperation.',
        category: 'update',
        imageUrl: 'https://images.unsplash.com/photo-1611273426858-450d8e3c9fce?w=800',
        views: 1250,
        status: 'published',
        published: true,
        publishedAt: new Date('2026-01-18')
      }),
      News.create({
        userId: user.id,
        title: 'Mental Health: Tips for Managing Stress in Daily Life',
        slug: 'mental-health-stress-management',
        excerpt: 'Simple and effective strategies to maintain mental well-being.',
        content: 'Mental health is just as important as physical health. In this article, we explore practical tips for managing stress: practice mindfulness meditation, maintain a regular sleep schedule, exercise regularly, maintain social connections, and seek professional help when needed. Remember, it\'s okay to ask for help.',
        category: 'tip',
        imageUrl: 'https://images.unsplash.com/photo-1576091160550-112173e7f7ed?w=800',
        views: 2100,
        status: 'published',
        published: true,
        publishedAt: new Date('2026-01-16')
      }),
      News.create({
        userId: user.id,
        title: 'Education Initiative Reaches 10,000 Students',
        slug: 'education-initiative-10k-students',
        excerpt: 'Major milestone achieved in our education outreach program.',
        content: 'Our education initiative has successfully reached and supported 10,000 students in rural areas. Through digital literacy programs, scholarship distributions, and community partnerships, we have made a significant impact. The program continues to expand to more regions, with plans to reach 25,000 students by the end of 2026.',
        category: 'announcement',
        imageUrl: 'https://images.unsplash.com/photo-1427504494786-7d7150bb33ea?w=800',
        views: 3400,
        status: 'published',
        published: true,
        publishedAt: new Date('2026-01-17')
      }),
      News.create({
        userId: user.id,
        title: 'Success Story: How Community Action Changed Lives',
        slug: 'success-story-community-action',
        excerpt: 'Real stories from people whose lives have been transformed by our campaigns.',
        content: 'Meet Maria, a single mother who participated in our vocational training program and now runs her own small business. Her story is one of hundreds of success stories from our community initiatives. Through education, mentorship, and support, we have helped over 500 individuals build better futures for themselves and their families.',
        category: 'story',
        imageUrl: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800',
        views: 1850,
        status: 'published',
        published: true,
        publishedAt: new Date('2026-01-19')
      })
    ]);
    console.log(`✓ Created ${newsArticles.length} news articles`);

    // ===== CREATE VIDEOS =====
    console.log('\nCreating videos...');
    const videos = await Promise.all([
      Video.create({
        userId: user.id,
        campaignId: campaigns[0].id,
        title: 'Why Climate Action Matters',
        slug: 'why-climate-action-matters',
        description: 'Learn about the importance of taking action against climate change and how individual actions can make a difference.',
        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
        thumbnail: 'https://images.unsplash.com/photo-1569163139394-de4798aa62b5?w=500',
        category: 'documentary',
        duration: 1230,
        views: 5200,
        status: 'published',
        published: true,
        featured: true,
        publishedAt: new Date('2026-01-15')
      }),
      Video.create({
        userId: user.id,
        campaignId: campaigns[1].id,
        title: 'Meditation for Mental Wellness',
        slug: 'meditation-mental-wellness',
        description: 'A beginner-friendly 10-minute meditation session to help reduce stress and anxiety.',
        videoUrl: 'https://www.youtube.com/embed/inpok4MKVLM',
        thumbnail: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=500',
        category: 'tutorial',
        duration: 600,
        views: 3100,
        status: 'published',
        published: true,
        featured: true,
        publishedAt: new Date('2026-01-17')
      }),
      Video.create({
        userId: user.id,
        campaignId: campaigns[2].id,
        title: 'Students Share Their Learning Journey',
        slug: 'students-learning-journey',
        description: 'Inspiring testimonials from students benefiting from our education initiative.',
        videoUrl: 'https://www.youtube.com/embed/jNQXAC9IVRw',
        thumbnail: 'https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=500',
        category: 'testimonial',
        duration: 420,
        views: 2800,
        status: 'published',
        published: true,
        featured: false,
        publishedAt: new Date('2026-01-18')
      }),
      Video.create({
        userId: user.id,
        title: 'Green Energy Solutions Explained',
        slug: 'green-energy-solutions',
        description: 'Understanding renewable energy sources and their impact on sustainability.',
        videoUrl: 'https://www.youtube.com/embed/kJQP7kiw9Fk',
        thumbnail: 'https://images.unsplash.com/photo-1509391366360-2e938aa1df42?w=500',
        category: 'documentary',
        duration: 1800,
        views: 4100,
        status: 'published',
        published: true,
        featured: false,
        publishedAt: new Date('2026-01-19')
      })
    ]);
    console.log(`✓ Created ${videos.length} videos`);

    // ===== CREATE SOCIAL FEED POSTS =====
    console.log('\nCreating feed posts...');
    const posts = await Promise.all([
      Post.create({
        userId: user.id,
        content: '🌍 Today marks the beginning of our Climate Action Initiative! We\'re excited to bring awareness about climate change and promote sustainable practices. Every small action counts! 💚 #ClimateAction #Sustainability',
        imageUrl: 'https://images.unsplash.com/photo-1611273426858-450d8e3c9fce?w=400',
        hashtags: JSON.stringify(['ClimateAction', 'Sustainability', 'Environment']),
        mentions: JSON.stringify([]),
        isAd: false
      }),
      Post.create({
        userId: user.id,
        content: '💭 Mental health is health! Remember, it\'s okay to not be okay, and it\'s okay to ask for help. If you\'re struggling, reach out to someone you trust. You\'re not alone. 💙 #MentalHealthMatters #EndTheStigma',
        imageUrl: 'https://images.unsplash.com/photo-1576091160550-112173e7f7ed?w=400',
        hashtags: JSON.stringify(['MentalHealth', 'MentalHealthMatters', 'Wellness']),
        mentions: JSON.stringify([]),
        isAd: false
      }),
      Post.create({
        userId: user.id,
        content: '📚 Huge milestone! Our education initiative has reached 10,000 students! 🎉 From rural villages to urban centers, we\'re breaking barriers to quality education. This is just the beginning of our mission to empower the next generation. 🌟',
        imageUrl: 'https://images.unsplash.com/photo-1427504494786-7d7150bb33ea?w=400',
        hashtags: JSON.stringify(['Education', 'StudentSuccess', 'MissionDriven']),
        mentions: JSON.stringify([]),
        isAd: false
      }),
      Post.create({
        userId: user.id,
        content: 'Join us for our next webinar on "Sustainable Living: Small Steps to Big Change" this Friday at 3 PM! Learn practical ways to reduce your carbon footprint and contribute to a healthier planet. Register link in bio! 🌱',
        imageUrl: null,
        hashtags: JSON.stringify(['Webinar', 'SustainableLiving', 'GreenTips']),
        mentions: JSON.stringify([]),
        isAd: false
      }),
      Post.create({
        userId: user.id,
        content: 'Success story alert! 🚀 Meet Ahmed, who completed our vocational training program and now runs his own tech consulting business. His dedication and hard work inspire us every day. If you have a story to share, reach out! #CommunityWins #Empowerment',
        imageUrl: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=400',
        hashtags: JSON.stringify(['SuccessStory', 'Empowerment', 'Community']),
        mentions: JSON.stringify([]),
        isAd: false
      })
    ]);
    console.log(`✓ Created ${posts.length} feed posts`);

    // ===== CREATE FOLLOW RELATIONSHIPS =====
    console.log('\nCreating follow relationships...');
    // User follows themselves so their posts appear in feed
    await Follow.findOrCreate({
      where: {
        followerId: user.id,
        followingId: user.id
      }
    });
    console.log(`✓ User following themselves to display feed posts`);

    // ===== SUMMARY =====
    console.log('\n' + '='.repeat(50));
    console.log('✅ DATABASE SEEDED SUCCESSFULLY');
    console.log('='.repeat(50));
    console.log(`
📊 Summary:
   • Campaigns: ${campaigns.length}
   • News Articles: ${newsArticles.length}
   • Videos: ${videos.length}
   • Feed Posts: ${posts.length}

🔗 Ready to explore:
   • Frontend: http://localhost:3001
   • Backend API: http://localhost:5000

👤 Login with:
   Email: nabinb073@gmail.com
   Password: 000000
    `);

    await sequelize.close();
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:');
    console.error(error);
    if (error.errors) {
      error.errors.forEach(e => console.error(`  - ${e.message}`));
    }
    process.exit(1);
  }
}

seedDatabase();
