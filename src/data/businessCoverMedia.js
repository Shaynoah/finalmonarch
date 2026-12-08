const cover = (publicId, version) =>
  `https://res.cloudinary.com/diozv0xm2/image/upload/c_fill,g_auto,w_1400,h_1050,q_auto:best,f_jpg/v${version}/${publicId}.png`

export const businessCoverMedia = {
  liability: cover('BUSINESS_COVER_LIABILITY_sxzf5x', '1796709359'),
  property: cover('BUSINESS_COVER_PROPERTY_geaxkk', '1796709359'),
  engineering: cover('BUSINESS_COVER_ENGINEERING_jsmy2n', '1796709359'),
  cargo: cover('BUSINESS_COVER_CARGO_tp1zdw', '1796709358'),
  workplace: cover('BUSINESS_COVER_WORK_PLACE_zsslg6', '1796709358'),
}
