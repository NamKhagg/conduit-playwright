import { BASE_URL, ROUTES } from "../../constants/endpoints-urls/urls";    

export function buildURL(path) {
    return `${BASE_URL}${path}`;
}
