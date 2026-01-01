import { Project } from "./project.schema"
import { Module } from "./project_module.schema"
import { ProjectStatus } from "./project.types"
import createHttpError from "http-errors"
import cloudinary from "../common/helper/cloudinaryConfig.helper"
import { PurchaseService } from "../purchase/purchase.service"

export class ProjectService {
  // ----------------------------------------
  // Create Project
  // ----------------------------------------
  static async createProject(ownerId: string, payload: any) {
    const project = await Project.create({
      ownerId,
      title: payload.title,
      description: payload.description,
      price: payload.price,
      zipUrl: payload.zipUrl,
      screenshots: payload.screenshots || []
    })

    if (payload.modules?.length) {
      const modules = payload.modules.map((m: any) => ({
        projectId: project._id,
        name: m.name,
        description: m.description
      }))
      await Module.insertMany(modules)
    }

    return project
  }

  // ----------------------------------------
  // Publish Project
  // ----------------------------------------
  static async publishProject(projectId: string, userId: string) {
    const project = await Project.findById(projectId)
    if (!project) throw createHttpError(404, "Project not found")

    if (project.ownerId.toString() !== userId) {
      throw createHttpError(403, "Not allowed to publish this project")
    }

    project.status = ProjectStatus.PUBLISHED
    await project.save()
    return project
  }

  // ----------------------------------------
  // List Published Projects
  // ----------------------------------------
  static async listPublishedProjects() {
    return Project.find({ status: ProjectStatus.PUBLISHED })
      .select("-zipUrl")
      .sort({ createdAt: -1 })
      .populate({
        path: "ownerId",
        select: "name",
      })
  }

  // ----------------------------------------
  // Get Project Details
  // ----------------------------------------
  static async getProjectDetails(projectId: string) {
    const project = await Project.findById(projectId).populate({
      path: "ownerId",
      select: "name",
    })
    if (!project || project.status !== ProjectStatus.PUBLISHED) {
      throw createHttpError(404, "Project not available")
    }

    const modules = await Module.find({ projectId })
    return { project, modules }
  }

  // ----------------------------------------
  // Update Rating Stats (no session)
  // ----------------------------------------
  static async updateRatingStats(projectId: string, avgRating: number, ratingCount: number) {
    return Project.findByIdAndUpdate(projectId, { avgRating, ratingCount })
  }

  // ----------------------------------------
  // Secure Download URL
  // ----------------------------------------
  static async getDownloadUrl(userId: string, projectId: string) {
  const hasPurchased = await PurchaseService.hasUserPurchasedProject(userId, projectId);

  if (!hasPurchased) {
    throw createHttpError(403, "You have not purchased this project");
  }

  const project = await Project.findById(projectId);
  if (!project) throw createHttpError(404, "Project not found");

  // Use stored full URL and inject 'fl_attachment' to force download
  let downloadUrl = project.zipUrl;
  if (downloadUrl && downloadUrl.includes("/upload/")) {
      downloadUrl = downloadUrl.replace("/upload/", "/upload/fl_attachment/");
  }

  console.log("Download resource URL:", downloadUrl);

  return downloadUrl;
}

}
