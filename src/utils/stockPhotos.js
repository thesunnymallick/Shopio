// Free stock photos for products whose 2023 photo is gone from Firebase Storage.
// They show a similar item, not the exact product. The key is the number in the
// old photo's file name, so uploading a new photo for a product replaces these.
const STOCK_PHOTOS = {
  1680094018363: "dress-1", // H&M Women's Cotton Dress Material
  1680079867584: "dress-2", // H&M Girls' Midi Dress description
  1680096563905: "earbuds-1", // Sony WF-1000XM4 Industry Leading Active Noise
  1680029103238: "headphones-1", // Mi XIAOMI Superbass On-Ear Wireless Headphone
  1680028435248: "headphones-2", // SONY ZX110A Wired without Mic Headset
  1680029307606: "headphones-3", // APPLE Airpods Max Bluetooth Headset
  1680028682686: "headphones-4", // SONY WH-CH510  Bluetooth Headset
  1680080843250: "headphones-5", // Sennheiser Wired Over Ear Headphones
  1680029795401: "headphones-6", // SONY WH-XB910N Bluetooth Headset description
  1680020211894: "hoodie-1", // Black Hoodie
  1680027086815: "iphone-1", // Apple iPhone 12 (64GB) - White
  1680028020718: "iphone-2", // Apple iPhone 11 pro (64GB)
  1680027275252: "iphone-3", // Apple iPhone 12 (64GB) - Blue
  1680027636378: "iphone-4", // Apple iPhone 11 (128GB) - Blue
  1680026845831: "iphone-5", // Apple iPhone 11(128GB) - White
  1678432936225: "jacket-1", // Black Jacket
  1680024016898: "laptop-1", // Lenovo IdeaPad S150
  1680091621619: "laptop-2", // Dell New Inspiron 3511 Laptop
  1680089977226: "laptop-2", // Lenovo IdeaPad Slim 5 12th Gen
  1680022303704: "laptop-3", // Hp Pavilion X360
  1680090811527: "laptop-4", // HP 14s, 11th Gen Intel Core i3-1115G4
  1680088213825: "laptop-5", // Dell New G15-5515 Gaming Laptop,
  1680091040992: "laptop-6", // HP 250 G8 Commercial Laptop
  1680089146381: "laptop-6", // Dell Vostro 3420 Laptop,
  1680089757529: "laptop-7", // Lenovo IdeaPad Gaming 3
  1680089233439: "laptop-8", // Dell New G15-5515 Gaming Laptop
  1680090595908: "laptop-9", // HP Victus 12th Gen Intel Core i5
  1680089883374: "laptop-10", // Lenovo V15 AMD Ryzen 5
  1680090708502: "laptop-10", // HP 15s,11th Gen Intel Core i3
  1680090138466: "laptop-11", // Lenovo V15 Intel Celeron
  1680091448934: "laptop-11", // Dell Inspiron 7420 2in1 Laptop
  1680091521615: "laptop-12", // Dell 2in1 Inspiron 7420 Laptop -12th Gen Intel Core i3
  1680090476548: "laptop-13", // HP 15s, 12th Gen Intel Core
  1680089424375: "laptop-13", // Lenovo IdeaPad Slim 1 AMD Ryzen 3
  1680090252696: "laptop-14", // Lenovo E41-55 Laptop
  1680024840110: "laptop-15", // HP Pavilion Aero AMD Ryzen 5
  1680024688058: "laptop-15", // Dell Inspiron 3525 Laptop
  1680091357084: "laptop-16", // Dell 15 2021 Intel i3-1005G1 Laptop
  1680019563943: "phone-1", // Xioomi 5
  1680096023160: "phone-2", // Samsung Galaxy S22 Ultra 5G
  1680019747950: "phone-3", // Samsung Galaxy A13
  1680019379951: "phone-4", // Sony A33 Plus
  1680093287328: "shirt-1", // ZARA
  1680093854614: "shirt-2", // H&M Fashion Men's Casual Regular Fit
  1679833484373: "shirt-3", // Red Shirt
  1678278411268: "shirt-3", // Red Shirt Edited
  1680093005579: "shirt-4", // ZARA  Printed Stitched Half Sleeve Shirt
  1680093108613: "shirt-5", // H&M Digital Printed Half Sleeve Shirt
  1680020388305: "shoes-1", // Adidas Original
  1680030161235: "shoes-2", // Adidas Men's Drogo M Running Shoes
  1680094150626: "shoes-3", // Adidas Mens Runmagica M Running Shoes
  1680095491700: "shoes-4", // Adidas Mens  M Running Shoe
  1680079469794: "skirt-1", // Pink Printed Flared Skirt
  1680079134246: "sneakers-1", // adidas Men's Hoops 2.0
  1680080623575: "speaker-1", // Bose SoundLink  Bluetooth Speaker
  1680080027414: "speaker-shelf-1", // Bose SoundLink Flex Bluetooth Portable Speaker
  1680022740133: "speaker-wood-1", // Sennheiser Powerful XBOOM Home Theatre
  1680081010787: "speaker-wood-2", // Sony MHC-V43D Wireless Bluetooth Party Speaker
  1680020452687: "sweatshirt-1", // Red Sweat Shirt
  1678535355220: "t-shirt-1", // Red -Tshirt
  1680092023888: "t-shirt-2", // T-SHIRT WITH PRINTED PATCH
  1678293696553: "t-shirt-3", // Black T-Shirt
  1679825606628: "t-shirt-4", // Yellow T-Shirt
  1678435369088: "t-shirt-5", // Scott International Men's Regular Fit T-Shirt
  1680092110462: "top-1", // Zara Women's Regular Fit Top
  1680092358980: "top-2", // Zara Tops for Women
  1680093543459: "top-3", // ZARA Women's Linen Rayon
  1680092748397: "top-4", // H&M Women's Plain Lycra
  1680021900874: "tv-1", // Bose 32'INCHES LED FULL HD
  1680087292645: "tv-1", // Sony Bravia 126 cm  4K Ultra HD Smart TV
  1680023709261: "tv-room-1", // Sennheiser 58''Smart UHD 4K TV
  1680086889235: "watch-1", // Apple Watch Series 3
  1680085775579: "watch-2", // Samsung Galaxy Watch4 Classic LTE
  1680086377420: "watch-3", // Samsungr S2 Smartwatch
  1680085643714: "watch-3", // Samsung Galaxy Watch4
  1680086719858: "watch-4", // Samsung Galaxy Watch 3
  1680085918432: "watch-5", // Fire-Boltt Ninja Call Pro Smart Watch
};

// Photos to replace that are on Cloudinary. The key is the file name.
const CLOUDINARY_PHOTOS = {
  lsewsxpsgddaos4fvsgh: "macbook-air-1", // Apple 2020 MacBook Air (was a banner)
};

export const stockPhoto = (url) => {
  const number = url?.match(/firebasestorage.*shopio(?:%2F|\/)(\d{13})/)?.[1];
  const file = url?.match(/res\.cloudinary\.com.*\/([^/.]+)\.\w+$/)?.[1];
  const name = STOCK_PHOTOS[number] || CLOUDINARY_PHOTOS[file];
  return name && `/products/${name}.webp`;
};
