# AI-Powered Healthcare Management System

Welcome to the **AI-Powered Healthcare Management System**! This project leverages artificial intelligence and modern web technologies to streamline healthcare workflows, enhance patient outcomes, and provide an intelligent platform for healthcare providers and patients.

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Installation](#installation)
- [Usage](#usage)
- [Contributing](#contributing)
- [License](#license)
- [Contact](#contact)

---

## Overview

This system aims to automate and optimize core healthcare management tasks using AI-driven approaches. It provides modules for patient management, appointment scheduling, medical records, diagnostic assistance, and secure communication between healthcare professionals and patients.

## Features

- **Patient Registration & Management:** Secure onboarding and management of patient profiles.
- **Appointment Scheduling:** Intelligent scheduling and reminders for appointments.
- **Electronic Medical Records (EMR):** Digital storage and retrieval of patient health records.
- **AI Diagnostics:** Preliminary diagnosis suggestions based on patient symptoms and history.
- **Prescription Management:** Doctor-issued prescriptions, tracking, and notifications.
- **Analytics Dashboard:** Visual reports on clinic/hospital performance and patient outcomes.
- **Role-Based Access:** Separate dashboards for doctors, admins, and patients.
- **Secure Messaging:** Encrypted communication between healthcare providers and patients.

## Tech Stack

- **Frontend:** React.js / HTML / CSS / JavaScript
- **Backend:** Node.js / Express.js
- **Database:** MongoDB / SQL (configurable)
- **AI/ML:** Python (TensorFlow / scikit-learn models integrated via API)
- **Authentication:** JWT / OAuth 2.0
- **Other:** RESTful APIs, Docker, Cloud Deployment (optional)

## Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Nafees-khan-29/AI-powered-healthcare-management-system.git
   cd AI-powered-healthcare-management-system
   ```

2. **Install dependencies:**
   - Backend:
     ```bash
     cd backend
     npm install
     ```
   - Frontend:
     ```bash
     cd ../frontend
     npm install
     ```

3. **Configure environment variables:**
   - Create `.env` files in both `backend` and `frontend` directories. Refer to `.env.example` for required variables.

4. **Run the application:**
   - Backend:
     ```bash
     npm start
     ```
   - Frontend:
     ```bash
     npm start
     ```

## Usage

- Access the web application via `http://localhost:3000` after starting both frontend and backend services.
- Register as a patient, doctor, or admin to explore features.
- Use the dashboard to manage appointments, records, and access AI-powered tools.

### DeepSeek / Puter integration (frontend-run recommended)

- For DeepSeek (Puter) operations, the recommended pattern is to perform Puter calls from the user's browser session (frontend) so that Puter authenticates with the user's token and billing occurs client-side.
- The backend can accept DeepSeek evidence when provided by the frontend. This avoids requiring a server-wide `PUTER_AUTH_TOKEN` and simplifies security.
- To enforce client-only Puter usage, set `DISABLE_SERVER_PUTER=true` in `backend/.env`.
- If you want server-side Puter calls (e.g., centralized compute or admin-run processes), set `PUTER_AUTH_TOKEN` in the backend environment and remove `DISABLE_SERVER_PUTER`.

When testing locally, sign in via the Puter SDK on the frontend and make a query to the assistant; the browser will call DeepSeek and provide the generated evidence to the backend for storage and analysis.

## Contributing

Contributions are welcome! Please open issues and submit pull requests for feature additions, bug fixes, or enhancements.

1. Fork the repo.
2. Create your feature branch: `git checkout -b feature/YourFeature`
3. Commit changes: `git commit -m 'Add some feature'`
4. Push to the branch: `git push origin feature/YourFeature`
5. Open a pull request.

## License

This project is licensed under the [MIT License](LICENSE).

## Contact

Created and maintained by:
- [Nafees Khan](https://github.com/Nafees-khan-29)
- [Pruthvi ](https://github.com/Pruthvi-123-prog)
- [MuzammilK3](https://github.com/muzammilk3)

For queries or collaborations, please open an issue or reach out via GitHub.

---

*Empowering healthcare with intelligent, secure, and scalable technology!*
