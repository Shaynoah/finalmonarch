const MOTOR_HERO =
  'https://res.cloudinary.com/diozv0xm2/image/upload/c_fill,g_auto,w_2200,h_1100,q_auto:best,f_auto/v1796550396/MOTOR_INSURANCE_PSV_krbc8a.png'

const EMOTOR_HERO =
  'https://res.cloudinary.com/diozv0xm2/image/upload/v1796818693/electric_b456fc.jpg'

const AIBK_HERO =
  'https://res.cloudinary.com/diozv0xm2/image/upload/c_fill,g_auto,w_2200,h_1100,q_auto:best,f_auto/v1796131873/2A2A9327_1_fx0ps6.jpg'

const CIO100_HERO =
  'https://res.cloudinary.com/diozv0xm2/image/upload/c_fill,g_face,w_2200,h_1100,q_auto:best,f_auto/v1796215276/DAY_01-173_ni1tod.png'

/**
 * Final photographs replace `src`. An empty src shows the branded frame.
 * Hero files: public or src import, one per slide id.
 */
export const heroMedia = {
  brand: {
    src: AIBK_HERO,
    alt: 'AIBK 20th Annual Regional Conference entrance at Sarova Whitesands Beach Resort',
    position: 'center 72%',
  },
  motor: {
    src: MOTOR_HERO,
    alt: 'A smiling driver giving a thumbs up from his car window',
    position: 'center 25%',
    zoom: false,
  },
  emotor: {
    src: EMOTOR_HERO,
    alt: 'Electric motorbike protected by Monarch E-Motor Bikes insurance',
    position: 'center center',
    zoom: false,
  },
  cio100: {
    src: CIO100_HERO,
    alt: 'Denis Njatha presenting at the CIO100 Symposium and Awards 2026 in Diani',
    position: 'center 28%',
  },
}

const productCover = (publicId, version, transform = 'c_fill,g_auto') =>
  `https://res.cloudinary.com/diozv0xm2/image/upload/${transform},w_1600,h_1200,q_auto:best,e_sharpen:40,f_auto/v${version}/${publicId}.png`

/** Homepage showcase photos. Set `src` when the final image is ready. */
export const productMedia = {
  motor: {
    src: productCover('MOTOR_INSURANCE_COVER_pmj8em', '1796708269', 'c_fill,g_auto'),
    alt: 'Motorcyclist waiting in city traffic',
    position: 'center 46%',
  },
  home: {
    src: productCover('HOME_PERSONAL_COVER_HOME_xebm5z', '1796709542', 'c_fill,g_auto'),
    alt: 'Family home protected by home and personal cover',
    position: 'center 40%',
  },
  business: {
    src: productCover('BUSINESS_COVER_PROPERTY_geaxkk', '1796709359', 'c_fill,g_auto'),
    alt: 'Business property and premises cover',
    position: 'center 40%',
  },
  life: {
    src: productCover('LIFE_PENSIONS_LIFE_u5zpz3', '1796711745', 'c_fill,g_faces'),
    alt: 'Family protected by life and pension cover',
    position: 'center 30%',
  },
  bonds: {
    src: 'https://res.cloudinary.com/diozv0xm2/image/upload/c_fill,g_auto,w_1600,h_1280,q_auto:best,e_sharpen:40,f_auto/v1796708246/BONDS_COVER_mzmsdp.png',
    alt: 'Business partners sealing an agreement with a handshake',
    position: '30% 42%',
  },
}
