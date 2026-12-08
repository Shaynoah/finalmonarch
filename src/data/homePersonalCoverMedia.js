const cover = (publicId, version) =>
  `https://res.cloudinary.com/diozv0xm2/image/upload/c_fill,g_auto,w_1400,h_1050,q_auto:best,f_jpg/v${version}/${publicId}.png`

export const homePersonalCoverMedia = {
  home: cover('HOME_PERSONAL_COVER_HOME_xebm5z', '1796709542'),
  golf: cover('HOME_PERSONAL_COVER_GOLF_wendan', '1796709542'),
  studentAccident: cover('HOME_PERSONAL_COVER_STUDENT_ACCIDENT_eowghi', '1796709541'),
  personalBelongings: cover('HOME_PERSONAL_COVER_PERSONAL_BELONGINGS._svicoo', '1796709543'),
}
