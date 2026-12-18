const express = require("express");
const asyncHandler = require("../utils/async-handler");
const requireAuth = require("../middleware/auth");
const { validateObjectIds } = require("../utils/object-id");
const postController = require("../controllers/post.controller");
const writeRateLimit = require("../middleware/write-rate-limit");

const router = express.Router();
const withId = validateObjectIds("id");

router.use(requireAuth);

router.get("/", asyncHandler(postController.listPosts));
router.post("/", writeRateLimit, asyncHandler(postController.createPost));

router.patch("/:id", withId, asyncHandler(postController.updatePost));
router.delete("/:id", withId, asyncHandler(postController.deletePost));

router.post("/:id/comments", withId, writeRateLimit, asyncHandler(postController.addComment));

router.post("/:id/like", withId, asyncHandler(postController.likePost));
router.delete("/:id/like", withId, asyncHandler(postController.unlikePost));

router.post("/:id/bookmark", withId, asyncHandler(postController.bookmarkPost));
router.delete(
  "/:id/bookmark",
  withId,
  asyncHandler(postController.removeBookmark)
);

router.post("/:id/archive", withId, asyncHandler(postController.archivePost));
router.delete(
  "/:id/archive",
  withId,
  asyncHandler(postController.unarchivePost)
);

module.exports = router;
