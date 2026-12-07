import { Footer } from "../home/sections/footer";

const sections = [
  {
    id: "information",
    title: "Information we handle",
    content: (
      <>
        <p>
          The Contrack marketing site does not ask you to create an account or
          submit personal information. If you email us, we receive the email
          address and any information or attachments you choose to include.
        </p>
        <p>
          When you use the Contrack browser extension to inspect a page, it
          needs to read the relevant text and colors of page elements to
          calculate contrast ratios and show suggestions. The extension uses
          this information to provide the scan you requested. You control when
          you use the extension and should review its browser permissions
          before installation.
        </p>
      </>
    ),
  },
  {
    id: "site-data",
    title: "Website requests and fonts",
    content: (
      <>
        <p>
          Like most websites, our hosting provider may receive basic technical
          request details, such as your IP address, browser type, requested
          page, and the time of the request, in order to deliver and secure the
          site.
        </p>
        <p>
          The site loads fonts through Google Fonts. When your browser requests
          those fonts, Google may receive technical information such as your IP
          address. Please refer to Google’s privacy information for details
          about its handling of that information.
        </p>
      </>
    ),
  },
  {
    id: "cookies",
    title: "Cookies and analytics",
    content: (
      <p>
        The marketing pages do not currently use analytics tools or advertising
        cookies. Our hosting provider or third-party services may use
        technology needed to deliver or protect their services.
      </p>
    ),
  },
  {
    id: "use-sharing",
    title: "How information is used and shared",
    content: (
      <p>
        We use messages sent to us to respond to your requests and maintain the
        service. We do not sell personal information. We may disclose
        information when required by law or when reasonably necessary to protect
        the service, our users, or others.
      </p>
    ),
  },
  {
    id: "retention-security",
    title: "Retention and security",
    content: (
      <p>
        We keep correspondence only for as long as needed to respond and
        maintain our records. We take reasonable steps to protect information
        we handle, but no method of online transmission or storage can be
        guaranteed to be completely secure.
      </p>
    ),
  },
  {
    id: "your-choices",
    title: "Your choices",
    content: (
      <p>
        You can choose not to email us, control the extension’s access through
        your browser settings, and uninstall the extension at any time. To ask
        about information you have sent us, contact us using the details below.
      </p>
    ),
  },
  {
    id: "changes",
    title: "Changes to this policy",
    content: (
      <p>
        We may update this policy as Contrack changes. The effective date at
        the top of this page shows when it was most recently revised.
      </p>
    ),
  },
];

export default function PrivacyPolicyPage() {
  return (
    <>
      <div className="w-full flex flex-col items-center px-4 py-3 md:px-5 md:py-5.5">
        <header className="w-full max-w-384 overflow-hidden rounded-[30px] bg-black">
          <nav className="flex h-22.25 items-center justify-between px-4.75 py-5.75 md:px-14.5">
            <a href="/" className="flex items-center gap-1.75" aria-label="Contrack home">
              <img
                src="/images/logo.svg"
                alt=""
                className="size-5 md:size-8.75"
              />
              <span className="text-sm font-semibold tracking-[-0.5px] text-white md:text-xl md:leading-7">
                Contrack
              </span>
            </a>
            <a
              href="/"
              className="rounded-full border border-white/15 px-4 py-2 text-sm font-medium text-white/80 transition hover:border-white/40 hover:text-white"
            >
              Back to home
            </a>
          </nav>

          <div className="px-5 pb-12 pt-5 md:px-14.5 md:pb-20 md:pt-10">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5">
              <span className="size-1.5 rounded-full bg-[#B277FF]" />
              <span className="text-xs font-medium tracking-wide text-white/70">
                YOUR PRIVACY MATTERS
              </span>
            </div>
            <h1 className="max-w-3xl text-[42px] font-semibold leading-tight tracking-[-4%] text-white md:text-[64px]">
              Privacy{" "}
              <span className="bg-linear-[90deg,#00C4FF_0%,#B277FF_55%,#EAFF00_100%] bg-clip-text text-transparent">
                Policy
              </span>
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-[#D6D2D7] md:text-xl md:leading-8">
              A clear overview of the information involved when you visit
              Contrack or use the contrast-checking extension.
            </p>
            <p className="mt-6 text-sm text-white/50">
              Effective date: December 7, 2026
            </p>
          </div>
        </header>
      </div>

      <main className="mx-auto w-full max-w-5xl px-5 pb-32 pt-12 md:px-10 md:pt-20">
        <div className="mb-10 rounded-2xl border border-[#E7E7E7] bg-[#F8FAFC] p-6 md:p-8">
          <p className="text-lg font-medium leading-8 text-black-90 md:text-xl">
            Contrack helps people check color contrast on live websites. This
            policy explains the information that may be involved in using our
            site and extension, and the choices available to you.
          </p>
        </div>

        <nav
          aria-label="Privacy policy sections"
          className="mb-12 flex flex-wrap gap-2.5"
        >
          {sections.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              className="rounded-full border border-[#E7E7E7] px-4 py-2 text-sm font-medium text-black-70 transition hover:border-primary-100 hover:text-primary-100"
            >
              {section.title}
            </a>
          ))}
          <a
            href="#contact"
            className="rounded-full border border-[#E7E7E7] px-4 py-2 text-sm font-medium text-black-70 transition hover:border-primary-100 hover:text-primary-100"
          >
            Contact
          </a>
        </nav>

        <div className="flex flex-col gap-9 md:gap-11">
          {sections.map((section, index) => (
            <section
              key={section.id}
              id={section.id}
              className="scroll-mt-8 border-b border-[#E7E7E7] pb-9 md:pb-11"
            >
              <div className="flex items-start gap-4 md:gap-6">
                <span className="mt-1 flex size-9 shrink-0 items-center justify-center rounded-xl bg-[#F0EDFF] text-sm font-semibold text-primary-100">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="flex flex-col gap-3">
                  <h2 className="text-2xl font-bold tracking-[-2%] text-black-100 md:text-[30px]">
                    {section.title}
                  </h2>
                  <div className="flex flex-col gap-4 text-base leading-7 text-black-70 md:text-lg md:leading-8">
                    {section.content}
                  </div>
                </div>
              </div>
            </section>
          ))}

          <section
            id="contact"
            className="scroll-mt-8 rounded-[24px] bg-linear-[135deg,#F0F1FF_0%,#E7FFFA_55%,#E9E2FF_100%] p-6 md:p-9"
          >
            <h2 className="text-2xl font-bold tracking-[-2%] text-black-100 md:text-[30px]">
              Contact us
            </h2>
            <p className="mt-3 text-base leading-7 text-black-70 md:text-lg">
              Questions about this policy or the information you’ve shared with
              us? Get in touch at{" "}
              <a
                href="mailto:amaopelumi96@gmail.com"
                className="font-semibold text-primary-100 underline decoration-primary-100/40 underline-offset-4"
              >
                amaopelumi96@gmail.com
              </a>
              .
            </p>
          </section>
        </div>
      </main>

      <Footer />
    </>
  );
}
