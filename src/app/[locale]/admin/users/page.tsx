"use client";

import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { Locale, getTranslation } from "@/lib/i18n";
import { getUsers, createUser, updateUser, deleteUser } from "@/lib/actions";

interface User {
  id: string;
  name: string | null;
  email: string;
  role: string;
  createdAt: string;
}

const roleLabels: Record<string, Record<Locale, string>> = {
  super_admin: { ar: "مدير عام", en: "Super Admin" },
  admin: { ar: "مدير", en: "Admin" },
  editor: { ar: "محرر", en: "Editor" },
  viewer: { ar: "مشاهد", en: "Viewer" },
};

const roleColors: Record<string, string> = {
  super_admin: "bg-purple-500/10 text-purple-400 border-purple-500/20",
  admin: "bg-accent/10 text-accent border-accent/20",
  editor: "bg-yellow-400/10 text-yellow-400 border-yellow-400/20",
  viewer: "bg-gray-500/10 text-gray-400 border-gray-500/20",
};

export default function AdminUsersPage() {
  const pathname = usePathname();
  const loc = pathname.split("/")[1] as Locale;
  const isRtl = loc === "ar";
  const t = (key: string) => getTranslation(key, loc);
  const [users, setUsers] = useState<User[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState<User | null>(null);
  const [formData, setFormData] = useState({ name: "", email: "", password: "", role: "editor" });

  useEffect(() => {
    getUsers().then(setUsers);
  }, []);

  const openCreate = () => {
    setEditing(null);
    setFormData({ name: "", email: "", password: "", role: "editor" });
    setShowModal(true);
  };

  const openEdit = (user: User) => {
    setEditing(user);
    setFormData({ name: user.name || "", email: user.email, password: "", role: user.role });
    setShowModal(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const fd = new FormData();
    if (editing) fd.set("id", editing.id);
    fd.set("name", formData.name);
    fd.set("email", formData.email);
    fd.set("password", formData.password);
    fd.set("role", formData.role);

    const result = editing ? await updateUser(fd) : await createUser(fd);
    if (result.success) {
      setShowModal(false);
      getUsers().then(setUsers);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm(isRtl ? "هل أنت متأكد من حذف هذا المستخدم؟" : "Are you sure you want to delete this user?")) return;
    const result = await deleteUser(id);
    if (result.success) setUsers((prev) => prev.filter((u) => u.id !== id));
  };

  const canDelete = (user: User) => user.role !== "super_admin";

  return (
    <div dir={isRtl ? "rtl" : "ltr"}>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">{isRtl ? "المستخدمين" : "Users"}</h1>
        <button onClick={openCreate} className="btn-primary text-sm">
          + {isRtl ? "إضافة مستخدم" : "Add User"}
        </button>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
          <div className="bg-dark-card border border-accent/20 rounded-xl p-6 w-full max-w-md mx-4">
            <h3 className="text-lg font-bold mb-4">
              {editing
                ? (isRtl ? "تعديل مستخدم" : "Edit User")
                : (isRtl ? "إضافة مستخدم جديد" : "New User")}
            </h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="label">
                  {isRtl ? "الاسم" : "Name"}
                </label>
                <input
                  className="input-field"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder={isRtl ? "اسم المستخدم" : "User name"}
                />
              </div>
              <div>
                <label className="label">Email</label>
                <input
                  className="input-field"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                  placeholder="user@scalemind.ai"
                />
              </div>
              <div>
                <label className="label">
                  {isRtl ? "كلمة المرور" : "Password"}
                  {editing && <span className="text-gray-soft text-xs mr-1">({isRtl ? "اتركه فارغاً بدون تغيير" : "leave blank to keep current"})</span>}
                </label>
                <input
                  className="input-field"
                  type="password"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  required={!editing}
                  placeholder={isRtl ? "كلمة المرور" : "Password"}
                />
              </div>
              <div>
                <label className="label">
                  {isRtl ? "الصلاحية" : "Role"}
                </label>
                <select
                  className="input-field"
                  value={formData.role}
                  onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                >
                  <option value="super_admin">
                    {isRtl ? "مدير عام" : "Super Admin"} {isRtl ? "(صلاحية كاملة)" : "(full access)"}
                  </option>
                  <option value="admin">
                    {isRtl ? "مدير" : "Admin"} {isRtl ? "(إدارة المحتوى)" : "(manage content)"}
                  </option>
                  <option value="editor">
                    {isRtl ? "محرر" : "Editor"} {isRtl ? "(تحرير المحتوى)" : "(edit content)"}
                  </option>
                  <option value="viewer">
                    {isRtl ? "مشاهد" : "Viewer"} {isRtl ? "(عرض فقط)" : "(view only)"}
                  </option>
                </select>
              </div>
              <div className="flex gap-3 pt-2">
                <button type="submit" className="btn-primary text-sm flex-1">
                  {editing ? t("admin.update") : t("admin.save")}
                </button>
                <button type="button" onClick={() => setShowModal(false)} className="btn-secondary text-sm flex-1">
                  {isRtl ? "إلغاء" : "Cancel"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Users Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-accent/10">
              <th className="text-right py-3 px-3 text-gray-soft font-medium">
                {isRtl ? "الاسم" : "Name"}
              </th>
              <th className="text-right py-3 px-3 text-gray-soft font-medium">Email</th>
              <th className="text-right py-3 px-3 text-gray-soft font-medium">
                {isRtl ? "الصلاحية" : "Role"}
              </th>
              <th className="text-right py-3 px-3 text-gray-soft font-medium">
                {t("admin.actions")}
              </th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id} className="border-b border-accent/5 hover:bg-accent/5">
                <td className="py-3 px-3">
                  <p className="font-medium">{user.name || "-"}</p>
                </td>
                <td className="py-3 px-3 text-gray-soft">{user.email}</td>
                <td className="py-3 px-3">
                  <span className={`text-xs px-2.5 py-1 rounded-full border ${roleColors[user.role] || roleColors.editor}`}>
                    {roleLabels[user.role]?.[loc] || user.role}
                  </span>
                </td>
                <td className="py-3 px-3">
                  <div className="flex gap-3">
                    <button onClick={() => openEdit(user)} className="text-xs text-accent hover:text-accent/80">
                      {t("admin.edit")}
                    </button>
                    {canDelete(user) && (
                      <button onClick={() => handleDelete(user.id)} className="text-xs text-red-400 hover:text-red-300">
                        {t("admin.delete")}
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {users.length === 0 && (
          <p className="text-center text-gray-soft py-10">
            {isRtl ? "لا يوجد مستخدمين" : "No users yet"}
          </p>
        )}
      </div>
    </div>
  );
}
