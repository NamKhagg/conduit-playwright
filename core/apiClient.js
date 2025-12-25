export class ApiClient {
  constructor(request, token = null) {
    this.request = request;
    this.token = token;
  }

  setToken(token) {
    this.token = token;
  }

  getHeaders() {
    return {
      'Content-Type': 'application/json',
      ...(this.token && { Authorization: `Token ${this.token}` }),
    };
  }

  async get(url) {
    return await this.request.get(url, {
      headers: this.getHeaders(),
    });
  }

  async post(url, body = {}) {
    return await this.request.post(url, {
      data: body,
      headers: this.getHeaders(),
    });
  }

  async put(url, body = {}) {
    return await this.request.put(url, {
      data: body,
      headers: this.getHeaders(),
    });
  }

  async patch(url, body = {}) {
    return await this.request.patch(url, {
      data: body,
      headers: this.getHeaders(),
    });
  }

  async delete(url) {
    return await this.request.delete(url, {
      headers: this.getHeaders(),
    });
  }
}
