import { Router } from "express";
import { projectCategoryController as controller } from "../dependencies/project-category.dependencies";
import { authorize, protect } from "../../../middleware/auth";
import { userRole } from "../../../types/user";

const router = Router();

router.route("/").post(controller.create).get(controller.find);
router.route("/").post(controller.create);
router.route("/").get(controller.find);
router.route("/:id").get(controller.findOne);
router.route("/:id").patch(controller.update);
router.route("/:id").put(controller.update);
router
  .route("/:id")
  .delete(protect, authorize(userRole.Admin), controller.delete);

export default router;
