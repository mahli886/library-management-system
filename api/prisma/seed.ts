import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  // Create genres
  const genres = [
    { name: 'Fiction', description: 'Fictional stories and novels' },
    { name: 'Science', description: 'Science and scientific knowledge' },
    { name: 'History', description: 'Historical events and biographies' },
    { name: 'Technology', description: 'Computers and modern technology' },
  ];

  const createdGenres: Record<string, number> = {};

  for (const genre of genres) {
    const result = await prisma.genre.upsert({
      where: { name: genre.name },
      update: { description: genre.description },
      create: genre,
    });

    createdGenres[genre.name] = result.id;
  }

  // Create books
  const books = [
    { title: 'Things Fall Apart', author: 'Chinua Achebe', isbn: '9780001', genre: 'Fiction' },
    { title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', isbn: '9780002', genre: 'Fiction' },
    { title: 'Animal Farm', author: 'George Orwell', isbn: '9780003', genre: 'Fiction' },
    { title: 'The Alchemist', author: 'Paulo Coelho', isbn: '9780004', genre: 'Fiction' },

    { title: 'A Brief History of Time', author: 'Stephen Hawking', isbn: '9780005', genre: 'Science' },
    { title: 'The Selfish Gene', author: 'Richard Dawkins', isbn: '9780006', genre: 'Science' },
    { title: 'Cosmos', author: 'Carl Sagan', isbn: '9780007', genre: 'Science' },
    { title: 'The Origin of Species', author: 'Charles Darwin', isbn: '9780008', genre: 'Science' },

    { title: 'The Diary of a Young Girl', author: 'Anne Frank', isbn: '9780009', genre: 'History' },
    { title: 'Guns, Germs, and Steel', author: 'Jared Diamond', isbn: '9780010', genre: 'History' },
    { title: 'The Art of War', author: 'Sun Tzu', isbn: '9780011', genre: 'History' },
    { title: 'Long Walk to Freedom', author: 'Nelson Mandela', isbn: '9780012', genre: 'History' },

    { title: 'Clean Code', author: 'Robert C. Martin', isbn: '9780013', genre: 'Technology' },
    { title: 'The Pragmatic Programmer', author: 'Andrew Hunt', isbn: '9780014', genre: 'Technology' },
    { title: 'Code Complete', author: 'Steve McConnell', isbn: '9780015', genre: 'Technology' },
    { title: 'Introduction to Algorithms', author: 'Thomas H. Cormen', isbn: '9780016', genre: 'Technology' },
  ];

  for (const book of books) {
    const { genre, ...bookData } = book;

    await prisma.book.upsert({
      where: { isbn: book.isbn },
      update: {
        ...bookData,
        genreId: createdGenres[genre],
      },
      create: {
        ...bookData,
        genreId: createdGenres[genre],
      },
    });
  }

  // Create library spaces
  const spaces = [
    {
      name: 'Study Room',
      description: 'A quiet room for individual studying.',
    },
    {
      name: 'Meeting Room',
      description: 'A space for group discussions and meetings.',
    },
    {
      name: 'Reading Area',
      description: 'A comfortable area for reading.',
    },
    {
      name: 'Computer Lab',
      description: 'A room equipped with computers for learning.',
    },
  ];

  for (const space of spaces) {
    await prisma.space.upsert({
      where: { name: space.name },
      update: { description: space.description },
      create: space,
    });
  }

  console.log('Database seeded successfully!');
  console.log(`Genres: ${genres.length}`);
  console.log(`Books: ${books.length}`);
  console.log(`Library spaces: ${spaces.length}`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });