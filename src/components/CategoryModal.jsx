import { useState, useEffect } from "react";
import { apiCall } from "../utils/api";
import Modal from "./Modal";

const EMPTY = { name: "", nameEN: "", desc: "" };

export default function CategoryModal({ isOpen, editData, onClose, onSaved, setSavingBtn }) {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setForm(editData ? { name: editData.name || "", nameEN: editData.nameEN || "", desc: editData.description || "" } : EMPTY);
      setErrors({});
    }
  }, [isOpen, editData]);

  function setField(key, val) {
    setForm(p => ({ ...p, [key]: val }));
    setErrors(p => ({ ...p, [key]: "" }));
  }

  async function handleSave() {
    const errs = {};
    if (!form.name.trim()) errs.name = "Category name is required.";
    if (Object.keys(errs).length) { setErrors(errs); return; }

    setSaving(true);
    try {
      const payload = { name: form.name.trim(), nameEN: form.nameEN.trim(), desc: form.desc.trim() };
      const method = editData ? "PUT" : "POST";
      const url = editData ? `/categories/${editData._id}` : "/categories";
      await apiCall(url, { method, body: JSON.stringify(payload) });
      onSaved(editData ? "Category updated" : "Category created");
      onClose();
    } catch (err) {
      setErrors({ form: err.message });
    } finally {
      setSaving(false);
    }
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={editData ? "Edit Category" : "New Category"}
      footer={<>
        <button className="px-6 py-3 rounded-full text-sage-muted font-medium hover:bg-surface-container transition-colors" onClick={onClose}>Cancel</button>
        <button className="px-8 py-3 rounded-full bg-primary text-white font-medium shadow-lg disabled:opacity-50"
          onClick={handleSave} disabled={saving}>
          {saving ? "Saving..." : "Save"}
        </button>
      </>}
    >
      {errors.form && <p className="text-error text-sm mb-4">{errors.form}</p>}
      <div className="space-y-6">
        <div>
          <label className="block text-[11px] uppercase tracking-widest text-sage-muted font-bold mb-2">Category Name</label>
          <input className="w-full bg-surface-container border-none rounded-xl py-3 px-4 focus:ring-2 focus:ring-gold-accent/20 outline-none"
            placeholder="Arabic Name" value={form.name} onChange={e => setField("name", e.target.value)} />
          {errors.name && <p className="text-error text-[11px] mt-2">{errors.name}</p>}
        </div>
        <div>
          <label className="block text-[11px] uppercase tracking-widest text-sage-muted font-bold mb-2">English Name</label>
          <input className="w-full bg-surface-container border-none rounded-xl py-3 px-4 focus:ring-2 focus:ring-gold-accent/20 outline-none"
            placeholder="English Name" value={form.nameEN} onChange={e => setField("nameEN", e.target.value)} />
        </div>
        <div>
          <label className="block text-[11px] uppercase tracking-widest text-sage-muted font-bold mb-2">Description</label>
          <textarea className="w-full bg-surface-container border-none rounded-xl py-3 px-4 focus:ring-2 focus:ring-gold-accent/20 h-24 outline-none resize-none"
            value={form.desc} onChange={e => setField("desc", e.target.value)} />
        </div>
      </div>
    </Modal>
  );
}
