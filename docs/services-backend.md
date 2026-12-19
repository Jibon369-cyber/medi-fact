# Services Backend Contract

The public site no longer hardcodes departments. It reads them from your backend API (Express/Nest/etc. + MongoDB) and posts appointment requests back to it.

## Environment

Create `.env.local` in this project:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

`NEXT_PUBLIC_API_URL` is the base URL of your backend API (including `/api`, without a trailing slash). If it is omitted, the client defaults to `http://localhost:5000/api`.

## Routes on this site

| Route | Type | What it does |
| --- | --- | --- |
| `/services` | Server component | Fetches `GET /services`, shows stats + searchable/filterable department directory |
| `/services/[slug]` | Server component | Fetches `GET /services/:slug` (falls back to `GET /services`), shows department detail or 404 |
| `/care-journey` | Static | "How care works" steps |
| `/appointment` | Server component + client form | Loads department options from `GET /services`; submits to `POST /appointments` |

## Endpoints expected from the backend

### `GET /services`

Returns published services. The client accepts any of these response shapes:

```json
[ ...services ]
```

```json
{ "services": [ ... ] }
```

```json
{ "data": [ ... ] }
```

Also accepted: `{ "departments": [...] }`, `{ "results": [...] }`, `{ "docs": [...] }`, `{ "items": [...] }`, `{ "success": true, "data": [...] }`.

Records with `published: false`, `isPublished: false`, `active: false`, `visible: false`, or `status: "draft" | "inactive" | "unpublished"` are hidden automatically.

**Service fields used by the UI** (see `docs/services.seed.json` for all nine original departments):

| Field | Required | Notes |
| --- | --- | --- |
| `name` | yes | Also accepts `title`, `serviceName`, `departmentName` |
| `slug` | recommended | Generated from `name` if missing |
| `category` | recommended | Drives filter pills; accepts `specialty`, `group` |
| `description` | recommended | Accepts `summary`, `overview`, `shortDescription` |
| `icon` | no | One of the icon keys below; defaults to `stethoscope` |
| `theme` | no | One of the theme keys below; otherwise chosen from `category` |
| `chips` | no | `string[]` (or comma/newline-separated string) |
| `treats` | no | `string[]`; also accepts `treatments`, `conditions`, `procedures` |
| `specialists` | no | Number (or array of doctors — its length is used); accepts `specialistCount`, `doctors`, `careTeam` |
| `nextAvailable` | no | Also accepts `availability`, `waitingTime` |
| `location` | no | Also accepts `floor`, `where`, `departmentLocation` |
| `keywords` | no | Extra search terms; also accepts `searchTerms` |
| `order` | no | Sort order; accepts `sortOrder`, `displayOrder` |

**Icon keys:** `heart-pulse`, `heart`, `activity`, `brain`, `message-square-heart`, `bone`, `baby`, `flower-2`, `stethoscope`, `ribbon`, `scan-line`, `microscope`, `pill`, `syringe`, `eye`, `ear`, `droplet`, `dna`, `shield-check`, `users`.

**Theme keys:** `rose`, `violet`, `sky`, `amber`, `orange`, `pink`, `emerald`, `teal`, `blue`, `slate`.

### `GET /services/:slug`

Optional single-service endpoint. If it returns 404 or is not implemented, the client automatically falls back to finding the service in `GET /services` by `slug` or `_id`.

### `POST /services` (called from your admin panel)

Use this payload shape when creating a service from admin. `docs/services.seed.json` is an array of ready-to-use payloads.

```json
{
  "slug": "cardiology",
  "name": "Cardiology & Heart Care",
  "category": "Heart & Vascular",
  "description": "Advanced heart screening, interventional cardiology and cardiac rehabilitation, all close to home.",
  "icon": "heart-pulse",
  "chips": ["Heart rhythm", "Blood pressure", "Cardiac rehab"],
  "treats": ["Coronary artery disease", "Heart rhythm disorders"],
  "specialists": 18,
  "nextAvailable": "Tomorrow · 9:30 am",
  "location": "Heart Center · Level 4",
  "keywords": ["heart", "cardio", "cardiac"],
  "theme": "rose",
  "order": 1,
  "published": true
}
```

Example request from admin (adjust URL/headers to your backend):

```bash
curl -X POST http://localhost:5000/api/services \
  -H "Content-Type: application/json" \
  -d @docs/services.seed.json
```

(`docs/services.seed.json` is an array — if your admin endpoint creates one service at a time, loop over it, or adapt it to a bulk endpoint.)

### `POST /appointments`

Called from the browser by `/appointment`, so this endpoint needs CORS enabled for the site's origin (`app.use(cors())` in Express). Body sent:

```json
{
  "name": "Alex Morgan",
  "phone": "(555) 000-0000",
  "departmentId": "665f2c...",
  "departmentName": "Cardiology & Heart Care",
  "preferredTime": "Morning · 8 am–12 pm"
}
```

`departmentId` is the service `_id` (or `id`) returned by `GET /services`; both department fields are `null` when the visitor picks "Not sure — help me choose". If the response is not `2xx`, the UI shows the JSON `message`/`error`/`detail` field (or a generic fallback with the phone number).

## Data flow note

- `GET /services` and `GET /services/:slug` are fetched **server-side** with `cache: "no-store"`.
- Services pages are `force-dynamic`, so newly POSTed services from admin appear on refresh/navigation without rebuilding.
- `POST /appointments` is sent from the browser using `NEXT_PUBLIC_API_URL`, so CORS must allow it.
