import Router from "express"
import authRoutes from "./auth/auth.routes";
import projectRoutes from "./project/project.routes"
import purchaseRoutes from "./purchase/purchase.routes"
import reviewRoutes from "./review/review.routes"
import walletRoutes from "./wallet/wallet.routes"
import userRoutes from "./user/user.routes"
const router = Router();

router.get("/ping", (_, res) => res.json({ ok: true, ts: Date.now() }));
router.use("/auth" ,  authRoutes);
router.use("/projects", projectRoutes)
router.use("/purchase" , purchaseRoutes)
router.use("/reviews" , reviewRoutes)
router.use("/wallet" , walletRoutes)
router.use("/users", userRoutes)




export default router ;