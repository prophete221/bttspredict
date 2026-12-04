# FTP deploy queue recovery — 2026-12-04

A one-time, code-only recovery marker was pushed to release a stale scheduled FTP deployment queue after the promotional-pages PR had passed tests, lint, typecheck and static build.

This file is operational documentation only. It does not change application code, public routes, prediction data, affiliate destinations, or the generated site content.

The recovery marker must be present on a repository-owner push so the workflow's guarded concurrency recovery can cancel the stale run and let the queued code-only FTP deploy proceed.
