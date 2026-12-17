import React from 'react'
import { useLocation } from 'react-router-dom'
import personalAccidentForm from '../forms/Personal-Accident-Proposal-Form.pdf'
import { businessCoverMedia } from '../data/businessCoverMedia'
import { homePersonalCoverMedia } from '../data/homePersonalCoverMedia'
import ProductPageLayout from './product/ProductPageLayout'

const GroupPersonalAccident = () => {
  const location = useLocation()
  const isPersonalAccident = location.pathname === '/personal-accident'
  const isStudentPersonalAccident = new URLSearchParams(location.search).get('variant') === 'student'

  if (isStudentPersonalAccident) {
    return (
      <ProductPageLayout
        badge="Student Personal Accident Insurance"
        title="Student Personal Accident Insurance"
        subtitle="Support for Students When Accidents Happen"
        description="This specially designed policy provides students with cover for medical expenses arising from an accident. It also provides benefits in the event of accidental death, loss of limbs, sight or hearing, and permanent total or partial disablement, subject to the policy terms and conditions."
        image={homePersonalCoverMedia.studentAccident}
        imageAlt="Students protected by student personal accident insurance in Kenya"
        panelTitle="Support for Students When Accidents Happen"
        panelText="Accidents can happen during everyday student life and may have consequences that extend beyond the immediate injury. This cover helps provide financial support for medical expenses and other specified losses, easing some of the financial pressure on students and their families."
        formHref={personalAccidentForm}
        showClaimLink
      />
    )
  }

  if (isPersonalAccident) {
    return (
      <ProductPageLayout
        badge="Personal Accident Insurance"
        title="Personal Accident Insurance"
        subtitle="Financial Support When Life Takes an Unexpected Turn"
        description="This policy provides financial protection against accidental death and bodily injury. It also covers medical expenses arising from an accident and provides benefits where the insured is unable to resume their normal duties for a specified period, subject to the policy terms and conditions. Cover is available for individuals or groups under Group Personal Accident."
        image={homePersonalCoverMedia.individualAccident}
        imageAlt="Personal accident cover for individuals and families in Kenya"
        panelTitle="Financial Support When Life Takes an Unexpected Turn"
        panelText="An accident can affect more than your health. It can interrupt your ability to work, earn an income and meet your family's everyday needs. Personal Accident Insurance helps ease the resulting financial pressure on you and your dependents during a difficult period."
        formHref={personalAccidentForm}
        showClaimLink
      />
    )
  }

  return (
    <ProductPageLayout
      badge="Group Personal Accident"
      title="Group Personal Accident Cover"
      subtitle="Financial compensation for members or employees affected by accidental injury, disability, or death."
      description={[
        'Is a commercial policy taken out by employers, associations, or groups to provide financial compensation to members or employees if they suffer bodily injury, disability, or death resulting solely from an accident. Provides cover to any life assured should he/she suffer bodily injury resulting solely and directly from an accident caused by violent external and visible means.',
        'The cover pays to the Insured or to his legal personal representative the sum or that part of the percentage thereof stated under the appropriate Item as being payable in respect of such bodily injury, occurring within twelve calendar months of the date on which bodily injury as described was sustained.',
      ]}
      listTitle="Benefits"
      items={[
        {
          label: 'Death:',
          text: 'Bodily injury which within twelve calendar months from the occurrence thereof shall solely and directly cause or necessarily result in the death of the Insured.',
        },
        {
          label: 'Permanent Disablement:',
          text: 'Bodily injury which within twelve calendar months from the occurrence thereof shall solely and directly cause or necessarily result in the permanent disablement of the Insured, the appropriate percentage as specified in the Scale of permanent Disablement Benefits.',
        },
        {
          label: 'Temporary Total Disablement:',
          text: 'Bodily injury which shall solely and directly totally disable and prevent the Insured from attending to his business or occupation compensation during such total disablement at the rate per week specified in the schedule.',
        },
        {
          label: 'Medical Expenses:',
          text: 'Bodily injury which shall solely and directly be the cause of the Insured requiring medical treatment the refunding of expenses necessarily incurred and paid up to but not exceeding the sum specified in the schedule for any one accident.',
        },
      ]}
      image={businessCoverMedia.groupPersonalAccident}
      imageAlt="Employees protected by group personal accident insurance in Kenya"
      formHref={personalAccidentForm}
      showClaimLink
    />
  )
}

export default GroupPersonalAccident
