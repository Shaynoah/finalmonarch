const cover = (publicId, version, gravity = 'g_auto') =>
  `https://res.cloudinary.com/diozv0xm2/image/upload/c_fill,${gravity},w_1400,h_1050,q_auto:best,f_jpg/v${version}/${publicId}.png`

export const lifeCoverMedia = {
  hero: cover('LIFE_PENSIONS_LIFE_u5zpz3', '1796711745', 'g_faces'),
  loanProtection: cover('LIFE_PENSIONS_LOAN_PROTECTION_sjz4tb', '1796711753'),
  life: cover('LIFE_PENSIONS_LIFE_u5zpz3', '1796711745', 'g_faces'),
  pension: cover('LIFE_PENSIONS_PENSION_PLAN_pizepr', '1796711748'),
}
