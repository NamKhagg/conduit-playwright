export class ArticleRequestDTO {
  constructor({ title, description, body, tags }) {
    this.title = title;
    this.description = description;
    this.body = body;
    this.tags = tags;
  }
}
