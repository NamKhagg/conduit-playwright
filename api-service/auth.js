import fs from 'fs';
import { API_BASE_URL, API_ENDPOINTS } from '../constants/endpoints-urls/endpoints.js';

export class AuthService {
  constructor(apiClient) {
    this.apiClient = apiClient;
    this.accessToken = null;
  }

  async login(email, password) {
    const url = `${API_BASE_URL}${API_ENDPOINTS.LOGIN}`;

    const response = await this.apiClient.post(url, {
      user: { email, password },
    });

    const responseBody = await response.json();

    if (response.ok() && responseBody?.user?.token) {
      this.accessToken = responseBody.user.token;
      this.apiClient.setToken(this.accessToken);

      this.updateAccessTokenInEnvFile(this.accessToken);
    }

    return { response, body: responseBody };
  }

  updateAccessTokenInEnvFile(accessToken) {
    const envFilePath = '.env';

    let envFileContent = fs.readFileSync(envFilePath, 'utf8').split('\n');

    const targetKey = 'API_ACCESS_TOKEN=';
    let found = false;

    envFileContent = envFileContent.map(line => {
      if (line.startsWith(targetKey)) {
        found = true;
        return `${targetKey}${accessToken}`;
      }
      return line;
    });

    if (!found) {
      envFileContent.push(`${targetKey}${accessToken}`);
    }

    fs.writeFileSync(envFilePath, envFileContent.join('\n'), 'utf8');

    console.log('Access token has been updated in .env');
  }
}
