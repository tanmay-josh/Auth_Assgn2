import User from "./user.model.js";

const documents = [];

class DocumentModel {
  static getDocumentById(id) {
    return documents.find((doc) => doc.id === id);
  }
  static getAllDocuments() {
    return documents;
  }

  static getDocumentsByUsername(username) {
    return documents.filter((doc) => doc.username === username);
  }

  static create(data) {
    const { username, content } = data;

    if (!User.findByUsername(username)) {
      throw new Error("User does not exist");
    }

    if (!content || content.trim() === "") {
      throw new Error("Content cannot be empty");
    }

    const newDocument = { id: documents.length + 1, username, content };
    documents.push(newDocument);
    return newDocument;
  }
}

export default DocumentModel;
