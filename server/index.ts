import "dotenv/config";
import express from "express";
import { handleDemo } from "./routes/demo";
import { 
  getAdminData, 
  updateAdminData, 
  addAdminItem, 
  updateAdminItem, 
  deleteAdminItem 
} from "./routes/admin";
import { adminLogin, adminLogout, adminMe, requireAdmin } from "./routes/auth";
import { getProducts, getAdminProducts, saveAdminProducts } from "./routes/products";
import { getBlog, getAdminBlog, saveAdminBlog } from "./routes/blog";
import { getFaqs, getAdminFaqs, saveAdminFaqs } from "./routes/faqs";
import { getTestimonials, getAdminTestimonials, saveAdminTestimonials } from "./routes/testimonials";
import { getGoogleReviews, googleReviewsOptions } from "./routes/google-reviews";
import { getEnquiryConfiguration, submitEmailEnquiry } from "./routes/enquiries";

export function createServer() {
  const app = express();

  // Middleware
  app.disable("x-powered-by");
  app.set("trust proxy", 1);
  app.use((req, res, next) => {
    res.setHeader("X-Frame-Options", "SAMEORIGIN");
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
    res.setHeader("Permissions-Policy", "camera=(), microphone=(), geolocation=(), payment=()");
    res.setHeader("Content-Security-Policy-Report-Only", "default-src 'self'; script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://static.elfsight.com; connect-src 'self' https://www.google-analytics.com https://*.google-analytics.com https://*.elfsight.com; img-src 'self' data: https:; style-src 'self' 'unsafe-inline'; font-src 'self' data:; frame-ancestors 'self'; base-uri 'self'; form-action 'self'");
    const origin = req.get("origin");
    const allowed = new Set([process.env.SITE_URL, "https://www.datagram.ng", "https://datagram.ng", "http://localhost:8080"].filter(Boolean));
    if (origin && allowed.has(origin)) res.setHeader("Access-Control-Allow-Origin", origin);
    res.setHeader("Vary", "Origin");
    next();
  });
  app.use(express.json({ limit: "16kb" }));
  app.use(express.urlencoded({ extended: true }));

  // Example API routes
  app.get("/api/ping", (_req, res) => {
    const ping = process.env.PING_MESSAGE ?? "ping";
    res.json({ message: ping });
  });

  app.get("/api/demo", handleDemo);
  
  // Public products API
  app.get("/api/products", getProducts);

  // Public blog / FAQ / testimonials APIs
  app.get("/api/blog", getBlog);
  app.get("/api/faqs", getFaqs);
  app.get("/api/testimonials", getTestimonials);
  app.options("/api/google-reviews", googleReviewsOptions);
  app.get("/api/google-reviews", getGoogleReviews);
  app.get("/api/enquiries/config", getEnquiryConfiguration);
  app.post("/api/enquiries/email", submitEmailEnquiry);

  // Admin products API (protected)
  app.get("/api/admin/products", requireAdmin, getAdminProducts);
  app.post("/api/admin/products", requireAdmin, saveAdminProducts);

  // Admin blog API (protected)
  app.get("/api/admin/blog", requireAdmin, getAdminBlog);
  app.post("/api/admin/blog", requireAdmin, saveAdminBlog);

  // Admin FAQ API (protected)
  app.get("/api/admin/faqs", requireAdmin, getAdminFaqs);
  app.post("/api/admin/faqs", requireAdmin, saveAdminFaqs);

  // Admin testimonials API (protected)
  app.get("/api/admin/testimonials", requireAdmin, getAdminTestimonials);
  app.post("/api/admin/testimonials", requireAdmin, saveAdminTestimonials);

  // Admin auth routes
  app.post("/api/admin/login", adminLogin);
  app.post("/api/admin/logout", adminLogout);
  app.get("/api/admin/me", adminMe);

  // Admin API routes (protected)
  app.get("/api/admin/data", requireAdmin, getAdminData);
  app.post("/api/admin/data", requireAdmin, updateAdminData);
  app.post("/api/admin/add", requireAdmin, addAdminItem);
  app.put("/api/admin/update", requireAdmin, updateAdminItem);
  app.delete("/api/admin/delete", requireAdmin, deleteAdminItem);

  return app;
}
