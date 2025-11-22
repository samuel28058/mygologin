// Profile model schema
// Currently using JSON storage, but ready for MongoDB migration

class Profile {
  constructor({ id, userId, name, browser, cookies, settings, createdAt, updatedAt }) {
    this.id = id;
    this.userId = userId;
    this.name = name;
    this.browser = browser || 'chrome';
    this.cookies = cookies || [];
    this.settings = settings || {};
    this.createdAt = createdAt || new Date().toISOString();
    this.updatedAt = updatedAt || new Date().toISOString();
  }
  
  toJSON() {
    return {
      id: this.id,
      userId: this.userId,
      name: this.name,
      browser: this.browser,
      cookies: this.cookies,
      settings: this.settings,
      createdAt: this.createdAt,
      updatedAt: this.updatedAt
    };
  }
}

module.exports = Profile;

