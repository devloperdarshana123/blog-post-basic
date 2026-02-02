import Post from "../models/Post.js";

export const createPost = async (req, res) => {
  const post = await Post.create({
    ...req.body,
    author: req.userId,
  });
  res.json(post);
};

export const getAllPosts = async (req, res) => {
  const posts = await Post.find().populate("author", "name email");
  res.json(posts);
};

export const updatePost = async (req, res) => {
  await Post.findByIdAndUpdate(req.params.id, req.body);
  res.json("Post updated");
};

export const deletePost = async (req, res) => {
  await Post.findByIdAndDelete(req.params.id);
  res.json("Post deleted");
};
