import express from "express";
import DocumentController from "../controllers/document.controller.js";

const router = express.Router();

// Get all documents
router.get("/", DocumentController.getAllDocuments);

// Create a new document
router.post("/", DocumentController.createDocument);

// Get a document by ID
router.get("/:id", DocumentController.getDocumentById);

export default router;
