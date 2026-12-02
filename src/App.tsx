import { ContactCard } from "./ContactCard";
import { BookPage } from "./BookPage";

// chiragdshah.com is a contact card that points to Crestwood Digital (2026-11-26).
// /book is the embedded intro-call page (2026-12-01). Persona links like /book/pmi are
// redirected by netlify.toml before they reach the app, so any other /book/... is a typo
// and gets the intro call too. Every other path shows the card.
function App() {
  const path = window.location.pathname.replace(/\/+$/, "");
  return path === "/book" || path.startsWith("/book/") ? <BookPage /> : <ContactCard />;
}

export default App;
