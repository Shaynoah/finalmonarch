import React from 'react'
import { contact, whatsAppLink } from '../data/contact'
import { heroMedia } from './home/homeMedia'
import './agentBima.css'

const howItWorks = [
  {
    title: 'Agent onboarding and login',
    text: 'Sign up using your IRA number, complete digital KYC verification and receive a secure portal account. Principal agents can add employee sub-users to issue covers on their behalf.',
  },
  {
    title: 'Select cover and verify details',
    text: 'Choose TPO (1 year) or TOR (1 month) and vehicle class: Private, Commercial, PSV Chauffeur-Driven, Motorcycles, Prime Movers, and more. The system verifies vehicle details via NTSA, validates National ID via KRA/IPRS and runs a DMVIC double-insurance check.',
  },
  {
    title: 'Make payment via M-Pesa',
    text: 'Once details are verified and the premium calculated, the client or agent pays the exact amount, including applicable levies, through an M-Pesa STK Push.',
  },
  {
    title: 'Receive your digital certificate',
    text: 'Once payment is confirmed, the system issues the official digital certificate.',
  },
  {
    title: 'Track your business, renewals and commissions',
    text: 'View issued covers, revenue, declarations and earned commissions through your dashboard. Eligible gross TPO covers attract a 10% commission. You can also extend or renew eligible annual TPO policies through the portal.',
  },
]

const registerSteps = [
  {
    title: 'Sign In',
    text: 'Enter your IRA license number. This is mandatory.',
  },
  {
    title: 'Confirm Identity Details',
    text: 'Provide your KRA, ID and email details.',
  },
  {
    title: 'Receive Your Credentials',
    text: 'Receive your username and password, portal link and 6-step KYC guide in your email.',
  },
]

const AgentBima = () => {
  const registerHref = contact.agentPortal
  const whatsappHref = whatsAppLink()
  const heroImage = heroMedia.agentBima.src

  return (
    <article className="ab-page">
      <header
        className="ab-hero"
        style={{
          backgroundImage: `linear-gradient(95deg, rgba(2, 31, 20, 0.82) 0%, rgba(3, 45, 29, 0.55) 55%, rgba(6, 75, 50, 0.28) 100%), url('${heroImage}')`,
        }}
      >
        <div className="ab-wrap ab-hero-inner">
          <p className="ab-kicker">Licensed agent?</p>
          <h1>
            Start Selling Motor Cover Today.
          </h1>
          <p className="ab-hero-lead">
            Access Agent Bima, our digital platform for selling motor insurance, issuing certificates
            instantly and tracking your business and commissions.
          </p>
          <div className="ab-hero-actions">
            <a
              className="ab-btn ab-btn-gold"
              href={registerHref}
              target="_blank"
              rel="noopener noreferrer"
            >
              Register as an Agent
            </a>
            <a className="ab-btn ab-btn-ghost" href="#what-is-agent-bima">
              Learn More
            </a>
          </div>
        </div>
      </header>

      <div className="ab-wrap ab-body">
        <section className="ab-section" id="what-is-agent-bima" aria-labelledby="what-heading">
          <h2 id="what-heading">What is Agent Bima?</h2>
          <p>
            Agent Bima is The Monarch Insurance Company&apos;s digital motor insurance platform designed
            for IRA-licensed insurance agents and agency teams.
          </p>
          <p>
            The platform enables you to sell motor insurance, collect payments and issue official DMVIC
            digital insurance certificates online, without paperwork or manual follow-ups.
          </p>
          <p>
            With Agent Bima, you can manage your insurance business, track renewals and monitor your
            commissions from one convenient dashboard.
          </p>
        </section>

        <section className="ab-section" id="how-it-works" aria-labelledby="how-heading">
          <h2 id="how-heading">How does it work?</h2>
          <p className="ab-lead">
            From selecting a motor cover to issuing a digital certificate, Agent Bima simplifies the
            process through automated verification and integrated payments.
          </p>
          <ol className="ab-steps">
            {howItWorks.map((step, index) => (
              <li key={step.title}>
                <span className="ab-step-num" aria-hidden="true">
                  {index + 1}
                </span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="ab-section" id="how-to-register" aria-labelledby="register-heading">
          <h2 id="register-heading">How do you register?</h2>
          <p className="ab-lead">
            Visit{' '}
            <a href={registerHref} target="_blank" rel="noopener noreferrer">
              agent.monarchinsurance.co.ke
            </a>{' '}
            to access the Agent Bima Self-Registration Portal.
          </p>
          <ol className="ab-steps ab-steps-compact">
            {registerSteps.map((step, index) => (
              <li key={step.title}>
                <span className="ab-step-num" aria-hidden="true">
                  {index + 1}
                </span>
                <div>
                  <h3>
                    Step {index + 1} – {step.title}
                  </h3>
                  <p>{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="ab-note">
            You can begin business without uploading your IRA license document. To receive commissions,
            you will need to upload your IRA license document.
          </p>
        </section>

        <section className="ab-assist" aria-labelledby="assist-heading">
          <div>
            <h2 id="assist-heading">Need assistance?</h2>
            <p>Our team is available to help you with Agent Bima registration and access.</p>
          </div>
          <a
            className="ab-btn ab-btn-gold"
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp {contact.whatsappDisplay}
          </a>
        </section>

        <section className="ab-cta" aria-labelledby="ready-heading">
          <div>
            <h2 id="ready-heading">Ready to get started?</h2>
            <p>
              Register as a Monarch insurance agent and access Agent Bima to start managing your motor
              insurance business online.
            </p>
          </div>
          <a
            className="ab-btn ab-btn-gold"
            href={registerHref}
            target="_blank"
            rel="noopener noreferrer"
          >
            Register Now
          </a>
        </section>
      </div>
    </article>
  )
}

export default AgentBima
