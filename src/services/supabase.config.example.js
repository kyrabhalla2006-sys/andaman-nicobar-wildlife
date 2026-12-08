/* ==========================================================================
   OPTIONAL PRODUCTION BACKEND CONFIGURATION — SUPABASE TEMPLATE
   Do NOT commit real secret keys into frontend files.
   Copy this file to `supabase.config.js` and supply your public anon key + URL
   when transitioning from the local JSON persistence backend (`server.py`)
   to a hosted Supabase database with Row-Level Security (RLS).
   ========================================================================== */

export const SUPABASE_CONFIG = {
  // Replace with your Supabase Project URL (safe to expose in client apps)
  url: "https://YOUR-PROJECT-REF.supabase.co",

  // Replace with your Supabase Public ANON key ONLY (never service_role key!)
  anonKey: "YOUR_SUPABASE_PUBLIC_ANON_KEY",

  // Storage buckets for moderated community sighting photographs
  buckets: {
    sightingsPending: "sightings-pending-review",
    sightingsVerified: "sightings-verified-public",
  },

  /* Recommended PostgreSQL Tables with Row-Level Security (RLS):
     1. profiles (id, full_name, role CHECK (role IN ('participant','guide','conservation_partner','admin')))
     2. species (id, slug, common_name, scientific_name, categories[], iucn_status, seasonal_calendar jsonb)
     3. sightings (id, species_id, generalised_location, exact_notes_private, verification_status, observer_id)
        -- RLS Policy: public SELECT only returns generalised_location; exact_notes_private restricted to conservation_partner/admin
     4. island_access_restrictions (island_id, status, closure_notice, updated_by)
     5. experiences (id, slug, category_slug, max_capacity, status, organiser_id)
     6. experience_registrations (registration_id, experience_id, user_id, status, public_consent)
        -- Database trigger enforces confirmed_count <= max_capacity automatically
     7. conservation_applications (application_id, initiative_id, applicant_id, status, payload jsonb)
  */
};
