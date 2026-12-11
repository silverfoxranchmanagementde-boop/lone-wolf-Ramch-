import React, { useState } from 'react';
import { GALLERY_PHOTOS } from '../data/galleryData';
import { GalleryPhoto } from '../types/cowboy';

export const DownloadableGallery: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activePhoto, setActivePhoto] = useState<GalleryPhoto | null>(null);
  const [withWatermark, setWithWatermark] = useState<boolean>(true);
  const [downloadingId, setDownloadingId] = useState<string | null>(null);

  const categories = [
    { id: 'all', label: 'All Pictures' },
    { id: 'brothers', label: 'The 7 Brothers' },
    { id: 'horses', label: 'Horses & Corrals' },
    { id: 'cabin', label: 'Cabin & Bunkhouse' },
    { id: 'ranch', label: 'Phoenix Ranch Grounds' },
    { id: 'lifestyle', label: 'Western Lifestyle' },
  ];

  const filteredPhotos = selectedCategory === 'all'
    ? GALLERY_PHOTOS
    : GALLERY_PHOTOS.filter(p => p.category === selectedCategory);

  // Direct High-Res Download (with optional official ranch branding stamp via HTML5 Canvas)
  const handleDownload = async (photo: GalleryPhoto, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setDownloadingId(photo.id);

    try {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.src = photo.src;

      await new Promise((resolve, reject) => {
        img.onload = resolve;
        img.onerror = reject;
      });

      const canvas = document.createElement('canvas');
      canvas.width = img.naturalWidth || 1920;
      canvas.height = img.naturalHeight || 1080;
      const ctx = canvas.getContext('2d');

      if (ctx) {
        // Draw the image
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

        // If branded stamp selected, draw official ranch watermark badge
        if (withWatermark) {
          const badgeWidth = Math.max(340, canvas.width * 0.22);
          const badgeHeight = 70;
          const padding = 36;
          const x = canvas.width - badgeWidth - padding;
          const y = canvas.height - badgeHeight - padding;

          ctx.fillStyle = 'rgba(18, 12, 8, 0.85)';
          ctx.strokeStyle = '#d97706';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.roundRect(x, y, badgeWidth, badgeHeight, 8);
          ctx.fill();
          ctx.stroke();

          ctx.fillStyle = '#fffaf0';
          ctx.font = 'bold 18px "Cinzel", Georgia, serif';
          ctx.fillText('LONE WOLF WESTERN RANCH', x + 18, y + 30);

          ctx.fillStyle = '#d97706';
          ctx.font = '12px "Outfit", sans-serif';
          ctx.fillText('PHOENIX, ARIZONA · OFFICIAL ARCHIVE', x + 18, y + 52);
        }

        const dataUrl = canvas.toDataURL('image/jpeg', 0.95);
        const link = document.createElement('a');
        link.download = `${photo.id}-lonewolf-ranch-phoenix.jpg`;
        link.href = dataUrl;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      }
    } catch {
      // Direct fallback
      const link = document.createElement('a');
      link.href = photo.src;
      link.download = `${photo.id}-lonewolf-ranch-phoenix.jpg`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } finally {
      setDownloadingId(null);
    }
  };

  return (
    <section id="gallery" className="w-full py-20 bg-[#0d0906] text-[#f5eedf] border-b border-[#331f13]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="flex items-center justify-center gap-2 text-xs md:text-sm font-medium text-[#d97706] mb-3 tracking-widest uppercase">
            <span>High-Resolution Ranch Archives</span>
            <span aria-hidden="true" className="text-[#8c6b4e]">·</span>
            <span>Downloadable Pictures</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight western-header text-[#fffaf0] mb-4 [text-wrap:balance]">
            Lone Wolf Cowboy Photo Gallery
          </h2>
          <p className="text-base md:text-lg text-[#bfad97] font-light leading-relaxed">
            Download full-resolution pictures of the brothers, their champion horses, the rustic log cabin, and breathtaking Phoenix desert sunsets directly to your device.
          </p>

          {/* Watermark Preference Toggle */}
          <div className="mt-6 inline-flex items-center gap-2 bg-[#1b120c] border border-[#3e2718] px-4 py-2 rounded-lg text-xs text-[#c4b5a2]">
            <input
              type="checkbox"
              id="watermark-toggle"
              checked={withWatermark}
              onChange={(e) => setWithWatermark(e.target.checked)}
              className="accent-[#d97706] cursor-pointer"
            />
            <label htmlFor="watermark-toggle" className="cursor-pointer select-none">
              Include Official <span className="text-[#d97706] font-semibold">Lone Wolf Ranch, Phoenix AZ</span> Brand Stamp on downloads
            </label>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex items-center justify-center gap-2 overflow-x-auto pb-4 mb-12 scrollbar-none">
          <div className="inline-flex items-center gap-1.5 p-1.5 bg-[#17100b] border border-[#352013] rounded-lg">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 text-xs md:text-sm font-medium rounded transition-all whitespace-nowrap shrink-0 ${
                  selectedCategory === cat.id
                    ? 'bg-[#d97706] text-[#140b05] font-semibold shadow'
                    : 'text-[#c4b5a2] hover:text-[#f5eedf] hover:bg-[#28180e]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Photo Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPhotos.map((photo) => (
            <div
              key={photo.id}
              onClick={() => setActivePhoto(photo)}
              className="group cursor-pointer bg-[#160f0a] border border-[#382417] hover:border-[#d97706] rounded-xl overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-black/70 flex flex-col justify-between"
            >
              {/* Photo Image Frame */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#24170f]">
                <img
                  src={photo.src}
                  alt={photo.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />

                {/* Location Badge */}
                <div className="absolute top-3 left-3 bg-[#120a06]/85 backdrop-blur-sm border border-[#4d301c] px-2.5 py-1 rounded text-[11px] text-[#d97706]">
                  {photo.location}
                </div>

                {/* 1-Click Download Overlay Button */}
                <div className="absolute bottom-3 right-3 opacity-90 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={(e) => handleDownload(photo, e)}
                    disabled={downloadingId === photo.id}
                    className="px-3 py-1.5 text-xs font-semibold bg-[#d97706] text-[#140a04] hover:bg-amber-400 rounded shadow-md transition-colors flex items-center gap-1.5"
                  >
                    <span>↓</span>
                    <span>{downloadingId === photo.id ? 'Saving...' : 'Download'}</span>
                  </button>
                </div>
              </div>

              {/* Photo Information Body */}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-base font-bold western-header text-[#fffaf0] mb-2 group-hover:text-[#d97706] transition-colors leading-snug">
                    {photo.title}
                  </h3>
                  <p className="text-xs text-[#b8a692] font-light leading-relaxed line-clamp-3 mb-4">
                    {photo.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#2a1a10] flex items-center justify-between text-[11px] text-[#8f7a68]">
                  <span>{photo.dateTaken}</span>
                  <span className="text-[#d97706] group-hover:underline">
                    View Fullscreen ↗
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      {activePhoto && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md"
          onClick={() => setActivePhoto(null)}
        >
          <div
            className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[#17100b] border border-[#523320] rounded-2xl p-6 text-[#f5eedf] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setActivePhoto(null)}
              className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#26170e] text-[#f5eedf] hover:bg-[#3d2417] flex items-center justify-center text-sm font-bold border border-[#4d2f1b] transition-colors"
            >
              ✕
            </button>

            {/* High-res Photo Preview */}
            <div className="w-full aspect-[16/10] rounded-xl overflow-hidden bg-[#24170f] mb-6 border border-[#3e2718]">
              <img
                src={activePhoto.src}
                alt={activePhoto.title}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-4 pb-4 border-b border-[#352013]">
              <div>
                <span className="text-xs uppercase tracking-widest text-[#d97706] font-medium block">
                  {activePhoto.location} · {activePhoto.dateTaken}
                </span>
                <h3 className="text-2xl font-bold western-header text-[#fffaf0]">
                  {activePhoto.title}
                </h3>
              </div>

              <button
                onClick={() => handleDownload(activePhoto)}
                disabled={downloadingId === activePhoto.id}
                className="px-5 py-2.5 text-xs md:text-sm font-bold bg-gradient-to-r from-[#d97706] to-[#b45309] text-[#140b05] rounded-lg shadow hover:from-amber-400 hover:to-amber-500 transition-all whitespace-nowrap shrink-0 western-header"
              >
                {downloadingId === activePhoto.id ? 'Processing High-Res File...' : 'Download Picture (Full HD)'}
              </button>
            </div>

            <p className="text-sm text-[#cbbdb0] font-light leading-relaxed">
              {activePhoto.description}
            </p>
          </div>
        </div>
      )}
    </section>
  );
};
