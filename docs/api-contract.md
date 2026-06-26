# API Contract — Dashboard (Invoices, Seats, Service Requests)

Endpoints the frontend already consumes. The backend must implement these to match
the shapes below. The frontend is wired and will render real data the moment these
return the documented payloads (no frontend changes needed).

## Conventions (apply to every endpoint)

- **Base URL**: `NEXT_PUBLIC_API_BASE_URL` (e.g. `https://api.example.com`). All paths below are appended to it.
- **Auth**: every request sends `Authorization: Bearer <token>`. Endpoints are client-scoped — return only the authenticated client's data.
- **Content type**: `application/json`.
- **Reads only**: all of these are `GET`. No mutations here.
- **Dates**: strings, ISO‑8601 (`"2026-05-01"` or full timestamp). The UI formats them.
- **Amounts**: integer/number in the smallest sensible unit you choose + a `currency` string (e.g. `"PHP"`). UI formats currency.

### Success envelope

Single-object endpoints return `BaseResponse<T>`:

```ts
{
  data: T,
  errors: ErrorResponse[],   // [] on success
  message: string,
  success: boolean           // true on success
}
```

List endpoints return `PaginatedResponse<T>` (envelope around a paged set):

```ts
{
  data: {
    items: T[],
    hasNextPage: boolean,
    hasPreviousPage: boolean,
    pageNumber: number,
    totalCount: number,
    totalPages: number
  },
  errors: ErrorResponse[],
  message: string,
  success: boolean
}
```

### List query params

```ts
pageNumber: number   // 1-based
pageSize:   number
sort?:      string   // "field:direction", e.g. "createdAt:desc"
search?:    string   // free-text query; see "Search & AI fallback" below
```

**Sort is always by date.** Frontend default (sent when caller omits it) is `sort=createdAt:desc`.
List endpoints must default to date‑descending when `sort` is absent. Invoices/seats may sort by their own
date field (`issuedDate`/`assignedDate`) if `createdAt` isn't meaningful — just keep it date‑descending by default.

### Search & AI fallback

All three list endpoints (`GET /invoices`, `GET /seats`, `GET /service-requests`) accept an
optional free-text `search` query param. It is sent only when the user types something — an empty
search is omitted from the query string.

```
GET /invoices?pageNumber=1&pageSize=15&search=pending invoices for March to June
```

**Backend behavior contract:**

1. Attempt to satisfy `search` with native filtering first (your own query logic).
2. If the query **can't** be parsed natively (e.g. natural language like
   `"get my pending invoices for the months of March to June"`), forward the raw query to OpenAI to
   produce a **structured filter**, apply that filter, and set the response's `data.ai` object.
3. Either way, return results in the **same `PaginatedResponse` envelope** (items + paging). AI usage
   never changes the response shape — only whether `data.ai` is present.

**`data.ai` shape** (present only when AI interpreted the query):

```ts
type AiSearchMeta = {
  handledByAi: boolean;            // true when OpenAI interpreted the query
  interpretation?: string | null; // short human-readable summary of the applied filter
};
```

- **Omit `data.ai` entirely** for normal (non-AI) responses — native filtering, or no `search` at all.
- When AI is used, set `handledByAi: true` and include a short `interpretation` string the frontend
  displays, e.g. `"Pending invoices issued Mar–Jun 2026"`.

**Synchronous, single round trip.** The endpoint returns the final paged results plus the `ai` meta in
one response — there is no separate AI call from the client. The frontend shows a blinking AI indicator
while the request is in flight, and a persistent "Interpreted by AI" chip once `data.ai.handledByAi` is
`true`.

Example AI-interpreted response:

```json
{
  "data": {
    "items": [ /* ...invoices... */ ],
    "hasNextPage": false, "hasPreviousPage": false,
    "pageNumber": 1, "totalCount": 4, "totalPages": 1,
    "ai": { "handledByAi": true, "interpretation": "Pending invoices issued Mar–Jun 2026" }
  },
  "errors": [], "message": "OK", "success": true
}
```

### Error contract

On non‑2xx, return either of these (the frontend understands both):

```jsonc
// Preferred
{ "error": { "message": "Human readable reason", "statusCode": 400 } }
```
```ts
// Or the full ErrorResponse shape
{ code, detail, instance, meta, status, title, type }
```

---

## 1. Invoices

### `GET /invoices/preview` — dashboard preview
Returns the most recent invoice and the next upcoming (incoming) invoice. Either may be `null`.

```ts
// BaseResponse<InvoicePreview>
type InvoicePreview = {
  latest: Invoice | null;
  incoming: Invoice | null;
};

type Invoice = {
  id: string;
  invoiceNumber: string;            // e.g. "INV-2026-0518"
  amount: number;                   // e.g. 184500
  currency: string;                 // e.g. "PHP"
  status: "paid" | "pending" | "overdue";
  issuedDate: string;               // ISO date
  dueDate: string;                  // ISO date
};
```

Example:
```json
{
  "data": {
    "latest":   { "id": "inv-1", "invoiceNumber": "INV-2026-0518", "amount": 184500, "currency": "PHP", "status": "paid",    "issuedDate": "2026-05-01", "dueDate": "2026-05-15" },
    "incoming": { "id": "inv-2", "invoiceNumber": "INV-2026-0612", "amount": 192300, "currency": "PHP", "status": "pending", "issuedDate": "2026-06-01", "dueDate": "2026-07-01" }
  },
  "errors": [], "message": "OK", "success": true
}
```

### `GET /invoices?pageNumber=&pageSize=&sort=` — full view
`PaginatedResponse<Invoice>` (same `Invoice` shape as above). Default sort `issuedDate:desc` (or `createdAt:desc`).

---

## 2. Seats

### `GET /seats/preview` — dashboard preview
Aggregate seat counts. `available` is derived on the frontend (`total - used`).

```ts
// BaseResponse<SeatSummary>
type SeatSummary = {
  used: number;    // seats in use
  total: number;   // total seats
};
```

Example:
```json
{ "data": { "used": 18, "total": 25 }, "errors": [], "message": "OK", "success": true }
```

### `GET /seats?pageNumber=&pageSize=&sort=` — full view
`PaginatedResponse<Seat>`. Default sort date‑descending (`assignedDate:desc`).

```ts
type Seat = {
  id: string;
  seatNumber: string;               // e.g. "A-12"
  assignedTo: string | null;        // person name, or null if vacant
  status: "occupied" | "vacant" | "reserved";
  assignedDate: string | null;      // ISO date, or null
};
```

---

## 3. Service Requests

No preview endpoint. The dashboard simply calls the list with `pageNumber=1&pageSize=10`
(sorted by date). The full view uses the same endpoint with paging.

### `GET /service-requests?pageNumber=&pageSize=&sort=`
`PaginatedResponse<ServiceRequest>`. Default sort `createdAt:desc`.

```ts
type ServiceRequest = {
  id: string;
  reference: string;                // e.g. "SR-1042"
  subject: string;
  category: string;                 // free-form; backend owns the taxonomy
  priority: "low" | "medium" | "high" | "urgent";
  status: "open" | "in_progress" | "resolved" | "closed";
  createdAt: string;                // ISO date
};
```

Dashboard call: `GET /service-requests?pageNumber=1&pageSize=10&sort=createdAt:desc`

Example:
```json
{
  "data": {
    "items": [
      { "id": "sr-1042", "reference": "SR-1042", "subject": "Aircon not cooling in Room 7B", "category": "Facilities", "priority": "high", "status": "open", "createdAt": "2026-06-25" }
    ],
    "hasNextPage": true, "hasPreviousPage": false,
    "pageNumber": 1, "totalCount": 42, "totalPages": 5
  },
  "errors": [], "message": "OK", "success": true
}
```

---

## Endpoint summary

| Resource | Endpoint | Returns | Notes |
|---|---|---|---|
| Invoice (dashboard) | `GET /invoices/preview` | `BaseResponse<InvoicePreview>` | latest + incoming, each nullable |
| Invoice (full) | `GET /invoices` | `PaginatedResponse<Invoice>` | paged, date‑desc default |
| Seats (dashboard) | `GET /seats/preview` | `BaseResponse<SeatSummary>` | `{ used, total }` |
| Seats (full) | `GET /seats` | `PaginatedResponse<Seat>` | paged, date‑desc default |
| Service Requests | `GET /service-requests` | `PaginatedResponse<ServiceRequest>` | no preview; dashboard uses `pageNumber=1&pageSize=10` |

Frontend integration lives in `src/api/client/{invoices,seats,service-requests}/` and the
types in `src/types/{invoice,seat,service-request}/`.
