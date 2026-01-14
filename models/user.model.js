import bcrypt from "bcryptjs";
import config from "../config/config.js";

const users = [];

class User {
  static findByUsername(username) {
    return users.find((u) => u.username === username);
  }

  static findById(id) {
    return users.find((u) => u.id === id);
  }

  static getAllUsers() {
    return users.map(
      ({ password, ...userWithoutPassword }) => userWithoutPassword
    );
  }

  static async create(userData) {
    const { username, password, email, role } = userData;

    if (this.findByUsername(username)) {
      throw new Error("Username already exists");
    }

    const hashedPassword = await bcrypt.hash(password, config.bcryptSaltRounds);

    const user = {
      id: users.length + 1,
      username,
      password: hashedPassword,
      email,
      role: role ?? "user",
      createdAt: new Date(),
    };

    users.push(user);

    const { password: _, ...userWithoutPassword } = user;
    return userWithoutPassword;
  }

  static async validatePassword(username, password) {
    const user = this.findByUsername(username);
    if (!user) {
      return false;
    }
    return await bcrypt.compare(password, user.password);
  }

  static count() {
    return users.length;
  }
}

export default User;
