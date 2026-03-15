import { PrismaClient } from '@prisma/client'
import { hash } from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('Seeding database...')

  // Create test users
  const testUsers = [
    {
      email: 'student@example.com',
      name: 'Test Student',
      password: 'password123',
      role: 'STUDENT'
    },
    {
      email: 'instructor@example.com',
      name: 'Test Instructor',
      password: 'password123',
      role: 'INSTRUCTOR'
    },
    {
      email: 'admin@example.com',
      name: 'Admin User',
      password: 'admin123',
      role: 'ADMIN'
    }
  ]

  for (const userData of testUsers) {
    const hashedPassword = await hash(userData.password, 10)
    
    const user = await prisma.user.upsert({
      where: { email: userData.email },
      update: {},
      create: {
        email: userData.email,
        name: userData.name,
        password: hashedPassword,
        role: userData.role as any
      }
    })
    
    console.log(`Created user: ${user.email} (${user.role})`)
  }

  console.log('Seeding completed!')
}

main()
  .catch((e) => {
    console.error('Error seeding database:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
