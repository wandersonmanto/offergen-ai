export default function Footer() {
  return (
    <footer className="hidden md:flex flex-col items-center justify-center w-full py-8 px-margin-desktop mt-auto bg-surface-container-low border-t border-outline-variant">
      <h3 className="font-headline-sm text-headline-sm text-primary mb-2">OfferGen AI</h3>
      <p className="font-body-md text-body-md text-on-surface-variant mb-4 opacity-80">
        © {new Date().getFullYear()} OfferGen AI. Gerador de ofertas para WhatsApp.
      </p>
    </footer>
  )
}
