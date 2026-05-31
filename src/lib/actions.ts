"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";

export async function adminLogin(formData: FormData) {
  try {
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

    const user = await prisma.admin.findUnique({ where: { email } });

    if (user && user.passwordHash === password) {
      const cookieStore = await cookies();
      cookieStore.set("admin_session", "authenticated", {
        httpOnly: true,
        secure: false,
        sameSite: "lax",
        maxAge: 86400,
        path: "/",
      });
      cookieStore.set("admin_role", user.role, {
        httpOnly: false,
        secure: false,
        sameSite: "lax",
        maxAge: 86400,
        path: "/",
      });
      cookieStore.set("admin_name", user.name || user.email, {
        httpOnly: false,
        secure: false,
        sameSite: "lax",
        maxAge: 86400,
        path: "/",
      });
      return { success: true, role: user.role, name: user.name };
    }
    return { success: false, error: "Invalid credentials" };
  } catch {
    return { success: false, error: "Login failed" };
  }
}

export async function adminLogout() {
  const cookieStore = await cookies();
  cookieStore.delete("admin_session");
  return { success: true };
}

export async function checkAdminAuth() {
  const cookieStore = await cookies();
  return cookieStore.get("admin_session")?.value === "authenticated";
}

export async function submitContact(formData: FormData) {
  try {
    await prisma.lead.create({
      data: {
        fullName: formData.get("fullName") as string,
        email: formData.get("email") as string,
        phone: formData.get("phone") as string,
        companyName: (formData.get("companyName") as string) || null,
        serviceInterest: (formData.get("serviceInterest") as string) || "general",
        budgetRange: (formData.get("budgetRange") as string) || null,
        message: formData.get("message") as string,
      },
    });
    return { success: true };
  } catch (error) {
    console.error("Contact form error:", error);
    return { success: false, error: "Failed to submit form" };
  }
}

export async function submitPayment(formData: FormData) {
  try {
    await prisma.paymentRequest.create({
      data: {
        fullName: formData.get("fullName") as string,
        email: formData.get("email") as string,
        phone: formData.get("phone") as string,
        companyName: (formData.get("companyName") as string) || null,
        selectedPackage: formData.get("selectedPackage") as string,
        amount: parseFloat(formData.get("amount") as string),
        paymentMethod: formData.get("paymentMethod") as string,
        notes: (formData.get("notes") as string) || null,
      },
    });
    return { success: true };
  } catch (error) {
    console.error("Payment form error:", error);
    return { success: false, error: "Failed to submit payment request" };
  }
}

export async function getLeads() {
  try {
    return await prisma.lead.findMany({ orderBy: { createdAt: "desc" } });
  } catch {
    return [];
  }
}

export async function updateLeadStatus(id: string, status: string) {
  try {
    await prisma.lead.update({ where: { id }, data: { status } });
    revalidatePath("/[locale]/admin/leads");
    return { success: true };
  } catch {
    return { success: false };
  }
}

export async function deleteLead(id: string) {
  try {
    await prisma.lead.delete({ where: { id } });
    revalidatePath("/[locale]/admin/leads");
    return { success: true };
  } catch {
    return { success: false };
  }
}

export async function getPaymentRequests() {
  try {
    return await prisma.paymentRequest.findMany({ orderBy: { createdAt: "desc" } });
  } catch {
    return [];
  }
}

export async function updatePaymentStatus(id: string, status: string) {
  try {
    await prisma.paymentRequest.update({ where: { id }, data: { status } });
    revalidatePath("/[locale]/admin/payments");
    return { success: true };
  } catch {
    return { success: false };
  }
}

export async function deletePaymentRequest(id: string) {
  try {
    await prisma.paymentRequest.delete({ where: { id } });
    revalidatePath("/[locale]/admin/payments");
    return { success: true };
  } catch {
    return { success: false };
  }
}

export async function getServices() {
  try {
    return await prisma.service.findMany({ orderBy: { createdAt: "asc" } });
  } catch {
    return [];
  }
}

export async function createService(formData: FormData) {
  try {
    await prisma.service.create({
      data: {
        titleEn: formData.get("titleEn") as string,
        titleAr: formData.get("titleAr") as string,
        slug: formData.get("slug") as string,
        descriptionEn: formData.get("descriptionEn") as string,
        descriptionAr: formData.get("descriptionAr") as string,
        benefitsEn: JSON.parse(formData.get("benefitsEn") as string),
        benefitsAr: JSON.parse(formData.get("benefitsAr") as string),
        icon: (formData.get("icon") as string) || null,
      },
    });
    revalidatePath("/[locale]/admin/services");
    return { success: true };
  } catch {
    return { success: false };
  }
}

export async function updateService(formData: FormData) {
  try {
    const id = formData.get("id") as string;
    await prisma.service.update({
      where: { id },
      data: {
        titleEn: formData.get("titleEn") as string,
        titleAr: formData.get("titleAr") as string,
        slug: formData.get("slug") as string,
        descriptionEn: formData.get("descriptionEn") as string,
        descriptionAr: formData.get("descriptionAr") as string,
        benefitsEn: JSON.parse(formData.get("benefitsEn") as string),
        benefitsAr: JSON.parse(formData.get("benefitsAr") as string),
        icon: (formData.get("icon") as string) || null,
      },
    });
    revalidatePath("/[locale]/admin/services");
    return { success: true };
  } catch {
    return { success: false };
  }
}

export async function deleteService(id: string) {
  try {
    await prisma.service.delete({ where: { id } });
    revalidatePath("/[locale]/admin/services");
    return { success: true };
  } catch {
    return { success: false };
  }
}

export async function getCaseStudies() {
  try {
    return await prisma.caseStudy.findMany({ orderBy: { createdAt: "desc" } });
  } catch {
    return [];
  }
}

export async function getTestimonials() {
  try {
    return await prisma.testimonial.findMany({ orderBy: { createdAt: "desc" } });
  } catch {
    return [];
  }
}

export async function getBlogPosts() {
  try {
    return await prisma.blogPost.findMany({ orderBy: { createdAt: "desc" } });
  } catch {
    return [];
  }
}

export async function getBlogPost(slug: string) {
  try {
    return await prisma.blogPost.findUnique({ where: { slug } });
  } catch {
    return null;
  }
}

export async function createBlogPost(formData: FormData) {
  try {
    await prisma.blogPost.create({
      data: {
        titleEn: formData.get("titleEn") as string,
        titleAr: formData.get("titleAr") as string,
        slug: formData.get("slug") as string,
        excerptEn: formData.get("excerptEn") as string,
        excerptAr: formData.get("excerptAr") as string,
        contentEn: formData.get("contentEn") as string,
        contentAr: formData.get("contentAr") as string,
        coverImage: (formData.get("coverImage") as string) || null,
        published: formData.get("published") === "true",
      },
    });
    revalidatePath("/[locale]/admin/blog");
    return { success: true };
  } catch {
    return { success: false };
  }
}

export async function updateBlogPost(formData: FormData) {
  try {
    const id = formData.get("id") as string;
    await prisma.blogPost.update({
      where: { id },
      data: {
        titleEn: formData.get("titleEn") as string,
        titleAr: formData.get("titleAr") as string,
        slug: formData.get("slug") as string,
        excerptEn: formData.get("excerptEn") as string,
        excerptAr: formData.get("excerptAr") as string,
        contentEn: formData.get("contentEn") as string,
        contentAr: formData.get("contentAr") as string,
        coverImage: (formData.get("coverImage") as string) || null,
        published: formData.get("published") === "true",
      },
    });
    revalidatePath("/[locale]/admin/blog");
    return { success: true };
  } catch {
    return { success: false };
  }
}

export async function deleteBlogPost(id: string) {
  try {
    await prisma.blogPost.delete({ where: { id } });
    revalidatePath("/[locale]/admin/blog");
    return { success: true };
  } catch {
    return { success: false };
  }
}

export async function createCaseStudy(formData: FormData) {
  try {
    await prisma.caseStudy.create({
      data: {
        titleEn: formData.get("titleEn") as string,
        titleAr: formData.get("titleAr") as string,
        slug: formData.get("slug") as string,
        clientName: formData.get("clientName") as string,
        industryEn: formData.get("industryEn") as string,
        industryAr: formData.get("industryAr") as string,
        challengeEn: formData.get("challengeEn") as string,
        challengeAr: formData.get("challengeAr") as string,
        solutionEn: formData.get("solutionEn") as string,
        solutionAr: formData.get("solutionAr") as string,
        resultsEn: formData.get("resultsEn") as string,
        resultsAr: formData.get("resultsAr") as string,
        imageUrl: (formData.get("imageUrl") as string) || null,
      },
    });
    revalidatePath("/[locale]/admin/case-studies");
    return { success: true };
  } catch {
    return { success: false };
  }
}

export async function updateCaseStudy(formData: FormData) {
  try {
    const id = formData.get("id") as string;
    await prisma.caseStudy.update({
      where: { id },
      data: {
        titleEn: formData.get("titleEn") as string,
        titleAr: formData.get("titleAr") as string,
        slug: formData.get("slug") as string,
        clientName: formData.get("clientName") as string,
        industryEn: formData.get("industryEn") as string,
        industryAr: formData.get("industryAr") as string,
        challengeEn: formData.get("challengeEn") as string,
        challengeAr: formData.get("challengeAr") as string,
        solutionEn: formData.get("solutionEn") as string,
        solutionAr: formData.get("solutionAr") as string,
        resultsEn: formData.get("resultsEn") as string,
        resultsAr: formData.get("resultsAr") as string,
        imageUrl: (formData.get("imageUrl") as string) || null,
      },
    });
    revalidatePath("/[locale]/admin/case-studies");
    return { success: true };
  } catch {
    return { success: false };
  }
}

export async function deleteCaseStudy(id: string) {
  try {
    await prisma.caseStudy.delete({ where: { id } });
    revalidatePath("/[locale]/admin/case-studies");
    return { success: true };
  } catch {
    return { success: false };
  }
}

// ─── User Management ────────────────────────────────────────

export async function getUsers() {
  try {
    return await prisma.admin.findMany({
      orderBy: { createdAt: "asc" },
      select: { id: true, name: true, email: true, role: true, createdAt: true },
    });
  } catch {
    return [];
  }
}

export async function getUserById(id: string) {
  try {
    return await prisma.admin.findUnique({
      where: { id },
      select: { id: true, name: true, email: true, role: true, createdAt: true },
    });
  } catch {
    return null;
  }
}

export async function createUser(formData: FormData) {
  try {
    const name = formData.get("name") as string;
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;
    const role = formData.get("role") as string;

    const existing = await prisma.admin.findUnique({ where: { email } });
    if (existing) return { success: false, error: "Email already exists" };

    await prisma.admin.create({
      data: { name, email, passwordHash: password, role },
    });
    revalidatePath("/[locale]/admin/users");
    return { success: true };
  } catch {
    return { success: false, error: "Failed to create user" };
  }
}

export async function updateUser(formData: FormData) {
  try {
    const id = formData.get("id") as string;
    const name = formData.get("name") as string;
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;
    const role = formData.get("role") as string;

    const data: Record<string, string> = { name, email, role };
    if (password) data.passwordHash = password;

    await prisma.admin.update({ where: { id }, data });
    revalidatePath("/[locale]/admin/users");
    return { success: true };
  } catch {
    return { success: false, error: "Failed to update user" };
  }
}

export async function deleteUser(id: string) {
  try {
    await prisma.admin.delete({ where: { id } });
    revalidatePath("/[locale]/admin/users");
    return { success: true };
  } catch {
    return { success: false };
  }
}
