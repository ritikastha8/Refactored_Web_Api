import { User } from "../types/user.type";

let users: User[] = [
    { id: "user1", username: 'john_doe', email: 'john@example.com', name: 'John Doe', age: 30 },
    { id: "user2", username: 'jane_smith', email: 'jane@example.com', name: 'Jane Smith', age: 25 },
];

export interface IUserRepository {
    createUser(user: User): User;
    getAllUsers(): User[];
    getUserById(id: string): User | undefined;
    updateUser(id: string, user: Partial<User>): User;
    deleteUser(id: string): void;
}

export class UserRepository implements IUserRepository {
    createUser(user: User): User {
        users.push(user);
        return user;
    }

    getAllUsers(): User[] {
        return users;
    }

    getUserById(id: string): User | undefined {
        return users.find(u => u.id === id);
    }

    updateUser(id: string, data: Partial<User>): User {
        const index = users.findIndex(u => u.id === id);
        if (index === -1) throw new Error("User not found");

        users[index] = { ...users[index], ...data };
        return users[index];
    }

    deleteUser(id: string): void {
        const index = users.findIndex(u => u.id === id);
        if (index === -1) throw new Error("User not found");

        users.splice(index, 1);
    }
}
