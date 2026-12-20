import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { Category, Brand } from '../types';
import { Grid, Plus, Trash2, Edit, X } from 'lucide-react';
import { ImageUploadPicker } from '../components/ImageUploadPicker';

export const AdminCategories: React.FC = () => {
  const { categories, brands, addCategory, updateCategory, deleteCategory, showToast } = useStore();

  const [activeTab, setActiveTab] = useState<'categories' | 'brands'>('categories');

  // Category Modal state
  const [isCatModalOpen, setIsCatModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [catName, setCatName] = useState('');
  const [catIcon, setCatIcon] = useState('');
  const [catSub, setCatSub] = useState('');

  const handleOpenAddCat = () => {
    setEditingCategory(null);
    setCatName('');
    setCatIcon('https://picsum.photos/seed/cat/200/200');
    setCatSub('Gadgets, Accessories');
    setIsCatModalOpen(true);
  };

  const handleOpenEditCat = (c: Category) => {
    setEditingCategory(c);
    setCatName(c.name);
    setCatIcon(c.iconUrl || c.image || '');
    setCatSub(c.subcategories.join(', '));
    setIsCatModalOpen(true);
  };

  const handleSaveCat = (e: React.FormEvent) => {
    e.preventDefault();
    if (!catName) return;
    const subcats = catSub.split(',').map(s => s.trim()).filter(Boolean);
    const slug = catName.toLowerCase().replace(/[^a-z0-9]+/g, '-');

    if (editingCategory) {
      updateCategory({
        ...editingCategory,
        name: catName,
        slug,
        iconUrl: catIcon,
        subcategories: subcats
      });
    } else {
      addCategory({
        name: catName,
        slug,
        iconUrl: catIcon,
        subcategories: subcats,
        displayOrder: categories.length + 1
      });
    }
    setIsCatModalOpen(false);
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">Categories & Brands Management</h1>
          <p className="text-xs text-slate-500">Add, edit, or delete store categories with direct file upload and brand partnerships.</p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setActiveTab('categories')}
            className={`px-4 py-2 text-xs font-bold rounded-xl transition-colors ${activeTab === 'categories' ? 'bg-sky-600 text-white shadow-md' : 'bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300'}`}
          >
            Categories ({categories.length})
          </button>
          <button
            onClick={() => setActiveTab('brands')}
            className={`px-4 py-2 text-xs font-bold rounded-xl transition-colors ${activeTab === 'brands' ? 'bg-sky-600 text-white shadow-md' : 'bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300'}`}
          >
            Brands ({brands.length})
          </button>
          {activeTab === 'categories' && (
            <button
              onClick={handleOpenAddCat}
              className="flex items-center gap-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-md transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span>Add Category</span>
            </button>
          )}
        </div>
      </div>

      {/* Content */}
      {activeTab === 'categories' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map(c => (
            <div key={c.id} className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4 flex flex-col justify-between">
              <div className="flex items-center gap-4">
                <img src={c.iconUrl || c.image || 'https://picsum.photos/seed/cat/200/200'} alt="" className="w-14 h-14 object-cover rounded-2xl bg-slate-100 shadow-inner" />
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-slate-900 dark:text-white text-base truncate">{c.name}</h3>
                  <p className="text-[11px] text-slate-400 truncate">{c.subcategories.join(', ')}</p>
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100 dark:border-slate-800">
                <button
                  onClick={() => handleOpenEditCat(c)}
                  className="flex items-center gap-1 px-3 py-1.5 bg-sky-50 dark:bg-sky-950/50 text-sky-600 dark:text-sky-300 font-bold text-xs rounded-xl hover:bg-sky-100"
                >
                  <Edit className="w-3.5 h-3.5" />
                  <span>Edit</span>
                </button>
                <button
                  onClick={() => deleteCategory(c.id)}
                  className="flex items-center gap-1 px-3 py-1.5 bg-rose-50 dark:bg-rose-950/50 text-rose-600 dark:text-rose-300 font-bold text-xs rounded-xl hover:bg-rose-100"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Delete</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {brands.map(b => (
            <div key={b.id} className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
              <img src={b.bannerUrl} alt="" className="w-full h-24 object-cover rounded-2xl" />
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-slate-900 dark:text-white text-base">{b.name}</h3>
                  <p className="text-xs text-sky-600 font-bold">{b.discountText}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add / Edit Category Modal with File Upload */}
      {isCatModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl max-w-md w-full space-y-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                {editingCategory ? 'Edit Category' : 'Add New Category'}
              </h3>
              <button onClick={() => setIsCatModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveCat} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold mb-1">Category Name</label>
                <input
                  type="text"
                  required
                  value={catName}
                  onChange={e => setCatName(e.target.value)}
                  placeholder="e.g. Laptops & Tablets"
                  className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border rounded-xl"
                />
              </div>

              <div>
                <ImageUploadPicker
                  value={catIcon}
                  onChange={setCatIcon}
                  label="Category Icon / Image"
                  placeholder="Upload file from device or enter image URL"
                />
              </div>

              <div>
                <label className="block font-semibold mb-1">Subcategories (comma separated)</label>
                <input
                  type="text"
                  value={catSub}
                  onChange={e => setCatSub(e.target.value)}
                  placeholder="Gaming Laptops, Ultrabooks, MacBooks"
                  className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border rounded-xl"
                />
              </div>

              <div className="flex justify-end gap-2 pt-4">
                <button type="submit" className="px-6 py-2.5 bg-sky-600 text-white font-bold rounded-xl shadow-md">
                  {editingCategory ? 'Update Category' : 'Save Category'}
                </button>
                <button type="button" onClick={() => setIsCatModalOpen(false)} className="px-4 py-2.5 bg-slate-200 font-bold rounded-xl">
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
