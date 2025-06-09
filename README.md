# NestJS Bunny.net TUS File Upload API

This project provides a NestJS API endpoint to securely generate presigned URLs for uploading files to Bunny.net using the TUS protocol for resumable uploads.

---

## Key Features

- Generate secure presigned URLs for file uploads to Bunny.net.
- Support resumable uploads with the TUS protocol.
- API documentation via Swagger (OpenAPI).
- Modular code structure with dedicated services and controllers.
- Configuration via environment variables.

---

## Requirements

- Node.js (v14 or higher)
- NestJS CLI installed
- Bunny.net account with access to Bunny Stream API

---

## Setup and Run

### Setup Environment Variables

This project includes a `.env.example` file that lists all required environment variables.

To set up your environment variables, follow these steps:

1. Copy `.env.example` to `.env`:

   ```bash
   cp .env.example .env

### Clone the Repository
git clone https://github.com/IslamAhmed0/bunny-tus-upload.git
cd bunny-tus-upload

### Install Dependencies
npm install

### Run the Project
npm run start:dev
