const cover = (publicId, version, gravity = 'g_auto') =>
  `https://res.cloudinary.com/diozv0xm2/image/upload/c_fill,${gravity},w_1400,h_1050,q_auto:best,f_jpg/v${version}/${publicId}.png`

export const lifeCoverMedia = {
  hero: cover('LIFE_PENSIONS_LIFE_u5zpz3', '1796711745', 'g_faces'),
  loanProtection: cover('Group_Credit_Assurance_zijjhn', '1797427356'),
  groupCreditAssurance: cover('Group_Credit_Assurance_zijjhn', '1797427356'),
  life: cover('LIFE_PENSIONS_LIFE_u5zpz3', '1796711745', 'g_faces'),
  pension: cover('Individual_Pension_Plan_w310hp', '1797408476'),
  individualPension: cover('Individual_Pension_Plan_w310hp', '1797408476'),
  groupMortgageProtection: cover('Group_Mortgage_Protection_Insurance_qmzsnd', '1797408414'),
  individualLastExpense: cover('Individual_Last_Expense_Insurance_fugipj', '1797408388'),
  groupLastExpense: cover('Group_Last_Expense_Insurance_omqf7r', '1797408373'),
}
