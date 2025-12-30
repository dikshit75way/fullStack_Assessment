import { Request, Response } from "express"
import { ProjectService } from "./project.service"
import asyncHandler from "express-async-handler"
import { createResponse } from "../common/helper/response.helper"
import createHttpError from "http-errors"


export class ProjectController {
  static createProject = asyncHandler(async (req: Request, res: Response) => {
      const { title, description, price, modules } = req.body
  const zipFile = req.files && (req.files as any).zipFile?.[0]
  const screenshots = req.files && (req.files as any).screenshots?.map((f: any) => f.path)
  console.log("the debbug for file upload " , req.files)

  if (!zipFile) throw createHttpError(400, "ZIP file is required")

  const project = await ProjectService.createProject(req.user!._id, {
    title,
    description,
    price,
    zipUrl: zipFile.path,
    screenshots,
    modules
  })

   res.send(createResponse(project , "created success.."))
  })

  static publishProject = asyncHandler(async (req: Request, res: Response) => {
    const project = await ProjectService.publishProject(
      req.params.id,
      req.user!._id,
    )
    res.send(createResponse(project  , "published success!"))
  })

  static listProjects = asyncHandler(async (_: Request, res: Response) => {
    const projects = await ProjectService.listPublishedProjects()
    console.log("are we really sending the data" , projects)
    res.send(createResponse(projects , "fetch success.."))
  })

  static getProjectDetails = asyncHandler(
    async (req: Request, res: Response) => {
      const data = await ProjectService.getProjectDetails(req.params.id)
      console.log("data is hititng or not " , data)
      res.send(createResponse(data , "fetch success.."))
    }
  )

  static downloadProject = asyncHandler(async (req: Request, res: Response) => {
  const url = await ProjectService.getDownloadUrl(
    req.user!._id,
    req.params.projectId
  )

  res.send(createResponse(url , "download success.."))
})
}
