import { ContactCard } from "./ContactCard";
import { BookPage } from "./BookPage";
import { LinksPage } from "./LinksPage";
import { SpeakingPage } from "./SpeakingPage";

// chiragdshah.com is a contact card that points to Crestwood Digital (2026-11-26).
// /book is the embedded intro-call page (2026-12-01). Persona links like /book/pmi are
// redirected by netlify.toml before they reach the app, so any other /book/... is a typo
// and gets the intro call too. /links is Chirag's copy-and-paste sheet (unlisted);
// /speaking is the speaker page (indexed).
// Every other path shows the card.
function App() {
  const path = window.location.pathname.replace(/\/+$/, "");
  if (path === "/book" || path.startsWith("/book/")) return <BookPage />;
  if (path === "/links") return <LinksPage />;
  if (path === "/speaking") return <SpeakingPage />;
  return <ContactCard />;
}

export default App;
