import { UsersService } from './users.service';
import { RegisterDTO } from './dto/create-user-dto';
import { UpdateUserDTO } from './dto/update-user.dto';
export declare class UsersController {
    private readonly userService;
    constructor(userService: UsersService);
    getHello(body: {
        message: string;
    }): Promise<string>;
    createUser(data: RegisterDTO): Promise<{
        id: string;
        email: string;
        username: string;
        role: string;
        name: string | null;
        createdAt: Date;
    }>;
    findByUsername(username: string): Promise<{
        id: string;
        email: string;
        username: string;
        password: string;
        role: string;
        name: string | null;
        createdAt: Date;
        updatedAt: Date;
    } | null>;
    getUser(userId: string): Promise<{
        id: string;
        email: string;
        username: string;
        password: string;
        role: string;
        name: string | null;
        createdAt: Date;
        updatedAt: Date;
    } | null>;
    getUserById(userId: string): Promise<{
        id: string;
        email: string;
        username: string;
        password: string;
        role: string;
        name: string | null;
        createdAt: Date;
        updatedAt: Date;
    } | null>;
    getUserUsername(userId: string): Promise<{
        username: string;
    } | null>;
    getTotalUser(): Promise<number>;
    updateUser(data: {
        userId: string;
    } & UpdateUserDTO): Promise<{
        id: string;
        email: string;
        username: string;
        role: string;
        name: string | null;
        createdAt: Date;
    }>;
}
