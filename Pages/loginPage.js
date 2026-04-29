class LoginPage {
  constructor(page) {
    this.page = page;

    this.usernameInput = '#userName';
    this.passwordInput = '#password';
    this.loginBtn = '#login';
  }

  async navigate() {
    await this.page.goto('https://demoqa.com/login');
  }

  async login(username, password) {
    await this.page.fill(this.usernameInput, username);
    await this.page.fill(this.passwordInput, password);
    await this.page.click(this.loginBtn);
  }
}

module.exports = { LoginPage };