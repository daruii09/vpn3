const fs = require('fs');
const path = require('path');

const tabbarDir = path.join(__dirname, '../static/tabbar');

if (!fs.existsSync(tabbarDir)) {
  fs.mkdirSync(tabbarDir, { recursive: true });
}

const createPNG = (width, height, r, g, b, a = 255) => {
  const signature = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
  
  const crc32 = (buf) => {
    let crc = 0xffffffff;
    const table = [];
    for (let n = 0; n < 256; n++) {
      let c = n;
      for (let k = 0; k < 8; k++) {
        c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
      }
      table[n] = c;
    }
    for (let i = 0; i < buf.length; i++) {
      crc = table[(crc ^ buf[i]) & 0xff] ^ (crc >>> 8);
    }
    return (crc ^ 0xffffffff) >>> 0;
  };

  const chunk = (type, data) => {
    const len = Buffer.alloc(4);
    len.writeUInt32BE(data.length, 0);
    const typeBuf = Buffer.from(type);
    const crcBuf = Buffer.alloc(4);
    crcBuf.writeUInt32BE(crc32(Buffer.concat([typeBuf, data])), 0);
    return Buffer.concat([len, typeBuf, data, crcBuf]);
  };

  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8;
  ihdr[9] = 6;
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;

  const rawData = [];
  for (let y = 0; y < height; y++) {
    rawData.push(0);
    for (let x = 0; x < width; x++) {
      const cx = x - width / 2;
      const cy = y - height / 2;
      const dist = Math.sqrt(cx * cx + cy * cy);
      const radius = Math.min(width, height) / 2 - 2;
      if (dist <= radius) {
        rawData.push(r, g, b, a);
      } else {
        rawData.push(0, 0, 0, 0);
      }
    }
  }

  const { deflateSync } = require('zlib');
  const compressed = deflateSync(Buffer.from(rawData));

  const iend = Buffer.alloc(0);

  return Buffer.concat([
    signature,
    chunk('IHDR', ihdr),
    chunk('IDAT', compressed),
    chunk('IEND', iend)
  ]);
};

const icons = [
  { name: 'home.png', color: [153, 153, 153] },
  { name: 'home-active.png', color: [7, 193, 96] },
  { name: 'order.png', color: [153, 153, 153] },
  { name: 'order-active.png', color: [7, 193, 96] },
  { name: 'publish.png', color: [153, 153, 153] },
  { name: 'publish-active.png', color: [7, 193, 96] },
  { name: 'message.png', color: [153, 153, 153] },
  { name: 'message-active.png', color: [7, 193, 96] },
  { name: 'mine.png', color: [153, 153, 153] },
  { name: 'mine-active.png', color: [7, 193, 96] }
];

icons.forEach(icon => {
  const png = createPNG(48, 48, icon.color[0], icon.color[1], icon.color[2]);
  fs.writeFileSync(path.join(tabbarDir, icon.name), png);
  console.log(`Generated: ${icon.name}`);
});

console.log('All tabbar icons generated successfully!');
