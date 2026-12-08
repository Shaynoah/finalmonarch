import React, { useEffect, useRef, useState } from 'react'

const steveImage =
  'https://res.cloudinary.com/diozv0xm2/image/upload/q_auto/f_auto/v1776419565/steve_1_gfb2nq.jpg'
const kangwanaImage =
  'https://res.cloudinary.com/diozv0xm2/image/upload/q_auto/f_auto/v1776407250/kangwana_xa6baz.png'
const mosesImage =
  'https://res.cloudinary.com/diozv0xm2/image/upload/q_auto/f_auto/v1776407260/Moses6_h2rix3.jpg'
const josephImage =
  'https://res.cloudinary.com/diozv0xm2/image/upload/q_auto/f_auto/v1795759054/Joseph_kr8tdq.jpg'
const chrisImage =
  'https://res.cloudinary.com/diozv0xm2/image/upload/q_auto/f_auto/v1795759055/Chris_geslbk.jpg'
const kosgeiImage =
  'https://res.cloudinary.com/diozv0xm2/image/upload/q_auto/f_auto/v1795759054/Kosgei_e8lyo9.jpg'
const estherImage =
  'https://res.cloudinary.com/diozv0xm2/image/upload/q_auto/f_auto/v1795759054/Esther_ipgeik.jpg'
const denisImage =
  'https://res.cloudinary.com/diozv0xm2/image/upload/c_pad,b_auto,g_north,w_1560,h_1200,q_auto,f_auto/v1796217108/Denis_lwhnh8.png'
const samsonImage =
  'https://res.cloudinary.com/diozv0xm2/image/upload/v1795763942/Screenshot_2026-11-09_142951_3_awtn6v.png'

const margaretImage =
  'https://res.cloudinary.com/diozv0xm2/image/upload/q_auto/f_auto/v1776406638/Margaret_apxzaj.jpg'
const rajashImage =
  'https://res.cloudinary.com/diozv0xm2/image/upload/q_auto/f_auto/v1776406640/Rajash_ztk8yh.jpg'
const bikiImage =
  'https://res.cloudinary.com/diozv0xm2/image/upload/q_auto/f_auto/v1776406612/biki_xkjlh8.jpg'
const bridgitImage =
  'https://res.cloudinary.com/diozv0xm2/image/upload/q_auto/f_auto/v1776407225/bridgit_menypi.jpg'
const rosemaryImage =
  'https://res.cloudinary.com/diozv0xm2/image/upload/q_auto/f_auto/v1795759054/Rosemary_rcfrej.jpg'
const jackieImage =
  'https://res.cloudinary.com/diozv0xm2/image/upload/q_auto/f_auto/v1795759053/Jackie_shrhgv.jpg'
const robertImage =
  'https://res.cloudinary.com/diozv0xm2/image/upload/q_auto/f_auto/v1795759054/Robert_1_sv6ebv.jpg'
const teamBannerImage =
  'https://res.cloudinary.com/diozv0xm2/image/upload/q_auto/f_auto/v1795764954/Smiling_African_professionals_in_a_modern_office_rt6tzr.png'

const displayName = (name) =>
  name.toLowerCase().replace(/(^|[^a-z])([a-z])/g, (_, lead, letter) => lead + letter.toUpperCase())

const Team = () => {
  const sectionRef = useRef(null)
  const [isVisible, setIsVisible] = useState(false)
  const [selectedMember, setSelectedMember] = useState(null)
  const [activeTab, setActiveTab] = useState('board-of-directors')

  const teamMembers = [
    // Board of Directors
    {
      id: 100,
      name: 'DR. STEVE O. MAINDA',
      role: 'Chairman',
      department: 'Board of Directors',
      category: 'board-of-directors',
      image: steveImage,
      bio: '',
      experience: '',
      education: '',
      professionalQualifications: '',
      furtherTraining: '',
      email: '',
      phone: ''
    },
    {
      id: 105,
      name: 'JARED B. KANGWANA',
      role: 'Board Member',
      department: 'Board of Directors',
      category: 'board-of-directors',
      image: kangwanaImage,
      bio: '',
      experience: '',
      education: '',
      professionalQualifications: '',
      furtherTraining: '',
      email: '',
      phone: ''
    },
    {
      id: 101,
      name: 'MARGARET W. KATHANGA',
      role: 'Board Member',
      department: 'Board of Directors',
      category: 'board-of-directors',
      image: margaretImage,
      bio: '',
      experience: '',
      education: '',
      professionalQualifications: '',
      furtherTraining: '',
      email: '',
      phone: ''
    },
    {
      id: 102,
      name: 'BIKI KANGWANA',
      role: 'Board Member',
      department: 'Board of Directors',
      category: 'board-of-directors',
      image: bikiImage,
      bio: '',
      experience: '',
      education: '',
      professionalQualifications: '',
      furtherTraining: '',
      email: '',
      phone: ''
    },
    {
      id: 103,
      name: 'RAJESH VADGAMA',
      role: 'Board Member',
      department: 'Board of Directors',
      category: 'board-of-directors',
      image: rajashImage,
      bio: '',
      experience: '',
      education: '',
      professionalQualifications: '',
      furtherTraining: '',
      email: '',
      phone: ''
    },
    {
      id: 106,
      name: 'SAMSON MUNENE',
      role: 'Company Secretary',
      department: 'Board of Directors',
      category: 'board-of-directors',
      image: samsonImage,
      bio: '',
      experience: '',
      education: '',
      professionalQualifications: '',
      furtherTraining: '',
      email: '',
      phone: ''
    },
    // Senior Management
    {
      id: 1,
      name: 'MOSES GATUNDU',
      role: 'Chief Executive Officer and Principal Officer',
      department: 'Executive',
      category: 'senior-management',
      image: mosesImage,
      bio: 'Chief Executive Officer and Principal Officer',
      experience: 'Moses Gatundu is the Chief Executive Officer and Principal Officer of The Monarch Insurance Company Limited, a position he has held since May 2024. He is an insurance executive and finance professional with over 30 years of experience in financial management, corporate strategy, business transformation, and executive leadership. His leadership at Monarch focuses on sustainable growth, operational excellence, financial resilience, and customer value, supported by disciplined financial management, risk governance, and operational efficiency. Before joining Monarch, he spent over two decades at First Assurance Company Limited, rising from Accountant in 1995 to Chief Finance Officer. He holds a Bachelor of Science in Business Administration (Accounting) from the United States International University, has completed the Senior Managers Leadership Programme at Strathmore University Business School, and is a member of the Institute of Certified Public Accountants of Kenya (ICPAK). He also serves as Chairman of the Elders Council of Nairobi Baptist Church.',
      education: 'He holds a Bachelor of Science in Business Administration (Accounting) from the United States International University.',
      professionalQualifications: 'He is a member of the Institute of Certified Public Accountants of Kenya (ICPAK).',
      furtherTraining: 'He has completed the Senior Managers Leadership Programme at Strathmore University Business School.',
      email: 'moses.gatundu@monarchinsurance.co.ke',
      phone: '0724 635 700'
    },
    {
      id: 11,
      name: 'JACKLINE K. KIBERENGE',
      role: 'Head of Finance',
      department: 'Finance',
      category: 'senior-management',
      image: jackieImage,
      bio: 'Head of Finance',
      experience: 'Jackline K. Kiberenge is a finance professional with over 20 years of experience in Kenya\'s insurance industry, spanning both underwriting and brokerage. At The Monarch Insurance, she provides financial leadership across budgeting, financial reporting, audit, credit control and premium collections, supporting sound financial management and operational efficiency.\n\nHer career includes senior management roles as Finance Manager at Royal Insurance Brokers Ltd and Credit Control Manager at First Assurance Company Ltd, where she gained extensive experience in financial controls, credit management and collections. She brings a strong understanding of the financial demands of the insurance sector, with a focus on financial accountability and effective resource management.\n\nJackline is a Certified Public Accountant (CPA K) and a Certified Credit Professional (CCP), with a Bachelor of Business Administration (Finance) from Kenya Methodist University.',
      education: 'She holds a Bachelor of Business Administration (Finance) from Kenya Methodist University.',
      professionalQualifications: 'She is a Certified Public Accountant (CPA K) and a Certified Credit Professional (CCP).',
      furtherTraining: '',
      email: 'jackline.kiberenge@monarchinsurance.co.ke',
      phone: '0724 635 710'
    },
    {
      id: 10,
      name: 'CHRISTOPHER KATIWA',
      role: 'Head of Sales',
      department: 'Sales',
      category: 'senior-management',
      image: chrisImage,
      bio: 'Head of Sales',
      experience: 'Christopher Katiwa is a seasoned insurance and business development executive with over 20 years of experience in sales leadership, marketing, operations management, strategic partnerships and insurance distribution. He has held senior positions, including Head of Sales at Directline Assurance Company, Head of Marketing and Regional Manager at Invesco Assurance Company and other positions in the insurance industry. Chris has a strong track record in driving business growth, developing sales strategies, expanding distribution networks, leading high-performing teams and advancing digital product development and business process improvement. His expertise spans P&L management, strategic partnerships, territory management and multi-channel insurance distribution. He holds an MBA from the University of Nairobi, a Bachelor of Business Administration and professional qualifications in insurance, sales management and marketing. He is a member of the Insurance Institute of Kenya (IIK).',
      education: 'He holds an MBA from the University of Nairobi and a Bachelor of Business Administration.',
      professionalQualifications: 'He holds professional qualifications in insurance, sales management and marketing, and is a member of the Insurance Institute of Kenya (IIK).',
      furtherTraining: '',
      email: '',
      phone: ''
    },
    {
      id: 8,
      name: 'BRIDGIT KAMAU',
      role: 'Head of Claims',
      department: 'Claims',
      category: 'senior-management',
      image: bridgitImage,
      bio: 'Head of Claims',
      experience: 'Bridgit Kamau is an insurance professional with over 10 years of experience in the industry, specializing in claims management. Her expertise combines technical knowledge and practical experience in the handling and assessment of insurance claims, an essential function in ensuring policyholders receive support when they need it most. With a strong understanding of the insurance value chain, Bridgit recognizes the role of effective claims management in upholding policyholder confidence, strengthening customer relationships and delivering on the promise of insurance. She holds a degree in Economics from Egerton University and a Diploma in Insurance from the College of Insurance. A member of the Insurance Institute of Kenya as an Associate (AIIK), she has also undertaken leadership training at Strathmore Business School and is currently pursuing a Diploma in Loss Adjusting.',
      education: 'She holds a degree in Economics from Egerton University and a Diploma in Insurance from the College of Insurance.',
      professionalQualifications: 'She is a member of the Insurance Institute of Kenya as an Associate (AIIK).',
      furtherTraining: 'She has undertaken leadership training at Strathmore Business School and is currently pursuing a Diploma in Loss Adjusting.',
      email: 'bridgit.kamau@monarchinsurance.co.ke',
      phone: '0724 635 707'
    },
    {
      id: 9,
      name: 'ROSEMARY GACERI',
      role: 'Head of Legal',
      department: 'Legal',
      category: 'senior-management',
      image: rosemaryImage,
      bio: 'Head of Legal',
      experience: 'Rosemary brings over 15 years of legal experience, with a professional background grounded in international and commercial law. Her expertise spans legal frameworks, global trade and the commercial considerations that shape business decisions. She holds a Bachelor of Laws (LL.B Hons) and a Master of Laws (LL.M) in International and Commercial Law, specializing in World Trade, from the University of Buckingham, United Kingdom, alongside a Diploma in Law from the Kenya School of Law. An Advocate of the High Court of Kenya, Rosemary has further broadened her business knowledge through executive training at the Wharton School, University of Pennsylvania, where she earned certificates in Corporate Finance, Financial Accounting, Marketing and Operations Management.',
      education: 'She holds a Bachelor of Laws (LL.B Hons) and a Master of Laws (LL.M) in International and Commercial Law, specializing in World Trade, from the University of Buckingham, United Kingdom, alongside a Diploma in Law from the Kenya School of Law.',
      professionalQualifications: 'She is an Advocate of the High Court of Kenya.',
      furtherTraining: 'She has undertaken executive training at the Wharton School, University of Pennsylvania, where she earned certificates in Corporate Finance, Financial Accounting, Marketing and Operations Management.',
      email: 'rosemary.gaceri@monarchinsurance.co.ke',
      phone: '0724 635 708'
    },
    {
      id: 14,
      name: 'KIPROTICH KOSGEI',
      role: 'Head of Underwriting',
      department: 'Underwriting',
      category: 'senior-management',
      image: kosgeiImage,
      bio: 'Head of Underwriting',
      experience: 'Kiprotich Kosgei is an insurance professional with expertise spanning underwriting, actuarial analysis and risk management. With experience in complex risk assessment, reinsurance strategy and technical reserving, he brings an analytical approach to underwriting decisions and portfolio performance. His contributions include implementing actuarial analytics that have informed product restructuring and cost-control measures, supporting the company\'s profitability and market competitiveness. A strong focus on customer service, operational efficiency and sound risk oversight informs his approach to maintaining a robust and sustainable insurance portfolio. Kosgei holds a Bachelor of Science in Actuarial Science with IT from Jaramogi Oginga Odinga University of Science and Technology and a Diploma in Insurance with Distinction from the College of Insurance. He is currently pursuing a Master\'s degree in Mathematical Finance and Risk Analytics at Strathmore University.',
      education: 'He holds a Bachelor of Science in Actuarial Science with IT from Jaramogi Oginga Odinga University of Science and Technology and a Diploma in Insurance with Distinction from the College of Insurance.',
      professionalQualifications: '',
      furtherTraining: 'He is currently pursuing a Master\'s degree in Mathematical Finance and Risk Analytics at Strathmore University.',
      email: '',
      phone: ''
    },
    {
      id: 18,
      name: 'DENIS GITAU NJATHA',
      role: 'Head of IT',
      department: 'IT',
      category: 'senior-management',
      image: denisImage,
      imageStyle: {
        objectFit: 'cover',
        objectPosition: 'center top',
      },
      bio: 'Head of IT',
      experience: 'Denis Gitau Njatha is Head of IT at The Monarch Insurance Company. Promoted from Lead, Development and Innovation, and with nearly six years in practice, he sets the technology agenda for a regulated insurer: what to build, what must not fail, and how digital channels serve underwriting, brokers, and customers.\n\nHe brought motor issuance online for agents, brokers, and direct customers, and directed a Tier III data-centre migration with zero data loss, targeting recovery within four hours and a recovery point under fifteen minutes.\n\nHe holds a BSc in Computer Technology from Multimedia University of Kenya. His certifications include AWS Solutions Architect – Associate, Certified Kubernetes Administrator, Docker Certified Associate, Azure Fundamentals, IBM DevOps Professional, and Securiti PrivacyOps.',
      education: 'He holds a BSc in Computer Technology from Multimedia University of Kenya.',
      professionalQualifications: 'His certifications include AWS Solutions Architect – Associate, Certified Kubernetes Administrator, Docker Certified Associate, Azure Fundamentals, IBM DevOps Professional, and Securiti PrivacyOps.',
      furtherTraining: '',
      email: '',
      phone: ''
    },
    {
      id: 16,
      name: 'JOSEPH OBUYA AGOLA',
      role: 'Head Of Human Resource',
      department: 'Human Resource',
      category: 'senior-management',
      image: josephImage,
      bio: 'Head Of Human Resource',
      experience: 'Joseph Obuya Agola is a strategic Human Resources leader with over 10 years of experience driving people strategy and organizational effectiveness across diverse business sectors. He currently serves as Human Resources Manager at The Monarch Insurance Company, providing strategic leadership across the HR function and aligning people\'s initiatives with business objectives.\n\nHis expertise spans workforce planning, organizational development, talent and succession management, performance management, employee engagement, compensation and benefits, employee relations, and HR governance. Joseph has made significant contributions to strengthening leadership pipelines, developing performance management frameworks, and enhancing employee engagement.\n\nHe is passionate about fostering employee engagement, building high-performing teams, strengthening organizational capability, and positioning HR as a strategic business partner.',
      education: 'He holds a Bachelor\'s Degree in Business Administration (HR Option), a Higher Diploma in Human Resource Management, and a Diploma in Human Resource Management.',
      professionalQualifications: 'He is a member of IHRM Kenya.',
      furtherTraining: '',
      email: '',
      phone: ''
    },
    {
      id: 17,
      name: 'ROBERT KANYOTU ITHIRU',
      role: 'Head of Internal Audit',
      department: 'Internal Audit',
      category: 'senior-management',
      image: robertImage,
      bio: 'Head of Internal Audit',
      experience: 'Robert Kanyotu Ithiru serves as the Head of Internal Audit at The Monarch Insurance. With over 13 years of specialized experience in financial sectors, he is a seasoned professional dedicated to driving operational excellence and strategic risk management.',
      education: 'A Certified Public Accountant (ICPAK) holding an MBA in Strategic Management.',
      professionalQualifications: 'Expert in establishing robust internal control frameworks and ensuring rigorous statutory compliance.',
      furtherTraining: 'He provides critical, data-driven assurance to the Board Audit & Risk Committee, safeguarding the organization\'s integrity and long-term stability.',
      email: '',
      phone: ''
    },
    {
      id: 20,
      name: 'ESTHER NGARUIYA',
      role: 'Head of Strategy',
      department: 'Strategy',
      category: 'senior-management',
      image: estherImage,
      bio: 'Head of Strategy',
      experience: 'Esther Ngaruiya is a strategy, business transformation and analytics professional with 12 years of experience across insurance and consulting. Her expertise spans strategic planning, performance management, portfolio management, business transformation and data-driven decision-making. Esther has extensive experience leading enterprise strategic initiatives, driving business transformation, strengthening performance management, and leveraging data and insights to enable informed decision-making, enhance business performance and drive sustainable growth.',
      education: 'She holds an MSc in Data Science & Analytics from Strathmore University and a BSc in Actuarial Science from the University of Nairobi.',
      professionalQualifications: '',
      furtherTraining: 'She has completed professional training in business management, project management and analytics.',
      email: '',
      phone: ''
    }
  ]

  const openModal = (member) => {
    setSelectedMember(member)
    document.body.style.overflow = 'hidden'
    // Scroll page to top when modal opens
    window.scrollTo({ top: 0, behavior: 'instant' })
  }

  const closeModal = () => {
    setSelectedMember(null)
    document.body.style.overflow = 'unset'
  }

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape' && selectedMember) {
        closeModal()
      }
    }

    document.addEventListener('keydown', handleEscape)
    return () => document.removeEventListener('keydown', handleEscape)
  }, [selectedMember])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true)
          }
        })
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current)
      }
    }
  }, [])

  return (
    <section className="team-section" ref={sectionRef}>
      <div className={`team-banner${isVisible ? ' is-in' : ''}`}>
        <img
          className="team-banner-image"
          src={teamBannerImage}
          alt="Professionals collaborating in a modern office"
          loading="eager"
        />
        <div className="team-banner-shade" aria-hidden="true" />
        <div className="team-banner-content">
          <p className="team-kicker">Leadership</p>
          <h1 className="team-title">
            <span className="title-line-1">Meet our</span>
            <span className="title-line-2">Team</span>
          </h1>
          <p className="team-subtitle">
            The quality of our leadership is fundamental to the growth and success of our business and we are committed to investing in the development of our senior management and potential future managers.
          </p>
        </div>
      </div>

      <div className="container">
        <div className="team-tabs-wrap">
          <div className="team-tabs" role="tablist" aria-label="Team groups">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'board-of-directors'}
              className={`team-tab${activeTab === 'board-of-directors' ? ' active' : ''}`}
              onClick={() => setActiveTab('board-of-directors')}
            >
              Board of Directors
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'senior-management'}
              className={`team-tab${activeTab === 'senior-management' ? ' active' : ''}`}
              onClick={() => setActiveTab('senior-management')}
            >
              Senior Management
            </button>
          </div>
        </div>

        <h2 className="team-section-heading">
          {activeTab === 'board-of-directors' ? 'Board of Directors' : 'Senior Management'}
        </h2>

        <div className="team-grid">
          {teamMembers
            .filter(member => member.category === activeTab)
            .map((member, index) => (
            <div
              key={member.id}
              className={`team-card ${isVisible ? 'visible' : ''}`}
              style={{ '--delay': `${index * 0.1}s` }}
            >
              <div className="team-card-inner">
                <div
                  className={`team-image-wrapper${member.category === 'board-of-directors' ? ' is-static' : ''}`}
                  onClick={member.category === 'board-of-directors' ? undefined : () => openModal(member)}
                >
                  {member.image ? (
                    <img 
                      src={member.image} 
                      alt={member.name} 
                      className="team-member-image"
                      style={member.imageStyle}
                      loading="lazy"
                      decoding="async"
                    />
                  ) : (
                    <div className="team-image-placeholder">
                      <span className="placeholder-icon">👤</span>
                    </div>
                  )}
                  {member.category !== 'board-of-directors' && (
                    <div className="team-image-overlay">
                      <span className="view-bio-text">View Bio</span>
                    </div>
                  )}
                </div>
                <div className="team-card-content">
                  <div className="team-member-name-wrapper">
                    <h3 className="team-member-name">{member.name}</h3>
                  </div>
                  <div className="team-member-role-badge">
                    <span className="team-member-role">{member.role}</span>
                  </div>
                </div>
                <div className="team-card-background"></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bio Modal */}
      {selectedMember && (
        <div className="team-modal-overlay" onClick={closeModal}>
          <div className="team-modal" onClick={(e) => e.stopPropagation()}>
            <button className="team-modal-close" onClick={closeModal} aria-label="Close modal">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="18" y1="6" x2="6" y2="18"/>
                <line x1="6" y1="6" x2="18" y2="18"/>
              </svg>
            </button>
            <div className="team-modal-content">
              <div className="team-modal-image-section">
                {selectedMember.image ? (
                  <img 
                    src={selectedMember.image} 
                    alt={selectedMember.name} 
                    className="team-modal-image"
                    style={selectedMember.imageStyle}
                    loading="eager"
                    decoding="async"
                  />
                ) : (
                  <div className="team-modal-image-placeholder">
                    <span className="modal-placeholder-icon">👤</span>
                  </div>
                )}
              </div>
              <div className="team-modal-info">
                <div className="team-modal-header">
                  <h2 className="team-modal-name">{displayName(selectedMember.name)}</h2>
                  <p className="team-modal-role-text">{selectedMember.role}</p>
                </div>
                <div className="team-modal-bio-content">
                  {selectedMember.experience && (
                    <div className="team-modal-bio-section">
                      <strong>Experience:</strong> {selectedMember.experience}
                    </div>
                  )}
                  {selectedMember.education && (
                    <div className="team-modal-bio-section">
                      <strong>Education:</strong> {selectedMember.education}
                    </div>
                  )}
                  {selectedMember.professionalQualifications && (
                    <div className="team-modal-bio-section">
                      <strong>Professional Qualifications:</strong> {selectedMember.professionalQualifications}
                    </div>
                  )}
                  {selectedMember.furtherTraining && (
                    <div className="team-modal-bio-section">
                      <strong>Further Training:</strong> {selectedMember.furtherTraining}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

export default Team
