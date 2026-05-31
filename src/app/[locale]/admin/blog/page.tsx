"use client";

import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { Locale, getTranslation } from "@/lib/i18n";
import { getBlogPosts, createBlogPost, updateBlogPost, deleteBlogPost } from "@/lib/actions";

interface BlogPost {
  id: string;
  titleEn: string;
  titleAr: string;
  slug: string;
  excerptEn: string;
  excerptAr: string;
  contentEn: string;
  contentAr: string;
  coverImage: string | null;
  published: boolean;
  createdAt: string;
}

export default function AdminBlogPage() {
  const pathname = usePathname();
  const loc = pathname.split("/")[1] as Locale;
  const isRtl = loc === "ar";
  const t = (key: string) => getTranslation(key, loc);
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [editing, setEditing] = useState<BlogPost | null>(null);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    getBlogPosts().then(setPosts);
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);

    const result = editing
      ? await updateBlogPost(formData)
      : await createBlogPost(formData);

    if (result.success) {
      setShowForm(false);
      setEditing(null);
      getBlogPosts().then(setPosts);
      form.reset();
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm(isRtl ? "هل أنت متأكد؟" : "Are you sure?")) {
      await deleteBlogPost(id);
      setPosts((prev) => prev.filter((p) => p.id !== id));
    }
  };

  return (
    <div dir={isRtl ? "rtl" : "ltr"}>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">{t("admin.blog")}</h1>
        <button
          onClick={() => { setShowForm(true); setEditing(null); }}
          className="btn-primary text-sm"
        >
          {t("admin.create")}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="card mb-6 space-y-4">
          <input type="hidden" name="id" value={editing?.id || ""} />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="label">Title (EN)</label>
              <input name="titleEn" defaultValue={editing?.titleEn || ""} required className="input-field" />
            </div>
            <div>
              <label className="label">Title (AR)</label>
              <input name="titleAr" defaultValue={editing?.titleAr || ""} required className="input-field" />
            </div>
            <div>
              <label className="label">Slug</label>
              <input name="slug" defaultValue={editing?.slug || ""} required className="input-field" />
            </div>
            <div>
              <label className="label">Cover Image URL</label>
              <input name="coverImage" defaultValue={editing?.coverImage || ""} className="input-field" />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="label">Excerpt (EN)</label>
              <textarea name="excerptEn" defaultValue={editing?.excerptEn || ""} required className="input-field" rows={2} />
            </div>
            <div>
              <label className="label">Excerpt (AR)</label>
              <textarea name="excerptAr" defaultValue={editing?.excerptAr || ""} required className="input-field" rows={2} />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="label">Content (EN)</label>
              <textarea name="contentEn" defaultValue={editing?.contentEn || ""} required className="input-field" rows={6} />
            </div>
            <div>
              <label className="label">Content (AR)</label>
              <textarea name="contentAr" defaultValue={editing?.contentAr || ""} required className="input-field" rows={6} />
            </div>
          </div>
          <div className="flex items-center gap-2">
            <input type="checkbox" name="published" value="true" defaultChecked={editing?.published || false} id="published" />
            <label htmlFor="published" className="text-sm text-gray-soft">Published</label>
          </div>
          <div className="flex gap-3">
            <button type="submit" className="btn-primary text-sm">
              {editing ? t("admin.update") : t("admin.save")}
            </button>
            <button type="button" onClick={() => { setShowForm(false); setEditing(null); }} className="btn-secondary text-sm">
              {isRtl ? "إلغاء" : "Cancel"}
            </button>
          </div>
        </form>
      )}

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-accent/10">
              <th className="text-right py-3 px-2 text-gray-soft font-medium">{isRtl ? "العنوان" : "Title"}</th>
              <th className="text-right py-3 px-2 text-gray-soft font-medium">Slug</th>
              <th className="text-right py-3 px-2 text-gray-soft font-medium">{isRtl ? "حالة" : "Status"}</th>
              <th className="text-right py-3 px-2 text-gray-soft font-medium">{t("admin.actions")}</th>
            </tr>
          </thead>
          <tbody>
            {posts.map((post) => (
              <tr key={post.id} className="border-b border-accent/5 hover:bg-accent/5">
                <td className="py-3 px-2">
                  <p className="font-medium">{isRtl ? post.titleAr : post.titleEn}</p>
                </td>
                <td className="py-3 px-2 text-gray-soft">{post.slug}</td>
                <td className="py-3 px-2">
                  <span className={`text-xs px-2 py-1 rounded-full ${post.published ? "bg-success/10 text-success" : "bg-yellow-400/10 text-yellow-400"}`}>
                    {post.published ? "Published" : "Draft"}
                  </span>
                </td>
                <td className="py-3 px-2 flex gap-2">
                  <button
                    onClick={() => { setEditing(post); setShowForm(true); }}
                    className="text-xs text-accent hover:text-accent/80"
                  >
                    {t("admin.edit")}
                  </button>
                  <button
                    onClick={() => handleDelete(post.id)}
                    className="text-xs text-red-400 hover:text-red-300"
                  >
                    {t("admin.delete")}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {posts.length === 0 && !showForm && (
          <p className="text-center text-gray-soft py-10">{isRtl ? "لا توجد مقالات" : "No posts yet"}</p>
        )}
      </div>
    </div>
  );
}
