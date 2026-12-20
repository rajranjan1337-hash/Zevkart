import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { Image as ImageIcon, Plus, Edit2, Trash2 } from 'lucide-react';
import { HeroSlide } from '../types';
import { ImageUploadPicker } from '../components/ImageUploadPicker';

export const AdminBanners: React.FC = () => {
  const { heroSlides, settings, updateSettings, addHeroSlide, updateHeroSlide, deleteHeroSlide } = useStore();
  const [announcement, setAnnouncement] = useState(settings.announcementText);

  // New slide form state
  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [badge, setBadge] = useState('SPECIAL OFFER');
  const [image, setImage] = useState('');
  const [link, setLink] = useState('/');
  const [buttonText, setButtonText] = useState('Shop Now');
  const [bgColor, setBgColor] = useState('from-sky-900 to-indigo-900');

  // Editing slide state
  const [editingSlide, setEditingSlide] = useState<HeroSlide | null>(null);

  const handleSaveAnnouncement = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettings({ announcementText: announcement });
  };

  const handleCreateSlide = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !image) return;
    addHeroSlide({
      title,
      subtitle,
      badge,
      image,
      link,
      buttonText,
      bgColor
    });
    setTitle('');
    setSubtitle('');
    setImage('');
  };

  const handleUpdateSlide = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingSlide) return;
    updateHeroSlide(editingSlide);
    setEditingSlide(null);
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">Banners & CMS Management</h1>
        <p className="text-xs text-slate-500">Upload banner images directly from file or URL, edit slides, and manage announcement text.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: Announcement & Add Banner Form */}
        <div className="space-y-8 lg:col-span-1">
          {/* Announcement Bar CMS */}
          <form onSubmit={handleSaveAnnouncement} className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">Announcement Bar Text</h3>
            <textarea
              rows={3}
              value={announcement}
              onChange={e => setAnnouncement(e.target.value)}
              className="w-full p-3 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl"
            />
            <button type="submit" className="w-full py-2.5 bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs rounded-xl shadow-md transition-colors">
              Update Announcement
            </button>
          </form>

          {/* Add New Banner Form */}
          <form onSubmit={handleCreateSlide} className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Plus className="w-4 h-4 text-sky-500" />
              Add New Hero Banner
            </h3>
            <div>
              <label className="block text-xs font-semibold mb-1">Banner Title</label>
              <input
                type="text"
                required
                placeholder="Mega Electronics Sale"
                value={title}
                onChange={e => setTitle(e.target.value)}
                className="w-full p-2.5 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Subtitle</label>
              <input
                type="text"
                placeholder="Up to 70% Off on Smartphones & Laptops"
                value={subtitle}
                onChange={e => setSubtitle(e.target.value)}
                className="w-full p-2.5 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Badge Text</label>
              <input
                type="text"
                placeholder="LIMITED TIME"
                value={badge}
                onChange={e => setBadge(e.target.value)}
                className="w-full p-2.5 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl"
              />
            </div>
            <div>
              <ImageUploadPicker
                value={image}
                onChange={setImage}
                label="Banner Image"
                placeholder="Upload from device file or paste URL"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Button Text</label>
              <input
                type="text"
                placeholder="Shop Now"
                value={buttonText}
                onChange={e => setButtonText(e.target.value)}
                className="w-full p-2.5 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl"
              />
            </div>
            <button type="submit" className="w-full py-2.5 bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs rounded-xl shadow-md transition-colors">
              Create Banner
            </button>
          </form>
        </div>

        {/* Right Column: Hero Slides List */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <ImageIcon className="w-4 h-4 text-sky-500" />
            Active Hero Banners ({heroSlides.length})
          </h3>
          <div className="space-y-4">
            {heroSlides.map(slide => (
              <div key={slide.id} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 flex flex-col sm:flex-row items-start sm:items-center gap-4 text-xs border border-slate-100 dark:border-slate-800">
                <img src={slide.image} alt="" className="w-24 h-14 object-cover rounded-xl shadow-xs" />
                <div className="flex-1 min-w-0 space-y-1">
                  <span className="px-2 py-0.5 bg-sky-100 text-sky-800 dark:bg-sky-900/30 dark:text-sky-400 font-bold rounded-md text-[10px]">{slide.badge}</span>
                  <p className="font-bold text-slate-900 dark:text-white text-sm truncate">{slide.title}</p>
                  <p className="text-slate-500 dark:text-slate-400 truncate">{slide.subtitle}</p>
                </div>
                <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
                  <button
                    onClick={() => setEditingSlide(slide)}
                    className="p-2 bg-sky-100 dark:bg-sky-900/30 text-sky-600 dark:text-sky-400 rounded-xl hover:bg-sky-200 transition-colors"
                    title="Edit Banner"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => {
                      if (confirm(`Are you sure you want to delete banner "${slide.title}"?`)) {
                        deleteHeroSlide(slide.id);
                      }
                    }}
                    className="p-2 bg-rose-100 dark:bg-rose-900/30 text-rose-600 dark:text-rose-400 rounded-xl hover:bg-rose-200 transition-colors"
                    title="Delete Banner"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
            {heroSlides.length === 0 && (
              <p className="text-center py-12 text-slate-400 text-xs">No hero banners created yet.</p>
            )}
          </div>
        </div>

      </div>

      {/* Edit Banner Modal with File Upload */}
      {editingSlide && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 w-full max-w-md rounded-3xl border border-slate-200 dark:border-slate-800 p-6 shadow-2xl space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">Edit Hero Banner</h3>
              <button
                onClick={() => setEditingSlide(null)}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 font-bold"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleUpdateSlide} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold mb-1">Banner Title</label>
                <input
                  type="text"
                  required
                  value={editingSlide.title}
                  onChange={e => setEditingSlide({ ...editingSlide, title: e.target.value })}
                  className="w-full p-2.5 text-xs bg-slate-50 dark:bg-slate-800 border rounded-xl"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Subtitle</label>
                <input
                  type="text"
                  value={editingSlide.subtitle}
                  onChange={e => setEditingSlide({ ...editingSlide, subtitle: e.target.value })}
                  className="w-full p-2.5 text-xs bg-slate-50 dark:bg-slate-800 border rounded-xl"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Badge</label>
                <input
                  type="text"
                  value={editingSlide.badge}
                  onChange={e => setEditingSlide({ ...editingSlide, badge: e.target.value })}
                  className="w-full p-2.5 text-xs bg-slate-50 dark:bg-slate-800 border rounded-xl"
                />
              </div>
              <div>
                <ImageUploadPicker
                  value={editingSlide.image}
                  onChange={val => setEditingSlide({ ...editingSlide, image: val })}
                  label="Banner Image"
                  placeholder="Upload from device file or paste URL"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Button Text</label>
                <input
                  type="text"
                  value={editingSlide.buttonText}
                  onChange={e => setEditingSlide({ ...editingSlide, buttonText: e.target.value })}
                  className="w-full p-2.5 text-xs bg-slate-50 dark:bg-slate-800 border rounded-xl"
                />
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setEditingSlide(null)}
                  className="flex-1 py-2.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 font-bold text-xs rounded-xl transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs rounded-xl shadow-md transition-colors"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
