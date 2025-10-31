# Highway Delite Assignment - Experience Booking System

![Build Status](https://img.shields.io/badge/build-passing-brightgreen)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?logo=typescript&logoColor=white)
![Next.js](https://img.shields.io/badge/Next.js-000000?logo=next.js&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?logo=express&logoColor=white)
![License](https://img.shields.io/badge/license-MIT-blue.svg)

A full-stack booking management system for experiences and activities. Built with Next.js frontend and Express.js backend, featuring real-time booking capabilities, date selection, and comprehensive experience management.

## 📋 Table of Contents

- [Motivation](#motivation)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Installation & Setup](#installation--setup)
- [Usage](#usage)
- [Folder Structure](#folder-structure)
- [API Documentation](#api-documentation)
- [Contributing](#contributing)
- [License](#license)
- [Contact](#contact)

## 🎯 Motivation

This project was developed as part of the Highway Delite technical assignment to demonstrate:

- **Full-Stack Development**: End-to-end implementation of a booking system with separate frontend and backend
- **Scalable Architecture**: Modular design following MVC pattern with controllers, models, and routes
- **Real-World Application**: Solving the complex problem of experience booking with date management and slot allocation
- **Modern Tech Stack**: Leveraging cutting-edge technologies like Next.js 15, TypeScript, and Express
- **Professional Code Quality**: Clean, maintainable, and well-structured codebase following industry best practices

The application provides a seamless booking experience for users to explore, select dates, and confirm bookings for various experiences and activities.

## ✨ Features

### Core Functionality
- **🎫 Experience Management**: Browse and view detailed information about available experiences
- **📅 Dynamic Date Selection**: Select booking dates with real-time availability checking
- **⏰ Slot Management**: Intelligent slot generation and allocation based on dates
- **✅ Booking Confirmation**: Complete booking flow with confirmation system
- **🔄 Multiple Bookings**: Support for booking multiple experiences simultaneously

### Technical Features
- **🚀 Server-Side Rendering**: Next.js for optimized performance and SEO
- **📱 Responsive Design**: Mobile-first design that works on all devices
- **🎨 Modern UI**: Clean interface with Tailwind CSS and PostCSS
- **⚡ Fast API**: Express.js backend with TypeScript for type safety
- **🔧 State Management**: Redux for efficient state handling
- **🎯 Type Safety**: Full TypeScript implementation across the stack

## 🛠️ Tech Stack

### Frontend (`/frontend`)
- **Framework**: Next.js 15.0.3 (React 19)
- **Language**: TypeScript 5.x
- **Styling**: 
  - Tailwind CSS 3.4.1
  - PostCSS 8.x
  - CSS3 (globals.css)
- **State Management**: Redux (@reduxjs/toolkit)
- **HTTP Client**: Axios
- **Linting**: ESLint with Next.js configuration

### Backend (`/backend`)
- **Runtime**: Node.js
- **Framework**: Express.js
- **Language**: TypeScript
- **Build Tool**: TypeScript Compiler (tsc)

### Development Tools
- **Package Manager**: Yarn
- **Version Control**: Git
- **Code Editor**: VS Code (configured with settings)
- **Type Checking**: TypeScript strict mode

## 🚀 Installation & Setup

### Prerequisites

Ensure you have the following installed:
- **Node.js** (v18.0.0 or higher)
- **Yarn** (v1.22.0 or higher)
- **Git** for version control

### Step-by-Step Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/akshatchitransh/Highway_Delite_Assignment-.git
   cd Highway_Delite_Assignment-
   ```

2. **Install Backend Dependencies**
   ```bash
   cd backend
   yarn install
   ```

3. **Install Frontend Dependencies**
   ```bash
   cd ../frontend
   yarn install
   ```

4. **Configure Environment Variables**

   **Backend** (create `backend/.env`):
   ```env
   PORT=5000
   NODE_ENV=development
   ```

   **Frontend** (create `frontend/.env.local`):
   ```env
   NEXT_PUBLIC_API_URL=http://localhost:5000
   ```

5. **Build TypeScript (Backend)**
   ```bash
   cd backend
   yarn build
   ```

### Running the Application

#### Development Mode

**Terminal 1 - Start Backend Server:**
```bash
cd backend
yarn dev
# Backend runs on http://localhost:5000
```

**Terminal 2 - Start Frontend Server:**
```bash
cd frontend
yarn dev
# Frontend runs on http://localhost:3000
```

#### Production Mode

**Build and Start Backend:**
```bash
cd backend
yarn build
yarn start
```

**Build and Start Frontend:**
```bash
cd frontend
yarn build
yarn start
```

6. **Access the Application**
   
   Open your browser and navigate to:
   ```
   http://localhost:3000
   ```

## 📖 Usage

### User Flow

1. **Browse Experiences**
   - View all available experiences on the main page
   - Each experience displays details, pricing, and availability

2. **Select Experience**
   - Click on an experience card to view detailed information
   - See description, images, and booking options

3. **Choose Date & Slots**
   - Select your preferred booking date from the calendar
   - System automatically generates available time slots
   - Choose from available slots based on capacity

4. **Confirm Booking**
   - Review your selection (experience, date, slot)
   - Confirm your booking
   - Receive booking confirmation

### Key Components

#### Experience Card
```typescript
// Displays experience information
- Experience name and description
- Pricing information
- Available dates
- Booking button
```

#### Booking Confirmation Page
```typescript
// Handles booking flow
- Date selection
- Slot availability checking
- Booking confirmation
- Success/error handling
```

#### Search & Filter
```typescript
// Search functionality
- Search experiences by name
- Filter by date availability
- Quick access to bookings
```

## 📁 Folder Structure

```
Highway_Delite_Assignment-/
├── backend/                          # Express.js Backend
│   ├── src/
│   │   ├── controller/              # Business logic controllers
│   │   │   ├── bookingDate.controller.ts    # Date management
│   │   │   ├── bookings.controller.ts       # Booking operations
│   │   │   ├── experience.controller.ts     # Experience CRUD
│   │   │   └── promo.controller.ts          # Promo code handling
│   │   ├── db/                      # Database configuration
│   │   │   └── db.ts                # Database connection
│   │   ├── lib/                     # Utility functions
│   │   │   └── generateSlotsForDay.ts
│   │   ├── model/                   # Data models
│   │   │   ├── booking.model.ts
│   │   │   ├── bookingDate.model.ts
│   │   │   └── experience.model.ts
│   │   ├── routes/                  # API route definitions
│   │   │   ├── bookings.route.ts
│   │   │   └── experience.route.ts
│   │   ├── app.ts                   # Express app setup
│   │   └── index.ts                 # Server entry point
│   ├── .gitignore
│   ├── package.json
│   └── tsconfig.json
│
├── frontend/                         # Next.js Frontend
│   ├── app/                         # Next.js 15 App Router
│   │   ├── booking-confirm/        # Booking confirmation page
│   │   │   └── page.tsx
│   │   ├── experiences/            # Experience pages
│   │   │   └── [experienceId]/
│   │   │       └── checkout/
│   │   │           └── page.tsx
│   │   ├── favicon.ico
│   │   ├── globals.css             # Global styles
│   │   ├── layout.tsx              # Root layout
│   │   └── page.tsx                # Home page
│   ├── components/                  # React components
│   │   ├── checkoutPage.tsx        # Checkout UI
│   │   ├── ExperienceCard.tsx      # Experience display
│   │   ├── ExperienceDetails.tsx   # Detailed view
│   │   ├── Header.tsx              # App header
│   │   ├── MainPage.tsx            # Landing page
│   │   └── SearchBar.tsx           # Search functionality
│   ├── lib/                        # Frontend utilities
│   │   └── apiClient.ts            # API client (Axios)
│   ├── public/                     # Static assets
│   │   └── images/
│   │       ├── file.svg
│   │       ├── globe.svg
│   │       ├── next.svg
│   │       ├── vercel.svg
│   │       └── window.svg
│   ├── store/                      # Redux store
│   │   └── search.ts               # Search state management
│   ├── .eslintrc.json
│   ├── .gitignore
│   ├── eslint.config.mjs
│   ├── next.config.ts
│   ├── package.json
│   ├── postcss.config.mjs
│   ├── README.md
│   └── tsconfig.json
│
└── README.md                        # Project documentation
```

### Architecture Overview

#### Backend Structure (MVC Pattern)
- **Controllers**: Handle HTTP requests and business logic
- **Models**: Define data structures and schema
- **Routes**: Map endpoints to controllers
- **DB**: Database connection and configuration
- **Lib**: Reusable utility functions

#### Frontend Structure (Component-Based)
- **App Router**: Next.js 15 file-based routing
- **Components**: Reusable UI components
- **Store**: Redux state management
- **Lib**: API client and utilities
- **Public**: Static assets and images

## 📡 API Documentation

### Base URL
```
http://localhost:5000
```

### Endpoints

#### Experiences API

| Method | Endpoint | Description | Request Body |
|--------|----------|-------------|--------------|
| GET | `/experiences` | Get all experiences | - |
| POST | `/experiences` | Create multiple experiences | `Experience[]` |
| GET | `/experiences/:id` | Get experience by ID | - |

**Example Response:**
```json
{
  "id": "exp_123",
  "name": "City Walking Tour",
  "description": "Explore the city's hidden gems",
  "price": 2500,
  "duration": "3 hours",
  "availableDates": ["2025-11-01", "2025-11-02"]
}
```

#### Bookings API

| Method | Endpoint | Description | Request Body |
|--------|----------|-------------|--------------|
| POST | `/bookings/:experienceId` | Add booking date | `{ date: string }` |
| POST | `/bookings` | Confirm booking | `BookingDetails` |

**Add Booking Date Request:**
```json
{
  "date": "2025-11-01"
}
```

**Confirm Booking Request:**
```json
{
  "experienceId": "exp_123",
  "date": "2025-11-01",
  "slot": "10:00 AM - 1:00 PM",
  "numberOfPeople": 2
}
```

**Booking Response:**
```json
{
  "success": true,
  "bookingId": "book_456",
  "confirmationNumber": "CONF123456",
  "message": "Booking confirmed successfully"
}
```

### Error Handling

All endpoints return consistent error responses:
```json
{
  "success": false,
  "error": "Error message",
  "statusCode": 400
}
```

## 🎨 Key Features Explained

### 1. Dynamic Slot Generation
The system automatically generates time slots based on:
- Experience duration
- Operating hours
- Existing bookings
- Capacity constraints

```typescript
// lib/generateSlotsForDay.ts
// Generates available slots for a specific date
```

### 2. Booking Flow
1. User selects experience
2. System fetches available dates
3. User picks a date → Slots generated
4. User selects slot → Booking created
5. Confirmation displayed

### 3. State Management
Redux manages global state for:
- Search queries
- Selected experiences
- Booking data
- User preferences

## 🤝 Contributing

Contributions are welcome! Please follow these guidelines:

### Development Workflow

1. **Fork the repository**
   ```bash
   # Click 'Fork' on GitHub
   ```

2. **Create a feature branch**
   ```bash
   git checkout -b feature/amazing-feature
   ```

3. **Make your changes**
   - Follow TypeScript best practices
   - Maintain existing code style
   - Add comments for complex logic
   - Update documentation if needed

4. **Test your changes**
   ```bash
   # Backend
   cd backend && yarn build
   
   # Frontend
   cd frontend && yarn build
   ```

5. **Commit with clear messages**
   ```bash
   git commit -m "feat: add slot availability indicator"
   ```

6. **Push to your fork**
   ```bash
   git push origin feature/amazing-feature
   ```

7. **Open a Pull Request**
   - Describe your changes clearly
   - Reference any related issues
   - Wait for code review

### Code Style Guidelines

- **TypeScript**: Use strict mode, proper typing
- **React**: Functional components with hooks
- **Naming**: camelCase for variables, PascalCase for components
- **Imports**: Organize and group imports logically
- **Comments**: Explain "why", not "what"

### Commit Message Format
```
feat: add new feature
fix: resolve bug
docs: update documentation
style: format code
refactor: restructure code
test: add tests
chore: update dependencies
```

## 📄 License

This project is licensed under the MIT License.

```
MIT License

Copyright (c) 2024 Akshat Chitransh

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## 👤 Contact

**Akshat Chitransh**

- GitHub: [@akshatchitransh](https://github.com/akshatchitransh)
- Project Link: [https://github.com/akshatchitransh/Highway_Delite_Assignment-](https://github.com/akshatchitransh/Highway_Delite_Assignment-)

## 🙏 Acknowledgements

- **Highway Delite** for the opportunity to work on this assignment
- **Next.js Team** for the amazing React framework
- **Vercel** for deployment platform and Next.js development
- **TypeScript Team** for type-safe JavaScript
- **Open Source Community** for the incredible tools and libraries

---

<p align="center">Made with ❤️ for Highway Delite Assignment</p>
<p align="center">⭐ Star this repository if you find it helpful!</p>
