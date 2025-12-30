import multer from "multer";
import { CloudinaryStorage } from "multer-storage-cloudinary";
import cloudinary from "./cloudinaryConfig.helper";
import createHttpError from "http-errors";

const storage = new CloudinaryStorage({
  cloudinary,
  params: async (req, file) => {
    let folder = "projects";
    let resource_type: "auto" | "image" | "raw" = "auto";

    if (file.mimetype === "application/zip") {
      folder += "/zip";
      resource_type = "raw";
    } else if (file.mimetype.startsWith("image/")) {
      folder += "/screenshots";
      resource_type = "image";
    } else {
      throw createHttpError(400, "Invalid file type");
    }

    return {
      folder,
      resource_type,
      public_id: `${Date.now()}-${file.originalname}`,
      access_mode: "public", // public file
    };
  },
});

export const upload = multer({ storage });
