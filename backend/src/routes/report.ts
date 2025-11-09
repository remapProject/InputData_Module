import { Router } from 'express';
import ReportController from '../controllers/report.controller';
import { authenticate } from '../middlewares/auth.middleware';

const reportRouter = Router();
const reportController = new ReportController();

reportRouter.post('/generate', authenticate, reportController.createReport);
reportRouter.post('/generate-ppt', authenticate, reportController.createReportPPT);

export default reportRouter;