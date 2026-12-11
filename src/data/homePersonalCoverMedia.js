const cover = (publicId, version) =>
  `https://res.cloudinary.com/diozv0xm2/image/upload/c_fill,g_auto,w_1400,h_1050,q_auto:best,f_jpg/v${version}/${publicId}.png`

export const homePersonalCoverMedia = {
  home: cover('HOME_PERSONAL_COVER_HOME_xebm5z', '1796709542'),
  golf: cover('HOME_PERSONAL_COVER_GOLF_wendan', '1796709542'),
  individualAccident:
    'https://res.cloudinary.com/diozv0xm2/image/upload/v1796982448/Couple_s_Cozy_Recovery_Moment_odft71.png',
  studentAccident:
    'https://res.cloudinary.com/diozv0xm2/image/upload/v1796982448/Caring_Classmates_After_a_Soccer_Injury_vlef4t.png',
  personalBelongings: cover('HOME_PERSONAL_COVER_PERSONAL_BELONGINGS._svicoo', '1796709543'),
}
