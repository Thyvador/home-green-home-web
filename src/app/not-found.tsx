'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { i18n, Locale } from '../i18n/i18n-config'

type Dictionary = {
  notFoundTitle: string
  notFoundPun: string
  goToHomePage: string
}

export default function NotFound() {
  const [dict, setDict] = useState<Dictionary | null>(null)
  const [lang, setLang] = useState<Locale>(i18n.defaultLocale)

  useEffect(() => {
    const pathname = window.location.pathname
    const langSegment = pathname.split('/')[1]

    const currentLang: Locale = [...i18n.locales].includes(langSegment as Locale)
      ? langSegment as Locale
      : i18n.defaultLocale

    setLang(currentLang)

    import(`../i18n/translations/${currentLang}.json`).then((module) => {
      setDict(module.default)
    })
  }, [])

  const containerStyle = {
    display: 'flex',
    flexDirection: 'column' as const,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '100vh',
    textAlign: 'center' as const,
    padding: '20px',
    backgroundColor: '#F5FBF7',
  };

  const h1Style = {
    fontSize: '6rem',
    margin: '0',
    color: '#056B5C',
    fontWeight: 'bold',
  };

  const punStyle = {
    fontSize: '1.5rem',
    margin: '10px 0 30px 0',
    color: '#333333',
  };

  const linkStyle = {
    display: 'inline-block',
    padding: '15px 30px',
    backgroundColor: '#FF7F11',
    color: '#fff',
    textDecoration: 'none',
    borderRadius: '5px',
    fontSize: '1.2rem',
    transition: 'background-color 0.3s',
  };



  if (!dict) {
    return <div style={containerStyle}>Loading...</div>
  }

  return (
    <div style={containerStyle}>
      <img src="/icon.png" alt="Home Green Home icon" style={{ width: '100px', height: '100px', margin: '0 auto 20px auto' }} />
      <h1 style={h1Style}>{dict.notFoundTitle}</h1>
      <p style={punStyle}>{dict.notFoundPun}</p>
      <Link href={`/${lang}/`} style={linkStyle}>
        {dict.goToHomePage}
      </Link>
    </div>
  )
}