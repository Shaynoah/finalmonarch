const cover = (publicId, version) =>
  `https://res.cloudinary.com/diozv0xm2/image/upload/c_fill,g_auto,w_1400,h_1050,q_auto:best,f_jpg/v${version}/${publicId}.png`

export const homePersonalCoverMedia = {
  home: cover('Domestic_Package_Insurance_acz12g', '1797427254'),
  golf: cover('HOME_PERSONAL_COVER_GOLF_wendan', '1796709542'),
  individualAccident: cover('Personal_Accident_Insurance_lv80gm', '1797427325'),
  studentAccident: cover('Student_Personal_Accident_Insurance_t4wsye', '1797427288'),
  personalBelongings: cover('HOME_PERSONAL_COVER_PERSONAL_BELONGINGS._svicoo', '1796709543'),
}
