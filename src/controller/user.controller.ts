import { Request, Response } from "express";
import { UserService } from "../services/user.service";
import { CreateUserDTO, UpdateUserDTO } from  "../dtos/user.dto"
import { User } from "../types/user.type";
import { z } from "zod";

let userService = new UserService();

export class UserController {
    createUser(req: Request, res: Response) {
        try {
            const parsed = CreateUserDTO.safeParse(req.body);
            if (!parsed.success) return res.status(400).json({ errors: parsed.error });

            const newUser: User = userService.createUser(parsed.data);
            return res.status(201).json(newUser);
        } catch (error: any) {
            return res.status(500).send(error.message || "Internal Server Error");
        }
    }

    getUsers(req: Request, res: Response) {
        const allUsers: User[] = userService.getAllUsers();
        return res.status(200).json(allUsers);
    }

    getUser(req: Request, res: Response) {
        const id = req.params.id;
        const user = userService.getUserById(id);
        if (!user) return res.status(404).json({ error: "User not found" });
        return res.status(200).json(user);
    }

    updateUser(req: Request, res: Response) {
        const parsed = UpdateUserDTO.safeParse(req.body);
        if (!parsed.success) return res.status(400).json({ errors: parsed.error });

        try {
            const updatedUser = userService.updateUser(req.params.id, parsed.data);
            return res.status(200).json(updatedUser);
        } catch (error: any) {
            return res.status(400).json({ error: error.message });
        }
    }

    deleteUser(req: Request, res: Response) {
        try {
            userService.deleteUser(req.params.id);
            return res.status(204).send();
        } catch (error: any) {
            return res.status(404).json({ error: error.message });
        }
    }
}
