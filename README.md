# Integrating With HubSpot I: Foundations — Practicum

A small Express + Pug app that reads and writes a **custom object** in a HubSpot
test account through the CRM v3 API.

## Custom object list view

<https://app.hubspot.com/contacts/248557918/objects/2-274319038/views/all/list>

## Custom object

**Pet** (`pet`) with four custom properties:

| Property | Label | Type |
|---|---|---|
| `name` | Name | string (primary display property) |
| `pet_species` | Species | string |
| `pet_breed` | Breed | string |
| `pet_age` | Age | number |

The homepage table and the create/update form both use the three string
properties: **Name**, **Species** and **Breed**.

## Routes

| Method | Route | What it does |
|---|---|---|
| GET | `/` | Fetches all Pet records and renders them in a table (`views/homepage.pug`) |
| GET | `/update-cobj` | Renders the create/update form (`views/updates.pug`). With `?id=<recordId>` it pre-fills the form for an update |
| POST | `/update-cobj` | Creates a record (no `id`) or updates one (`id` present), then redirects to `/` |

## Setup

1. Install dependencies:

   ```
   npm install
   ```

2. Create a `.env` file in the project root:

   ```
   HS_SERVICE_KEY=your-token-here
   HS_CUSTOM_OBJECT=2-274319038
   ```

   - `HS_SERVICE_KEY` — the access token for your HubSpot test account.
   - `HS_CUSTOM_OBJECT` — the `objectTypeId` of the Pet custom object.

   `.env` is listed in `.gitignore` and is never committed.

3. Required scopes on the token:

   - `crm.schemas.custom.read`
   - `crm.schemas.custom.write`
   - `crm.objects.custom.read`
   - `crm.objects.custom.write`

4. Run the app:

   ```
   npm start
   ```

   Then open <http://localhost:3000>.

## Verified against a live test account

Built and tested against HubSpot developer test account **248557918**.

- Custom object `Pet` — `objectTypeId` **2-274319038**, fully qualified name
  `p248557918_pet`.
- Records were created and updated through the running app's own form, then read
  back from the CRM v3 API to confirm they persisted (not just rendered in the
  browser).

## Repository history note

Imported from the user-supplied ZIP on 2026-12-28. The archive did not contain Git metadata or intermediate snapshots. This upload is one transparent import, not a reconstruction of earlier commits. The test-account details above are from the supplied archive and were not independently verified during the import.
