const fs = require('fs');
const path = require('path');

const galleryDir = path.join(__dirname, 'clientside', 'public', 'gallery');
const listFile = path.join(__dirname, 'clientside', 'src', 'components', 'galleryList.js');

// Function to sync
function syncGallery() {
  if (!fs.existsSync(galleryDir)) {
    console.log("Gallery directory not found.");
    return;
  }

  const files = fs.readdirSync(galleryDir);
  const images = files.filter(f => /\.(jpg|jpeg|png|gif|webp)$/i.test(f));

  // Load existing list to preserve titles/private status if possible
  let existingList = [];
  try {
    const content = fs.readFileSync(listFile, 'utf8');
    const match = content.match(/export const galleryList = (\[[\s\S]*?\]);/);
    if (match) {
      // Very rough evaluation, use with caution or regex
      // For simplicity, we'll just regenerate or try to map
    }
  } catch (e) {}

  const newList = images.map((f, i) => {
    const name = f.split('.')[0].replace(/[-_]/g, ' ');
    return {
      id: `img-${i}`,
      title: name.toUpperCase(),
      src: `gallery/${f}`,
      isPrivate: f.startsWith('private_'),
      category: f.startsWith('cert_') ? 'Certificates' : 'General',
      date: new Date().toISOString().split('T')[0]
    };
  });

  const output = `export const galleryList = ${JSON.stringify(newList, null, 2)};\n`;
  fs.writeFileSync(listFile, output);
  console.log(`Synced ${newList.length} images to galleryList.js`);
}

syncGallery();
