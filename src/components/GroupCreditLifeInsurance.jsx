import React from 'react'
import { lifeCoverMedia } from '../data/lifeCoverMedia'
import ProductPageLayout from './product/ProductPageLayout'

const GroupCreditLifeInsurance = () => (
  <ProductPageLayout
    title="Protecting Lenders and Borrowers"
    subtitle="Credit life cover for loan protection against death and permanent disability"
    description={[
      'Group Credit Assurance protects creditors from financial loss when a borrower dies or suffers total permanent disability (TPD). The policy clears the outstanding loan balance and helps shield families from debt pressure.',
      'The Monarch Insurance structures these policies for lenders such as banks, SACCOs, and microfinance institutions. Loan arrears are not covered, and premiums are typically paid by the policyholder.',
    ]}
    image={lifeCoverMedia.groupCreditAssurance}
    imageAlt="Lenders and borrowers protected by group credit assurance in Kenya"
  >
    <section className="pp-intro pp-details" aria-label="Group Credit Riders">
      <h2>Group Credit Riders</h2>
      <ul className="pp-list">
        <li>Permanent Total Disability (PTD)</li>
        <li>Stand Alone Last Expense (LE)</li>
        <li>Permanent Total Disability Defined</li>
        <li>
          Total and permanent disability is disability resulting from bodily injury or disease which wholly
          prevents the insured from engaging in any and every business or occupation and performing any work for
          compensation or profit, and which disability has continued uninterruptedly for a period of at least six
          months.
        </li>
      </ul>
    </section>

    <section className="pp-intro pp-details" aria-label="Group Credit Schemes">
      <h2>Group Credit Schemes</h2>
      <h3 style={{ margin: '0 0 0.5rem', color: 'var(--pp-green)', fontSize: '1rem', fontWeight: 800 }}>
        Guaranteed Premium Scheme
      </h3>
      <p className="pp-list-intro">
        Designed for medium to large creditors who prefer a one-off premium paid at the start of cover,
        regardless of loan portfolio changes during the period.
      </p>
      <ul className="pp-list">
        <li>Reducing balance cover for loans</li>
        <li>Loan terms from 1 to 72 months</li>
        <li>Entry age: 18 to 75 years</li>
        <li>Optional Stand Alone Funeral Expenses rider</li>
      </ul>
      <h3 style={{ margin: '1rem 0 0.5rem', color: 'var(--pp-green)', fontSize: '1rem', fontWeight: 800 }}>
        Open Scheme
      </h3>
      <p className="pp-list-intro">
        Ideal for lenders who want premium pricing per individual loan amount and repayment term under one master
        policy start date.
      </p>
      <ul className="pp-list">
        <li>Premium calculated per loan amount and repayment period</li>
        <li>Loan terms from 1 to 72 months</li>
        <li>One-time premium payment per loan</li>
        <li>Entry age: 18 to 75 years</li>
      </ul>
    </section>
  </ProductPageLayout>
)

export default GroupCreditLifeInsurance