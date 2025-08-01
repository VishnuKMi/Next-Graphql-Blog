import { faker } from '@faker-js/faker'
import { PrismaClient } from '@prisma/client'
import { hash } from 'argon2'

const prisma = new PrismaClient()

function generateSlug (title: string): string {
  return title
    .toLowerCase()
    .trim()
    .replace(/ /g, '-') // Replace spaces with hyphens
    .replace(/[^\w-]+/g, '') // Remove all non-word characters except hyphens
}

function getRandomThumbnail (): string {
  const seed = Math.floor(Math.random() * 10000)
  return `https://picsum.photos/seed/${seed}/800/600`
}

async function main () {
  const defaultPassword = await hash('123')
  const users = Array.from({ length: 10 }).map(() => ({
    name: faker.person.fullName(),
    email: faker.internet.email(),
    password: defaultPassword,
    bio: faker.lorem.sentence(),
    avatar: faker.image.avatar(),
  }))

  await prisma.user.createMany({
    data: users,
  })

  const posts = Array.from({ length: 400 }).map(() => ({
    title: faker.lorem.sentence(),
    slug: generateSlug(faker.lorem.sentence()),
    content: faker.lorem.paragraphs(3),
    thumbnail: getRandomThumbnail(),
    authorId: faker.number.int({ min: 1, max: 10 }),
    published: true,
  }))

  await Promise.all(
    posts.map(
      async post =>
        await prisma.post.create({
          data: {
            ...post,
            comments: {
              createMany: {
                data: Array.from({ length: 20 }).map(() => ({
                  content: faker.lorem.sentence(),
                  authorId: faker.number.int({ min: 1, max: 10 }),
                })),
              },
            },
          },
        }),
    ),
  )

  console.log('Seeding completed successfully!')
}

main()
  .then(() => {
    prisma.$disconnect()
    process.exit(0)
  })
  .catch(e => {
    prisma.$disconnect()
    console.error(e)
    process.exit(1)
  })
