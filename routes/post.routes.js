import express from "express";
import { verifyToken } from "../middleware/auth.middleware.js";
import {
  createPost,
  getAllPosts,
  updatePost,
  deletePost,
} from "../controllers/post.controller.js";

const router = express.Router();

router.post("/", verifyToken, createPost);
router.get("/", getAllPosts);
router.put("/:id", verifyToken, updatePost);
router.delete("/:id", verifyToken, deletePost);

export default router;
