# AGC Backend

This backend provides a modular Express API for the AGC dashboard.

## Endpoints

- GET /health
- POST /auth/login
- POST /auth/register
- GET /auth/me
- POST /auth/logout
- GET /plants, /sensors, /equipment, /alerts, /maintenance, /reports
- POST/PUT/DELETE on the same resource routes

## Environment

Copy .env.example to .env and fill in your Supabase values.

## Run

npm install
npm run dev:server
