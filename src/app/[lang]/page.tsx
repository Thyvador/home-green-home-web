import Link from 'next/link';
import { getDictionary } from '../../i18n/get-dictionary';
import { Locale } from '../../i18n/i18n-config';

export default async function HomePage({ params: { lang } }: { params: { lang: Locale } }) {
  const dict = await getDictionary(lang);

  const heroStyle = {
    textAlign: 'center' as const,
    padding: '100px 20px',
    backgroundColor: '#f5fbf7',
  };

  const sectionStyle = {
    padding: '60px 20px',
    textAlign: 'center' as const,
  };

  const h1Style = {
    fontSize: '3rem',
    margin: '0 0 20px 0',
    color: '#056B5C',
  };

  const h2Style = {
    fontSize: '2rem',
    margin: '0 0 40px 0',
    color: '#056B5C',
  };

  const pStyle = {
    fontSize: '1.2rem',
    lineHeight: '1.6',
    maxWidth: '800px',
    margin: '0 auto 40px auto',
  };

  const ctaButtonStyle = {
    display: 'inline-block',
    padding: '15px 30px',
    backgroundColor: '#FF7F11',
    color: '#fff',
    textDecoration: 'none',
    borderRadius: '5px',
    fontSize: '1.2rem',
  };

  const stepsContainerStyle = {
    display: 'flex',
    justifyContent: 'center',
    gap: '40px',
    flexWrap: 'wrap' as const,
  };

  const stepStyle = {
    maxWidth: '300px',
  };

  return (
    <div>
      <header style={heroStyle}>
        <h1 style={h1Style}>{dict.heroTitle}</h1>
        <p style={pStyle}>{dict.heroSubtitle}</p>
        <Link href={`/${lang}/register`} style={ctaButtonStyle}>
          {dict.getStarted}
        </Link>
      </header>

      <section style={sectionStyle}>
        <h2 style={h2Style}>{dict.howItWorksTitle}</h2>
        <div style={stepsContainerStyle}>
          <div style={stepStyle}>
            <h3>{dict.step1Title}</h3>
            <p>{dict.step1Text}</p>
          </div>
          <div style={stepStyle}>
            <h3>{dict.step2Title}</h3>
            <p>{dict.step2Text}</p>
          </div>
          <div style={stepStyle}>
            <h3>{dict.step3Title}</h3>
            <p>{dict.step3Text}</p>
          </div>
        </div>
      </section>

      <section style={{ ...sectionStyle, backgroundColor: '#f5fbf7' }}>
        <h2 style={h2Style}>{dict.missionTitle}</h2>
        <p style={pStyle}>{dict.missionText}</p>
      </section>

      <footer style={{...sectionStyle, padding: '20px', backgroundColor: '#333', color: '#fff'}}>
        <p>{dict.copyright}</p>
      </footer>
    </div>
  );
}
