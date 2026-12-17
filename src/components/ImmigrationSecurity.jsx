import React from 'react'
import { useLocation } from 'react-router-dom'
import bondForm from '../forms/BOND-APPLICATION-FORM.pdf'
import ProductPageLayout from './product/ProductPageLayout'

const immigrationImage =
  'https://res.cloudinary.com/diozv0xm2/image/upload/c_fill,g_auto,w_1400,h_1050,q_auto:best,f_auto/v1796708813/BONDS_IMMIGRATION_dnsg5m.png'
const neaImage =
  'https://res.cloudinary.com/diozv0xm2/image/upload/c_fill,g_auto,w_1400,h_1050,q_auto:best,f_auto/v1796708812/BONDS_NEA_vtiwwf.png'

const ImmigrationSecurity = () => {
  const isNeaBondsVariant = new URLSearchParams(useLocation().search).get('variant') === 'nea-bonds'

  const content = isNeaBondsVariant
    ? {
        badge: 'National Employment Authority (NEA) Bonds',
        title: 'National Employment Authority (NEA) Bonds',
        subtitle: 'Financial guarantee for compliant recruitment agency operations.',
        description:
          'It acts as an financial guarantee that private recruitment agencies must execute to legally operate—specifically those deploying Kenyan citizens to foreign labor markets (such as the Gulf region, Europe, or North America).',
        image: neaImage,
        imageAlt: 'NEA bond cover for private recruitment agencies deploying Kenyan workers abroad',
        panelTitle: 'Secure Your NEA Bond',
        panelText:
          'Our NEA bonds help private recruitment agencies meet regulatory requirements and operate with confidence when placing Kenyan citizens in foreign labour markets.',
      }
    : {
        badge: 'Immigration Bonds',
        title: 'Immigration Bonds',
        description:
          'Immigration or security bonds are issued for non-Kenyans whose conduct is guaranteed by the insurer. They may also be required for Kenyans living abroad when travelling. If the individual fails to meet the required conduct conditions, the insurer is obligated to cover the applicable deportation costs or consequences, in line with the bond terms.',
        image: immigrationImage,
        imageAlt: 'Immigration documentation protected by immigration security bond insurance in Kenya',
        panelTitle: 'Secure Your Immigration Journey',
        panelText:
          'Meet the security requirements associated with your travel or stay, with a bond that provides the necessary assurance to the relevant authorities.',
      }

  return <ProductPageLayout {...content} formHref={bondForm} />
}

export default ImmigrationSecurity
