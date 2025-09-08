import { UserRepository } from "../repositories/UserRepository.js";
export class UserService {
    repo;
    constructor() {
        this.repo = new UserRepository();
    }
    getAllUsers() {
        return this.repo.findAll();
    }
    findUserById(id) {
        return this.repo.findById(id);
    }
    createUser(data) {
        return this.repo.create(data);
    }
    updateUser(id, data) {
        return this.repo.update(id, data);
    }
    async deleteUser(id) {
        await this.repo.delete(id);
    }
}
//# sourceMappingURL=UserService.js.map