import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { Product } from '../types';
import { Plus, Search, Trash2, Edit, Check, X, Download, Image as ImageIcon } from 'lucide-react';
import { ImageUploadPicker } from '../components/ImageUploadPicker';

export const AdminProducts: React.FC = () => {
  const { products, addProduct, updateProduct, deleteProduct, bulkDeleteProducts, categories, showToast } = useStore();
  const [search, setSearch] = useState('');
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState('All');
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  // Form state
  const [name, setName] = useState('');
  const [sku, setSku] = useState('');
  const [category, setCategory] = useState(categories[0]?.name || 'Smartphones');
  const [brand, setBrand] = useState('Samsung');
  const [price, setPrice] = useState(1000);
  const [mrp, setMrp] = useState(1500);
  const [stock, setStock] = useState(50);
  const [imageUrls, setImageUrls] = useState<string[]>(['https://picsum.photos/seed/prod/600/600']);
  const [description, setDescription] = useState('');

  const filtered = products.filter(p => {
    if (selectedCategoryFilter !== 'All' && p.category !== selectedCategoryFilter) return false;
    if (search && !p.name.toLowerCase().includes(search.toLowerCase()) && !p.sku.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const handleOpenAdd = () => {
    setEditingProduct(null);
    setName('');
    setSku('SKU-' + Math.floor(1000 + Math.random() * 9000));
    setCategory(categories[0]?.name || 'Smartphones');
    setBrand('Samsung');
    setPrice(1999);
    setMrp(2999);
    setStock(50);
    setImageUrls([
      'https://picsum.photos/seed/' + Math.random() + '/600/600',
      'https://picsum.photos/seed/' + Math.random() + '-2/600/600'
    ]);
    setDescription('High quality product.');
    setIsModalOpen(true);
  };

  const handleOpenEdit = (p: Product) => {
    setEditingProduct(p);
    setName(p.name);
    setSku(p.sku);
    setCategory(p.category);
    setBrand(p.brand);
    setPrice(p.price);
    setMrp(p.mrp);
    setStock(p.stock);
    setImageUrls(p.images && p.images.length > 0 ? [...p.images] : ['https://picsum.photos/seed/prod/600/600']);
    setDescription(p.description);
    setIsModalOpen(true);
  };

  const handleAddImageField = () => {
    setImageUrls(prev => [...prev, 'https://picsum.photos/seed/' + Math.random() + '/600/600']);
  };

  const handleImageChange = (index: number, val: string) => {
    setImageUrls(prev => {
      const copy = [...prev];
      copy[index] = val;
      return copy;
    });
  };

  const handleRemoveImage = (index: number) => {
    if (imageUrls.length <= 1) {
      showToast('Product must have at least 1 image.', 'error');
      return;
    }
    setImageUrls(prev => prev.filter((_, i) => i !== index));
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const discount = Math.round(((mrp - price) / mrp) * 100);
    const validImages = imageUrls.filter(url => url.trim() !== '');
    if (validImages.length === 0) {
      showToast('Please provide at least one valid image.', 'error');
      return;
    }

    if (editingProduct) {
      updateProduct({
        ...editingProduct,
        name,
        sku,
        category,
        brand,
        price,
        mrp,
        discount: discount > 0 ? discount : 0,
        stock,
        images: validImages,
        description
      });
    } else {
      addProduct({
        name,
        slug: name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
        sku,
        category,
        brand,
        price,
        mrp,
        discount: discount > 0 ? discount : 0,
        stock,
        rating: 4.5,
        reviewCount: 1,
        images: validImages,
        description,
        specs: { 'Origin': 'India', 'Warranty': '1 Year' },
        highlights: ['Premium quality', 'Fast shipping'],
        tags: [category.toLowerCase()],
        isFeatured: true,
        isTrending: true,
        isActive: true
      });
    }
    setIsModalOpen(false);
  };

  const handleSelectAll = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.checked) {
      setSelectedIds(filtered.map(p => p.id));
    } else {
      setSelectedIds([]);
    }
  };

  const handleToggleSelect = (id: string) => {
    setSelectedIds(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
  };

  const handleExportCsv = () => {
    const csvContent = "data:text/csv;charset=utf-8,"
      + ["ID,Name,SKU,Category,Brand,Price,MRP,Stock,ImagesCount"].join(",") + "\n"
      + products.map(p => [p.id, `"${p.name}"`, p.sku, p.category, p.brand, p.price, p.mrp, p.stock, p.images.length].join(",")).join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "zevkart_products.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('Products exported to CSV successfully!', 'success');
  };

  return (
    <div className="space-y-6">
      
      {/* Header & Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">Product Catalog Management</h1>
          <p className="text-xs text-slate-500">Add products with multiple image galleries (upload file or paste URL), variants, and stock control.</p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={handleExportCsv}
            className="flex items-center gap-2 px-4 py-2.5 bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-semibold text-xs rounded-xl hover:bg-slate-300 transition-colors"
          >
            <Download className="w-4 h-4" />
            <span>Export CSV</span>
          </button>
          <button
            onClick={handleOpenAdd}
            className="flex items-center gap-2 px-4 py-2.5 bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs rounded-xl shadow-md transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>Add Product</span>
          </button>
        </div>
      </div>

      {/* Search & Filter bar */}
      <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search by product name or SKU..."
            className="w-full pl-10 pr-4 py-2 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl"
          />
        </div>

        <select
          value={selectedCategoryFilter}
          onChange={e => setSelectedCategoryFilter(e.target.value)}
          className="text-xs font-semibold px-4 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl"
        >
          <option value="All">All Categories</option>
          {categories.map(c => (
            <option key={c.id} value={c.name}>{c.name}</option>
          ))}
        </select>

        {selectedIds.length > 0 && (
          <button
            onClick={() => {
              bulkDeleteProducts(selectedIds);
              setSelectedIds([]);
            }}
            className="flex items-center gap-1 px-4 py-2 bg-rose-600 text-white text-xs font-bold rounded-xl"
          >
            <Trash2 className="w-4 h-4" />
            <span>Delete Selected ({selectedIds.length})</span>
          </button>
        )}
      </div>

      {/* Products Table */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-800 text-slate-500">
                <th className="p-4 w-10">
                  <input
                    type="checkbox"
                    checked={selectedIds.length === filtered.length && filtered.length > 0}
                    onChange={handleSelectAll}
                    className="text-sky-600 rounded"
                  />
                </th>
                <th className="p-4 font-semibold">Product</th>
                <th className="p-4 font-semibold">Category</th>
                <th className="p-4 font-semibold">Brand</th>
                <th className="p-4 font-semibold">Price</th>
                <th className="p-4 font-semibold">Images</th>
                <th className="p-4 font-semibold">Stock</th>
                <th className="p-4 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {filtered.map(p => (
                <tr key={p.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/40">
                  <td className="p-4">
                    <input
                      type="checkbox"
                      checked={selectedIds.includes(p.id)}
                      onChange={() => handleToggleSelect(p.id)}
                      className="text-sky-600 rounded"
                    />
                  </td>
                  <td className="p-4 flex items-center gap-3">
                    <img src={p.images[0]} alt="" className="w-10 h-10 object-cover rounded-lg bg-slate-100 shrink-0" />
                    <div>
                      <p className="font-bold text-slate-900 dark:text-white">{p.name}</p>
                      <p className="text-[10px] text-slate-400 font-mono">{p.sku}</p>
                    </div>
                  </td>
                  <td className="p-4 text-slate-600 dark:text-slate-400">{p.category}</td>
                  <td className="p-4 text-slate-600 dark:text-slate-400">{p.brand}</td>
                  <td className="p-4 font-bold text-slate-900 dark:text-white">₹{p.price.toLocaleString('en-IN')}</td>
                  <td className="p-4">
                    <span className="px-2 py-0.5 rounded text-[10px] bg-sky-100 text-sky-800 font-bold">
                      {p.images.length} images
                    </span>
                  </td>
                  <td className="p-4">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${p.stock < 15 ? 'bg-rose-100 text-rose-800' : 'bg-emerald-100 text-emerald-800'}`}>
                      {p.stock} in stock
                    </span>
                  </td>
                  <td className="p-4 text-right space-x-2">
                    <button onClick={() => handleOpenEdit(p)} className="p-1.5 text-slate-400 hover:text-sky-600">
                      <Edit className="w-4 h-4" />
                    </button>
                    <button onClick={() => deleteProduct(p.id)} className="p-1.5 text-slate-400 hover:text-rose-600">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Modal with File Upload Support */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl max-w-xl w-full space-y-6 shadow-2xl overflow-y-auto max-h-[90vh]">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                {editingProduct ? 'Edit Product & Gallery' : 'Add New Product with Image Upload'}
              </h3>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold mb-1">Product Name</label>
                <input type="text" required value={name} onChange={e => setName(e.target.value)} className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border rounded-xl" />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold mb-1">SKU</label>
                  <input type="text" required value={sku} onChange={e => setSku(e.target.value)} className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border rounded-xl" />
                </div>
                <div>
                  <label className="block font-semibold mb-1">Brand</label>
                  <input type="text" required value={brand} onChange={e => setBrand(e.target.value)} className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border rounded-xl" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold mb-1">Category</label>
                  <select value={category} onChange={e => setCategory(e.target.value)} className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border rounded-xl">
                    {categories.map(c => (
                      <option key={c.id} value={c.name}>{c.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block font-semibold mb-1">Stock Quantity</label>
                  <input type="number" required value={stock} onChange={e => setStock(Number(e.target.value))} className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border rounded-xl" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold mb-1">Price (₹)</label>
                  <input type="number" required value={price} onChange={e => setPrice(Number(e.target.value))} className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border rounded-xl" />
                </div>
                <div>
                  <label className="block font-semibold mb-1">MRP (₹)</label>
                  <input type="number" required value={mrp} onChange={e => setMrp(Number(e.target.value))} className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border rounded-xl" />
                </div>
              </div>

              {/* Multiple Product Images Section with File Upload */}
              <div className="space-y-3 pt-2 border-t border-slate-100 dark:border-slate-800">
                <div className="flex items-center justify-between">
                  <label className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                    <ImageIcon className="w-4 h-4 text-sky-600" />
                    <span>Product Images ({imageUrls.length}) - Upload from File or URL</span>
                  </label>
                  <button
                    type="button"
                    onClick={handleAddImageField}
                    className="px-3 py-1.5 bg-sky-50 dark:bg-sky-950/50 text-sky-600 dark:text-sky-300 font-bold text-[11px] rounded-lg hover:bg-sky-100"
                  >
                    + Add Another Image
                  </button>
                </div>

                <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
                  {imageUrls.map((url, index) => (
                    <div key={index} className="flex items-start gap-2 bg-slate-50 dark:bg-slate-800/50 p-3 rounded-2xl border border-slate-200 dark:border-slate-700">
                      <div className="flex-1">
                        <ImageUploadPicker
                          value={url}
                          onChange={(val) => handleImageChange(index, val)}
                          label={`Image #${index + 1}`}
                          placeholder="Upload from device file or paste URL"
                        />
                      </div>
                      {imageUrls.length > 1 && (
                        <button
                          type="button"
                          onClick={() => handleRemoveImage(index)}
                          className="p-2 text-slate-400 hover:text-rose-600 rounded-lg hover:bg-rose-50 mt-5"
                          title="Remove Image"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <label className="block font-semibold mb-1">Description</label>
                <textarea rows={3} value={description} onChange={e => setDescription(e.target.value)} className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border rounded-xl" />
              </div>

              <div className="flex justify-end gap-2 pt-4">
                <button type="submit" className="px-6 py-2.5 bg-sky-600 text-white font-bold rounded-xl shadow-md">
                  {editingProduct ? 'Update Product' : 'Save Product'}
                </button>
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2.5 bg-slate-200 font-bold rounded-xl">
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
