import { CreateUserDTO, UpdateUserDTO } from "../dtos/user.dto";
import { User } from "../types/user.type";
import { IUserRepository, UserRepository } from "../repositories/user.repository";

let userRepository: IUserRepository = new UserRepository();

export class UserService {
    createUser(data: CreateUserDTO): User {
        const exists = userRepository.getAllUsers().find(
            u => u.id === data.id || u.email === data.email || u.username === data.username
        );
        if (exists) throw new Error("User with same ID, email or username already exists");

        const newUser: User = { ...data };
        return userRepository.createUser(newUser);
    }

    getAllUsers(): User[] {
        return userRepository.getAllUsers();
    }

    getUserById(id: string): User | undefined {
        return userRepository.getUserById(id);
    }

    updateUser(id: string, data: UpdateUserDTO): User {
        return userRepository.updateUser(id, data);
    }

    deleteUser(id: string): void {
        userRepository.deleteUser(id);
    }
}
