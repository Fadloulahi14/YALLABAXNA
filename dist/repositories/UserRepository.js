import { PrismaClient } from "@prisma/client";
export class UserRepository {
    prisma = new PrismaClient;
    async findAll() {
        return this.prisma.user.findMany();
    }
    async findById(id) {
        return this.prisma.user.findUnique({
            where: { id }
        });
    }
    async create(data) {
        return this.prisma.user.create({ data });
    }
    async update(id, data) {
        return this.prisma.user.update({ where: { id }, data });
    }
    async delete(id) {
        this.prisma.user.delete({ where: { id } });
    }
}
//# sourceMappingURL=UserRepository.js.map