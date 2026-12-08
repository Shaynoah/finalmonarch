const cover = (publicId, version) =>
  `https://res.cloudinary.com/diozv0xm2/image/upload/c_fill,g_auto,w_1400,h_1050,q_auto:best,f_jpg/v${version}/${publicId}.png`

export const bondsCoverMedia = {
  tender: cover('BONDS_TENDERS_lqtll2', '1796708816'),
  performance: cover('BONDS_PERFOMANCE_wfmzjk', '1796708813'),
  immigration: cover('BONDS_IMMIGRATION_dnsg5m', '1796708813'),
  nea: cover('BONDS_NEA_vtiwwf', '1796708812'),
}
