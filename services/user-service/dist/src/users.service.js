"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UsersService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("./prisma/prisma.service");
const microservices_1 = require("@nestjs/microservices");
const bcrypt = __importStar(require("bcrypt"));
let UsersService = class UsersService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async register(data) {
        const existingEmail = await this.prisma.user.findFirst({
            where: {
                email: data.email,
            }
        });
        if (existingEmail) {
            throw new microservices_1.RpcException({
                statusCode: 409,
                message: 'Email already exists'
            });
        }
        const existingUsername = await this.prisma.user.findFirst({
            where: {
                username: data.username.toLowerCase()
            }
        });
        if (existingUsername) {
            throw new microservices_1.RpcException({
                statusCode: 409,
                message: 'Username already exists'
            });
        }
        return await this.prisma.user.create({
            data: {
                email: data.email,
                username: data.username,
                password: data.password,
                name: data.name,
                role: "user"
            },
            select: {
                id: true,
                email: true,
                username: true,
                name: true,
                role: true,
                createdAt: true,
            }
        });
    }
    async findByUsername(username) {
        return await this.prisma.user.findUnique({
            where: { username }
        });
    }
    async findByEmail(email) {
        return await this.prisma.user.findUnique({
            where: { email }
        });
    }
    async getUser(userId) {
        return await this.prisma.user.findUnique({
            where: { id: userId }
        });
    }
    async getUserById(userId) {
        return await this.prisma.user.findUnique({
            where: { id: userId }
        });
    }
    async getUserUsername(userId) {
        return await this.prisma.user.findUnique({
            where: { id: userId },
            select: {
                username: true
            }
        });
    }
    async getTotalUser() {
        try {
            return await this.prisma.user.count({
                where: { role: 'user' }
            });
        }
        catch (e) {
            console.error(e);
            throw e;
        }
    }
    async updateUser(data) {
        try {
            const { userId, name, username, email, password } = data;
            const existingUser = await this.prisma.user.findUnique({
                where: { id: userId }
            });
            if (!existingUser) {
                throw new microservices_1.RpcException({
                    statusCode: 404,
                    message: 'User not found'
                });
            }
            if (username && username !== existingUser.username) {
                const usernameExists = await this.prisma.user.findFirst({
                    where: {
                        username: username.toLowerCase(),
                        NOT: { id: userId }
                    }
                });
                if (usernameExists) {
                    throw new microservices_1.RpcException({
                        statusCode: 409,
                        message: 'Username already exists'
                    });
                }
            }
            if (email && email !== existingUser.email) {
                const emailExists = await this.prisma.user.findFirst({
                    where: {
                        email: email,
                        NOT: { id: userId }
                    }
                });
                if (emailExists) {
                    throw new microservices_1.RpcException({
                        statusCode: 409,
                        message: 'Email already exists'
                    });
                }
            }
            const updateData = {};
            if (name !== undefined)
                updateData.name = name;
            if (username !== undefined)
                updateData.username = username;
            if (email !== undefined)
                updateData.email = email;
            if (password !== undefined && password !== '') {
                const hashedPassword = await bcrypt.hash(password, 10);
                updateData.password = hashedPassword;
            }
            const updatedUser = await this.prisma.user.update({
                where: { id: userId },
                data: updateData,
                select: {
                    id: true,
                    email: true,
                    username: true,
                    name: true,
                    role: true,
                    createdAt: true,
                }
            });
            return updatedUser;
        }
        catch (e) {
            if (e instanceof microservices_1.RpcException) {
                throw e;
            }
            throw new microservices_1.RpcException({
                statusCode: 500,
                message: e.message || 'Failed to update user'
            });
        }
    }
    getHello(body) {
        return `${body.message}, Hello from Users Service`;
    }
};
exports.UsersService = UsersService;
exports.UsersService = UsersService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], UsersService);
//# sourceMappingURL=users.service.js.map