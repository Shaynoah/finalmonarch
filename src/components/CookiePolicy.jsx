import React from 'react'
import { Link } from 'react-router-dom'
import { CATEGORY_COPY, SITE_COOKIES, THIRD_PARTIES } from '../data/cookies'
import { contact, headOffice } from '../data/contact'
import { openCookieSettings } from '../lib/consent'

const mainPhone = headOffice.phones.find((entry) => entry.main) || headOffice.phones[0]

const CookiePolicy = () => {
  return (
    <section className="cookie-policy">
      <div className="container cookie-policy-wrap">
        <header className="cookie-policy-hero">
          <h1>Cookie Policy</h1>
          <p>How The Monarch Insurance uses cookies on this website, and how you can change that choice.</p>
        </header>

        <article className="cookie-policy-card">
          <h2>What cookies are</h2>
          <p>
            A cookie is a small text file saved on your device when you visit a website, if you allow it. It can tell a browser, such as Chrome or Safari, apart from another browser so the site can remember a choice you already made.
          </p>
          <p>
            Please read this policy to see which cookies this website uses, how to accept or refuse them, and who to contact if you have a question or a complaint. It sits alongside our <Link to="/data-privacy">data privacy policy</Link>.
          </p>
        </article>

        <article className="cookie-policy-card">
          <h2>Why we use cookies</h2>
          <p>
            We use a cookie so we do not have to ask for the same choice on every page. Optional tools, such as the map on the contact page, stay off until you allow them.
          </p>
          <p>
            We do not use cookies to follow your location, to sign you in with Facebook or Gmail, or to place advertising on other websites. Those tools are not running on this site.
          </p>
        </article>

        <article className="cookie-policy-card">
          <h2>Cookies we set and cookies others set</h2>
          <p>
            The cookie named monarch_consent is set by The Monarch Insurance. It records whether you accepted, refused, or limited optional cookies.
          </p>
          <p>
            Other companies can place cookies only after their service is loaded. On this site that means Google, for the map and the typeface, Cloudflare, for the spam check on forms when it is switched on, and Cloudinary, which serves photographs and the logo. Each of those companies explains its own cookies in its privacy notice, linked below.
          </p>
        </article>

        <article className="cookie-policy-card">
          <h2>The kinds of cookies</h2>
          <ol className="cookie-policy-steps">
            <li>
              <strong>Strictly necessary.</strong> These keep the site usable and remember this choice. The consent cookie is one of them. The form spam check, when it is configured, is another.
            </li>
            <li>
              <strong>Preferences.</strong> These would remember a setting you choose, such as a display option. None of these are in use today.
            </li>
            <li>
              <strong>Analytics and marketing.</strong> These would measure visits or support advertising. No analytics or advertising script is loaded today, and none will load unless you allow that category.
            </li>
            <li>
              <strong>Maps.</strong> The contact page can show a Google map. That map, and any cookies it sets, load only if you allow maps or choose to load the map once.
            </li>
          </ol>
        </article>

        <article className="cookie-policy-card">
          <h2>Cookies on this site</h2>
          <div className="cookie-table-wrap">
            <table className="cookie-table">
              <thead>
                <tr>
                  <th scope="col">Cookie</th>
                  <th scope="col">Purpose</th>
                  <th scope="col">Category</th>
                  <th scope="col">How long</th>
                  <th scope="col">More detail</th>
                </tr>
              </thead>
              <tbody>
                {SITE_COOKIES.map((cookie) => {
                  const party = THIRD_PARTIES.find((item) => cookie.provider.startsWith(item.name))
                  return (
                    <tr key={`${cookie.provider}-${cookie.category}`}>
                      <td>{cookie.name}<span className="cookie-table-provider">{cookie.provider}</span></td>
                      <td>{cookie.purpose}</td>
                      <td>{CATEGORY_COPY[cookie.category].label}</td>
                      <td>{cookie.duration}</td>
                      <td>
                        {party ? (
                          <a href={party.href} target="_blank" rel="noopener noreferrer">{party.name} privacy notice</a>
                        ) : (
                          'Set by this website'
                        )}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
          <p className="cookie-policy-note">Rows marked TODO are services whose exact cookie names or lifetimes have not been confirmed.</p>
        </article>

        <article className="cookie-policy-card">
          <h2>How long cookies stay</h2>
          <p>
            <strong>Persistent cookies</strong> remain after you close the browser, until they expire or you delete them. Our consent cookie is persistent and lasts 12 months.
          </p>
          <p>
            <strong>Session cookies</strong> last only while the browser tab is open. This website does not set its own session cookies. A third-party service may use either kind. Where we have not confirmed the lifetime, the table says TODO.
          </p>
        </article>

        <article className="cookie-policy-card">
          <h2>How to manage your choice</h2>
          <p>
            You can refuse optional cookies, or change that decision later. Use the button below, or the banner that appears on your first visit and again if this policy is updated. Most browsers accept cookies unless you tell them not to. Blocking or deleting cookies in the browser will not stop a site from asking again, and switching off the necessary cookie means the map and the banner will not remember you.
          </p>
          <p>
            A plain-language guide to browser controls is published by <a href="https://www.aboutcookies.org/" target="_blank" rel="noopener noreferrer">About Cookies</a>. You can also turn off location access in your device settings. This website does not request your location.
          </p>
          <button type="button" className="cookie-btn cookie-btn-solid" onClick={openCookieSettings}>Cookie settings</button>
        </article>

        <article className="cookie-policy-card">
          <h2>Your consent</h2>
          <p>
            Under Kenya’s Data Protection Act, 2019, we ask before optional cookies are placed. When you arrive, a banner explains the choice. You can accept all, reject all, or pick categories. That choice is stored in the consent cookie.
          </p>
          <p>
            You can delete cookies already stored on your device at any time from your browser. Deleting them does not block future cookies unless you also refuse them in the banner or in your browser settings.
          </p>
        </article>

        <article className="cookie-policy-card">
          <h2>Contact</h2>
          <p>
            Questions or complaints about this notice can go to the data protection contact on our <Link to="/data-privacy">data privacy policy</Link>.
          </p>
          <ul className="cookie-policy-list">
            <li>
              <span>{headOffice.addressLines.join(', ')}</span>
              <span>{headOffice.postalLine}</span>
            </li>
            <li>
              <a href={mainPhone.tel}>{mainPhone.display}</a>
              <span>{contact.email}</span>
            </li>
          </ul>
        </article>

        <article className="cookie-policy-card">
          <h2>Changes to this policy</h2>
          <p>
            Updates are published on this page. If the policy version changes, the banner is shown again so you can make a new choice.
          </p>
          <p className="cookie-policy-note">Last updated: 16 November 2026.</p>
        </article>
      </div>
    </section>
  )
}

export default CookiePolicy
