import createHttpError from "http-errors";

import { Project } from "./project.schema";
import { Module } from "./project_module.schema";

export class ModuleService {
  static async addModule(
    userId: string,
    projectId: string,
    payload: { name: string; description: string }
  ) {
    const project = await Project.findById(projectId);
    if (!project) {
      throw createHttpError(404, "Project not found");
    }

    // ✅ Normalize ownerId safely
    const ownerId =
      typeof project.ownerId === "string"
        ? project.ownerId
        : project.ownerId?._id?.toString();

    if (!ownerId || ownerId !== userId.toString()) {
      throw createHttpError(403, "Not allowed to modify this project");
    }

    const module = await Module.create({
      projectId,
      name: payload.name,
      description: payload.description,
    });

    return module;
  }

  static async deleteModule(userId: string, moduleId: string) {
    const module = await Module.findById(moduleId);
    if (!module) {
      throw createHttpError(404, "Module not found");
    }

    const project = await Project.findById(module.projectId);
    if (!project) {
      throw createHttpError(404, "Project not found");
    }

    const ownerId =
      typeof project.ownerId === "string"
        ? project.ownerId
        : project.ownerId?._id?.toString();

    if (!ownerId || ownerId !== userId.toString()) {
      throw createHttpError(403, "Not allowed to delete this module");
    }

    await module.deleteOne();
    return module;
  }
}
