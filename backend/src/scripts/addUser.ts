import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  const passwordHash = await bcrypt.hash('Akhil@9482', 10);
  
  const student = await prisma.user.upsert({
    where: { email: 'akhileshbenni@gmail.com' },
    update: {
      passwordHash
    },
    create: {
      email: 'akhileshbenni@gmail.com',
      name: 'Akhilesh Benni',
      passwordHash,
      role: 'STUDENT',
    },
  });

  console.log(`Added user: ${student.email}`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
