import { Router } from "express";
import get from "./services/get.js";
import post from "./services/post.js";

const routes = Router();

routes.get('/', get);
routes.post('/', post);

export default routes
