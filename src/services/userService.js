import UserRepo from '../../src/repositories/userRepo/UserRepository.js';

class UserService {
  async submitLead(data) {
    return await UserRepo.createLead(data);
  }

  async listLeads() {
    return await UserRepo.list();
  }
}

export default new UserService();
