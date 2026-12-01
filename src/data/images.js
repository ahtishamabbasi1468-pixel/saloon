// All photography lives here. To use a salon's own photo, put it in /public/images
// and replace the entry with: local('/images/your-photo.jpg', 'Description')
// Check each photo's licence page (the `page` field) before commercial use.

const pexels = (id, alt, position = 'center') => ({
  url: (w) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`,
  page: `https://www.pexels.com/photo/${id}/`,
  alt, position,
})

const unsplash = (file, page, alt, position = 'center') => ({
  url: (w) => `https://images.unsplash.com/${file}?auto=format&fit=crop&q=75&w=${w}`,
  page: `https://unsplash.com/photos/${page}`,
  alt, position,
})

export const local = (path, alt, position = 'center') => ({ url: () => path, page: path, alt, position })

export const images = {
  hero: unsplash('photo-1721324807083-e9ddaa99310e', 'wN2ijql9HOs', 'Bride in a red and gold bridal outfit', 'center 20%'),

  hair: unsplash('photo-1729838705348-2a67b61c640f', 'HRSjDVUAAaA', 'Bride in red and gold', 'center 20%'),
  makeup: unsplash('photo-1600685890506-593fdf55949b', 'VPwSJhu5uhs', 'Bride with gold jewellery and a red veil', 'center 20%'),
  skin: unsplash('photo-1634990107480-1422c742f9b5', 'mhjWvVTA_qY', 'Bride in a red and gold outfit', 'center 20%'),
  bridalCard: unsplash('photo-1631549423660-c10874dc335f', 'rMSfrGDbc2E', 'Bride in red with a veil', 'center 25%'),
  nails: pexels(36207029, 'Hands with gold leaf nail art'),

  salon: pexels(7195806, 'Salon reception desk with chairs and a brick wall'),
  salonDetail: pexels(7195809, 'White reception counter with flowers'),

  bride: pexels(3460676, 'Pakistani bride in embroidered dress and jewellery in Lahore', 'center 20%'),

  galleryBride1: unsplash('photo-1707576618343-26a1b377ca7a', 'x1h4Nw0CwfY', 'Woman posing in a red bridal dress', 'center 20%'),
  galleryBride2: unsplash('photo-1736849544435-62169987e56c', 'QEuREnF0OSc', 'Bride in a red and gold outfit', 'center 20%'),
  galleryHair: unsplash('photo-1677691257001-8bfd91e288ff', 'Rf2EI5PvpQg', 'Bride in traditional red and gold', 'center 20%'),
  galleryMakeup1: unsplash('photo-1610047520958-b42ebcd2f6cb', 'jUEqikbT4o8', 'Bride in a red and white floral sari', 'center 20%'),
  galleryMakeup2: pexels(1229414, 'Bride in blue and gold with bridal jewellery', 'center 20%'),
  galleryMehndi: unsplash('photo-1572969147844-920fff94e326', 'CBWotctkWYw', 'Hands with mehndi holding white roses'),
  galleryNails: pexels(35031996, 'Hand with pink nail art and a gold ring'),
  gallerySalon: pexels(7195800, 'Bright salon with hair wash chairs'),
}
