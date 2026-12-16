-- Isolate all future app relations from the platform-managed public schema.
-- This empty namespace is the only schema exposed via the Data API.
create schema s360_api;
revoke all privileges on schema s360_api from public, anon, authenticated;
-- Future migrations must explicitly grant schema and object privileges and set RLS.
