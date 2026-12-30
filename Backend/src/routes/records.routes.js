import { Router } from "express";
import { recordController } from "../controllers/records.controller.js";
export function recordRoutes(store) {
  const routes = Router(),
    records = recordController(store);
  routes.get("/data", records.list);
  routes.get("/members/:id/photo", records.photo);
  routes.post("/save", records.save);
  routes.post("/delete", records.remove);
  routes.post("/import", records.restore);
  return routes;
}
