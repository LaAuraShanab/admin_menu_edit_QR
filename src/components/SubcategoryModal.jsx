import { useState, useEffect } from "react";
import { apiCall } from "../utils/api";
import Modal from "./Modal";

const EMPTY = { name: "", nameEN: "", category: "" };

export default function SubcategoryModal({ isOpen, editData, categories, onClose, onSaved }) {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (isOpen) {
      if (editData) {
        const catId = editData.category && typeof editData.category === "object" ? editData.category._id : editData.category;
        setForm({ name: editData.name || "", nameEN: editData.nameEN || "", category: catId || "" });
      } else {
        setForm({ name: "", nameEN: "", category: categories[0]?._id || "" });
      }
      setErrors({});
    }
  }, [isOpen, editData, categories]);

  function setField(key, val) {
    setForm(p => ({ ...p, [key]: val }));
    setErrors(p => ({ ...p, [key]: "" }));
  }

  async function handleSave() {
    const errs = {};
    if (!form.name.trim()) errs.name = "Subcategory name is required.";
    if (!form.category) errs.category = "Please choose a parent category.";
    if (Object.keys(errs).length) { setErrors(errs); return; }

    setSaving(true);
    try {
      const payload = { name: form.name.trim(), nameEN: form.nameEN.trim(), category: form.category };
      const method = editData ? "PUT" : "POST";
      const url = editData ? `/subcategories/${editData._id}` : "/subcategories";
      await apiCall(url, { method, body: JSON.stringify(payload) });
      onSaved(editData ? "Subcategory updated" : "Subcategory created");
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
      title={editData ? "Edit Subcategory" : "New Subcategory"}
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
          <label className="block text-[11px] uppercase tracking-widest text-sage-muted font-bold mb-2">Subcategory Name</label>
          <input className="w-full bg-surface-container border-none rounded-xl py-3 px-4 outline-none"
            value={form.name} onChange={e => setField("name", e.target.value)} />
          {errors.name && <p className="text-error text-[11px] mt-2">{errors.name}</p>}
        </div>
        <div>
          <label className="block text-[11px] uppercase tracking-widest text-sage-muted font-bold mb-2">English Name</label>
          <input className="w-full bg-surface-container border-none rounded-xl py-3 px-4 outline-none"
            value={form.nameEN} onChange={e => setField("nameEN", e.target.value)} />
        </div>
        <div>
          <label className="block text-[11px] uppercase tracking-widest text-sage-muted font-bold mb-2">Parent Category</label>
          <select className="w-full bg-surface-container border-none rounded-xl py-3 px-4 outline-none"
            value={form.category} onChange={e => setField("category", e.target.value)}>
            <option value="">Select category...</option>
            {categories.map(c => <option key={c._id} value={c._id}>{c.name}</option>)}
          </select>
          {errors.category && <p className="text-error text-[11px] mt-2">{errors.category}</p>}
        </div>
      </div>
    </Modal>
  );
}
