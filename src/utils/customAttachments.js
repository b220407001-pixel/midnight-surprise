const store = new Map();

export function compressImageFile(file, maxWidth = 1000, quality = 0.75) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Invalid image file'));
      img.onload = () => {
        const scale = Math.min(1, maxWidth / img.width);
        const width = Math.round(img.width * scale);
        const height = Math.round(img.height * scale);
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);
        const dataUrl = canvas.toDataURL('image/jpeg', quality);
        const base64 = dataUrl.split(',')[1] || '';
        resolve({
          name: file.name.replace(/\.[^.]+$/, '.jpg'),
          mimeType: 'image/jpeg',
          base64,
          preview: dataUrl,
        });
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

export function saveItemCustomization(productId, data) {
  if (!productId) return;
  const hasContent =
    (data.types && data.types.length > 0) ||
    (data.note && data.note.trim().length > 0) ||
    (data.photos && data.photos.length > 0);
  if (hasContent) {
    store.set(String(productId), data);
  } else {
    store.delete(String(productId));
  }
}

export function getItemCustomization(productId) {
  return store.get(String(productId)) || null;
}

export function getAllCustomizations() {
  return Array.from(store.values());
}

export function clearCustomizations() {
  store.clear();
}