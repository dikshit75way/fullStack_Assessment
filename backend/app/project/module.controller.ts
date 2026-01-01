
import { Request, Response } from "express";
import expressAsyncHandler from "express-async-handler";
import { createResponse } from "../common/helper/response.helper";
import { ModuleService } from "./module.service";

export class ModuleController {
    static addModule = expressAsyncHandler(async (req: Request, res: Response) => {
        const { projectId, name, description } = req.body;
        const module = await ModuleService.addModule(req.user!._id, projectId, { name, description });
        res.send(createResponse(module, "Module added successfully"));
    });

    static deleteModule = expressAsyncHandler(async (req: Request, res: Response) => {
        const result = await ModuleService.deleteModule(req.user!._id, req.params.id);
        res.send(createResponse(result, "Module deleted successfully"));
    });
}
