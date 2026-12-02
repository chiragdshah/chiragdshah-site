import { ContactCard } from "./ContactCard";
import { BookPage } from "./BookPage";

// chiragdshah.com is a contact card that points to Crestwood Digital (2026-11-26).
// /book is the embedded intro-call page (2026-12-01); every other path shows the card.
function App() {
  const path = window.location.pathname.replace(/\/+$/, "");
  return path === "/book" ? <BookPage /> : <ContactCard />;
}

export default App;
