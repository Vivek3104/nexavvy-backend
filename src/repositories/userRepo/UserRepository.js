import User from '../../models/UserModel/User.js';

class UserRepository {
  async createLead(data) {
    try {
      return await User.findOneAndUpdate(
        { email: data.email },
        { $setOnInsert: data },
        { new: true, upsert: true }
      );
    } catch (err) {
      if (err.code === 11000) {
        return await User.findOne({ email: data.email });
      }
      throw err;
    }
  }

  async list() {
    return await User.find().sort({ createdAt: -1 });
  }
}

export default new UserRepository();