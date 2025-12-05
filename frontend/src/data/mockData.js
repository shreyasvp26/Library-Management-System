export const initialBooks = [
    {
        id: 1,
        title: "The Great Gatsby",
        author: "F. Scott Fitzgerald",
        image: "https://images-na.ssl-images-amazon.com/images/I/81af+MCATTL.jpg",
        available: true,
        copies: 5,
        availableCopies: 5,
        category: "Classic",
        isbn: "978-3-16-148410-0",
        description: "A classic novel exploring themes of wealth, society, and the American dream.",
        rating: 4.8
    },
    {
        id: 2,
        title: "To Kill a Mockingbird",
        author: "Harper Lee",
        image: "https://images-na.ssl-images-amazon.com/images/I/81OtwFxo3eL.jpg",
        available: false,
        copies: 3,
        availableCopies: 0,
        category: "Fiction",
        isbn: "978-0-06-112008-4",
        description: "A profound story of justice and racial inequality in the American South.",
        rating: 4.9
    },
    {
        id: 3,
        title: "1984",
        author: "George Orwell",
        image: "https://images-na.ssl-images-amazon.com/images/I/71kxa1-0mfL.jpg",
        available: true,
        copies: 4,
        availableCopies: 4,
        category: "Dystopian",
        isbn: "978-0-452-28423-4",
        description: "A dystopian novel depicting a totalitarian society under constant surveillance.",
        rating: 4.7
    },
    {
        id: 4,
        title: "Pride and Prejudice",
        author: "Jane Austen",
        image: "https://images-na.ssl-images-amazon.com/images/I/91HqOSt6iLL.jpg",
        available: true,
        copies: 6,
        availableCopies: 6,
        category: "Romance",
        isbn: "978-0-14-143951-8",
        description: "A romantic novel of manners written by Jane Austen in 1813.",
        rating: 4.6
    },
    {
        id: 5,
        title: "The Catcher in the Rye",
        author: "J.D. Salinger",
        image: "https://images-na.ssl-images-amazon.com/images/I/81OthjkJBuL.jpg",
        available: true,
        copies: 4,
        availableCopies: 3,
        category: "Fiction",
        isbn: "978-0-316-76948-0",
        description: "A story about teenage angst and alienation.",
        rating: 4.5
    }
];

export const initialMembers = [
    {
        id: 1,
        name: "John Doe",
        email: "john.doe@example.com",
        role: "Student",
        joinDate: "2023-01-15",
        avatar: "https://ui-avatars.com/api/?name=John+Doe&background=0ea5e9&color=fff",
        history: []
    },
    {
        id: 2,
        name: "Jane Smith",
        email: "jane.smith@example.com",
        role: "Faculty",
        joinDate: "2023-02-20",
        avatar: "https://ui-avatars.com/api/?name=Jane+Smith&background=8b5cf6&color=fff",
        history: []
    },
    {
        id: 3,
        name: "Alice Johnson",
        email: "alice.j@example.com",
        role: "Student",
        joinDate: "2023-03-10",
        avatar: "https://ui-avatars.com/api/?name=Alice+Johnson&background=f43f5e&color=fff",
        history: []
    }
];
