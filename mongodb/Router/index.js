import {Router} from 'express';
import routes from '../modules/user/index.js';

const router = Router();

router.use('/user', routes)

export default router