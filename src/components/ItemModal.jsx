import { useState, useEffect } from "react";
import { apiCall } from "../utils/api";
import Modal from "./Modal";

const EMPTY = { nameEN: "", name: "", desc: "", category: "", subCategory: "", price: "", secondPrice: "", status: "active", sortOrder: "" };

export default function ItemModal({ isOpen, editData, categories, subcategories, onClose, onSaved }) {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (isOpen) {
      if (editData) {
        const catId = editData.category && typeof editData.category === "object" ? editData.category._id : editData.category;
        const subId = editData.subCategory && typeof editData.subCategory === "object" ? editData.subCategory._id : (editData.subCategory || "");
        setForm({
          nameEN: editData.nameEN || "",
          name: editData.name || "",
          desc: editData.description || "",
          category: catId || "",
          subCategory: subId,
          price: editData.price ?? "",
          secondPrice: editData.secondPrice ?? "",
          status: editData.available ? "active" : "inactive",
          sortOrder: editData.sortOrder ?? "",
        });
      } else {
        setForm({ ...EMPTY, category: categories[0]?._id || "" });
      }
      setErrors({});
    }
  }, [isOpen, editData, categories]);

  function setField(key, val) {
    setForm(p => ({ ...p, [key]: val }));
    setErrors(p => ({ ...p, [key]: "" }));
  }

  const filteredSubcats = form.category
    ? subcategories.filter(s => {
        const cId = s.category && typeof s.category === "object" ? s.category._id : s.category;
        return cId === form.category;
      })
    : subcategories;

  async function handleSave() {
    const errs = {};
    if (!form.nameEN.trim()) errs.nameEN = "English item name is required.";
    if (!form.name.trim()) errs.name = "Arabic item name is required.";
    if (!form.category) errs.category = "Please select a category.";
    const price = form.price === "" ? NaN : parseFloat(form.price);
    if (isNaN(price) || price < 0) errs.price = "Enter a valid non-negative price.";
    const sortOrder = form.sortOrder === "" ? null : parseInt(form.sortOrder, 10);
    if (sortOrder !== null && (isNaN(sortOrder) || sortOrder < 0)) errs.sortOrder = "Order must be a whole number zero or greater.";
    if (Object.keys(errs).length) { setErrors(errs); return; }

    setSaving(true);
    try {
      const secondPrice = form.secondPrice === "" ? NaN : parseFloat(form.secondPrice);
      const payload = {
        name: form.name.trim(), nameEN: form.nameEN.trim(), description: form.desc.trim(),
        category: form.category, subCategory: form.subCategory || "",
        sortOrder: sortOrder ?? 0,
        price: isNaN(price) ? 0 : price,
        secondPrice: isNaN(secondPrice) ? 0 : secondPrice,
        available: form.status === "active",
      };
      const method = editData ? "PUT" : "POST";
      const url = editData ? `/menu/${editData._id}` : "/menu";
      await apiCall(url, { method, body: JSON.stringify(payload) });
      onSaved(editData ? "Item updated" : "Item created");
      onClose();
    } catch (err) {
      setErrors({ form: err.message });
    } finally {
      setSaving(false);
    }
  }

  const inputCls = "w-full bg-surface-container border-none rounded-xl py-3 px-4 outline-none";

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      maxWidth="max-w-2xl"
      title={editData ? "Edit Item" : "New Item"}
      footer={<>
        <button className="px-6 py-3 rounded-full text-sage-muted font-medium hover:bg-surface-container transition-colors" onClick={onClose}>Discard</button>
        <button className="px-8 py-3 rounded-full bg-primary text-white font-medium shadow-lg disabled:opacity-50"
          onClick={handleSave} disabled={saving}>
          {saving ? "Saving..." : "Save"}
        </button>
      </>}
    >
      {errors.form && <p className="text-error text-sm mb-4">{errors.form}</p>}
      <div className="grid grid-cols-2 gap-6">
          <div>
            <label className="block text-[11px] uppercase tracking-widest text-sage-muted font-bold mb-2">English Name</label>
            <input className={inputCls} value={form.nameEN} onChange={e => setField("nameEN", e.target.value)} />
            {errors.nameEN && <p className="text-error text-[11px] mt-2">{errors.nameEN}</p>}
          </div>
          <div>
            <label className="block text-[11px] uppercase tracking-widest text-sage-muted font-bold mb-2">Arabic Name</label>
            <input className={inputCls} value={form.name} onChange={e => setField("name", e.target.value)} />
            {errors.name && <p className="text-error text-[11px] mt-2">{errors.name}</p>}
          </div>
          <div className="col-span-2">
            <label className="block text-[11px] uppercase tracking-widest text-sage-muted font-bold mb-2">Description</label>
            <textarea className={`${inputCls} h-20 resize-none`} value={form.desc} onChange={e => setField("desc", e.target.value)} />
          </div>
          <div>
            <label className="block text-[11px] uppercase tracking-widest text-sage-muted font-bold mb-2">Category</label>
            <select className={inputCls} value={form.category} onChange={e => { setField("category", e.target.value); setField("subCategory", ""); }}>
              <option value="">Select...</option>
              {categories.map(c => <option key={c._id} value={c._id}>{c.name}</option>)}
            </select>
            {errors.category && <p className="text-error text-[11px] mt-2">{errors.category}</p>}
          </div>
          <div>
            <label className="block text-[11px] uppercase tracking-widest text-sage-muted font-bold mb-2">Subcategory</label>
            <select className={inputCls} value={form.subCategory} onChange={e => setField("subCategory", e.target.value)}>
              <option value="">None</option>
              {filteredSubcats.map(s => <option key={s._id} value={s._id}>{s.name}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-[11px] uppercase tracking-widest text-sage-muted font-bold mb-2">Primary Price</label>
            <input className={inputCls} type="number" step="0.01" value={form.price} onChange={e => setField("price", e.target.value)} />
            {errors.price && <p className="text-error text-[11px] mt-2">{errors.price}</p>}
          </div>
          <div>
            <label className="block text-[11px] uppercase tracking-widest text-sage-muted font-bold mb-2">Secondary Price</label>
            <input className={inputCls} type="number" step="0.01" value={form.secondPrice} onChange={e => setField("secondPrice", e.target.value)} />
          </div>
          <div>
            <label className="block text-[11px] uppercase tracking-widest text-sage-muted font-bold mb-2">Status</label>
            <select className={inputCls} value={form.status} onChange={e => setField("status", e.target.value)}>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>
          <div>
            <label className="block text-[11px] uppercase tracking-widest text-sage-muted font-bold mb-2">Order</label>
            <input className={inputCls} type="number" step="1" min="0" placeholder="Sort order" value={form.sortOrder} onChange={e => setField("sortOrder", e.target.value)} />
            {errors.sortOrder && <p className="text-error text-[11px] mt-2">{errors.sortOrder}</p>}
          </div>
      </div>
    </Modal>
  );
}
