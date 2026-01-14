import DocumentModel from "../models/document.model.js";

class DocumentController {
  static async createDocument(req, res) {
    try {
      const { content } = req.body;
      const newDocument = DocumentModel.create({
        username: req.user.username,
        content,
      });
      res.status(201).json(newDocument);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  static async getAllDocuments(req, res) {
    try {
      let documents;
      if (req.user.role === "admin") {
        documents = DocumentModel.getAllDocuments();
      } else {
        documents = DocumentModel.getDocumentsByUsername(req.user.username);
      }
      res.status(200).json(documents);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  static async getDocumentById(req, res) {
    try {
      const { id } = req.params;
      const document = DocumentModel.getDocumentById(parseInt(id));
      if (!document) {
        return res.status(404).json({ error: "Document not found" });
      }

      if (
        req.user.role !== "admin" &&
        document.username !== req.user.username
      ) {
        return res.status(403).json({ error: "Access denied" });
      }

      res.status(200).json(document);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }
}

export default DocumentController;
