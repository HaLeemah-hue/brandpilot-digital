import './WhatsAppButton.css'

function WhatsAppButton() {
  const phoneNumber = '2349131132788'
  const message = 'Hello BrandPilot Digital! I would like to make an enquiry about your services.'

  const whatsappLink = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`

  return (
    <a
      href={whatsappLink}
      className="whatsapp-float"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with BrandPilot Digital on WhatsApp"
      title="Chat with us on WhatsApp"
    >
      <svg
        viewBox="0 0 32 32"
        width="30"
        height="30"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M16 .5C7.45.5.5 7.45.5 16c0 2.73.72 5.41 2.08 7.76L.5 31.5l7.93-2.08A15.42 15.42 0 0 0 16 31.5c8.55 0 15.5-6.95 15.5-15.5S24.55.5 16 .5Zm0 28.3c-2.36 0-4.67-.63-6.68-1.83l-.48-.29-4.71 1.24 1.26-4.59-.31-.5A12.78 12.78 0 0 1 3.1 16C3.1 8.88 8.88 3.1 16 3.1S28.9 8.88 28.9 16 23.12 28.8 16 28.8Zm7.02-9.58c-.38-.19-2.23-1.1-2.58-1.22-.35-.13-.6-.19-.85.19-.25.38-.98 1.22-1.2 1.47-.22.25-.44.28-.82.09-.38-.19-1.59-.59-3.03-1.87-1.12-1-1.87-2.23-2.09-2.61-.22-.38-.02-.58.17-.77.17-.17.38-.44.57-.66.19-.22.25-.38.38-.63.13-.25.07-.47-.03-.66-.09-.19-.85-2.05-1.16-2.8-.31-.73-.62-.63-.85-.64h-.73c-.25 0-.66.09-1.01.47-.35.38-1.33 1.3-1.33 3.16s1.36 3.67 1.55 3.92c.19.25 2.67 4.08 6.47 5.72.91.39 1.62.62 2.17.79.91.29 1.74.25 2.4.15.73-.11 2.23-.91 2.55-1.8.32-.89.32-1.65.22-1.8-.1-.16-.35-.25-.73-.44Z" />
      </svg>
    </a>
  )
}

export default WhatsAppButton