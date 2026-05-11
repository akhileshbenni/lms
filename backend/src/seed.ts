import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');
  
  const passwordHash = await bcrypt.hash('password123', 10);
  
  // Create an Admin/Trainer
  const trainer = await prisma.user.upsert({
    where: { email: 'trainer@example.com' },
    update: {},
    create: {
      email: 'trainer@example.com',
      name: 'Expert Trainer',
      passwordHash,
      role: 'TRAINER',
    },
  });

  // Create a Student
  const student = await prisma.user.upsert({
    where: { email: 'student@example.com' },
    update: {},
    create: {
      email: 'student@example.com',
      name: 'Eager Student',
      passwordHash,
      role: 'STUDENT',
    },
  });

  // Create a Subject
  const subject = await prisma.subject.upsert({
    where: { slug: 'intro-to-web-dev' },
    update: {},
    create: {
      title: 'Introduction to Web Development',
      slug: 'intro-to-web-dev',
      description: 'Learn the basics of HTML, CSS, and JavaScript in this comprehensive crash course.',
      isPublished: true,
      sections: {
        create: [
          {
            title: 'Getting Started',
            orderIndex: 1,
            videos: {
              create: [
                {
                  title: 'What is Web Development?',
                  description: 'A high-level overview of how the web works.',
                  youtubeUrl: 'https://www.youtube.com/watch?v=ysEN5RaKOlA',
                  orderIndex: 1,
                  durationSeconds: 120,
                },
                {
                  title: 'HTML Crash Course',
                  description: 'Learn HTML in 15 minutes.',
                  youtubeUrl: 'https://www.youtube.com/watch?v=qz0aGYrrlhU',
                  orderIndex: 2,
                  durationSeconds: 900,
                }
              ]
            }
          }
        ]
      }
    }
  });

  // Assign the course to the student
  await prisma.enrollment.upsert({
    where: { studentId_subjectId: { studentId: student.id, subjectId: subject.id } },
    update: {},
    create: {
      studentId: student.id,
      subjectId: subject.id,
      assignedById: trainer.id,
    }
  });

  console.log('Database seeded successfully!');
  console.log('Trainer: trainer@example.com / password123');
  console.log('Student: student@example.com / password123');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
