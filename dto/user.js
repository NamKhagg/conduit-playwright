export class UserRequestDTO {
  constructor({ username, email, password, token = null }) {
    this.username = username;
    this.email = email;
    this.password = password;
    this.token = token;
  }
}
