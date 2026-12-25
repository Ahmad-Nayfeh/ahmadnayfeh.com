# Data map

One row per data item. The site has no server, no accounts, no cookies and no visitor statistics.
Classes, from public to most private: C0 public, C1 settings and technical, C2 personal, C3 secret.

| Item | Class | Where stored | Where sent | In device backup | Retention | Who can read it |
|---|---|---|---|---|---|---|
| Light or dark choice (`theme`) | C1 | The visitor's browser, `localStorage` | Nowhere | As the browser does | Until the visitor clears it | The visitor; the web apps under this domain |
| A picture chosen in an experiment | C2 | The memory of the open page | Nowhere | No | Until the page is closed | The visitor |
| Words typed in the search | C1 | The memory of the open page | Nowhere: the index is downloaded once and searched on the device | No | Until the page is closed | The visitor |
| Address and browser of a visitor | C2 | GitHub's logs (GitHub Pages) | GitHub, as with any website | No | GitHub decides | GitHub, not the owner |
| The owner's key (`/admin/`) | C3 | The memory of the open page; the owner's password manager | `api.github.com` only | No | Until the page is closed (D-013) | The owner |
| A draft, or unsaved changes to a published text, with its pictures (`/admin/`) | C1 | The owner's browser, `localStorage` | This public repository, when the owner publishes | As the browser does | Until it is published or deleted | The owner; the web apps under this domain |

Each app under `/apps/` has its own data map in its own repository.
