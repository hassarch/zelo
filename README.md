# 🤝 Zelo - Local Helper Connect

A modern community-driven mobile app connecting people who need help with those willing to lend a hand. Built with React Native, Expo, TypeScript, and Supabase.

## ✨ Features

### 🔍 **Dual Role System**
- **Helper Mode**: Browse and accept tasks from your community
- **Seeker Mode**: Post requests and get help from neighbors

### 📋 **Task Management**
- Create detailed help requests with categories and urgency levels
- Set rewards to incentivize helpers
- Real-time status updates (open, accepted, completed)
- Auto-hide accepted requests after 5 minutes

### 💬 **Communication**
- Built-in chat system for seamless coordination
- Direct messaging between seekers and helpers
- Real-time notifications

### 🎨 **Modern UI/UX**
- Beautiful native mobile design
- Smooth animations and transitions
- Vibrant purple gradient theme
- iOS and Android support

### 🗺️ **Location Features**
- Location-based task discovery
- Distance calculation for nearby requests
- Interactive map view

### 🔐 **Authentication & Security**
- Secure authentication with Supabase
- Profile management
- Onboarding flow for new users
- Protected routes and data

### 📊 **User Profiles**
- Track completed tasks and ratings
- View request history
- Customizable profile settings
- Activity statistics

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- Expo CLI
- Supabase account
- iOS Simulator (Mac) or Android Emulator

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd zelo
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   
   Copy `.env.example` to `.env` and fill in your Supabase credentials:
   ```env
   EXPO_PUBLIC_SUPABASE_URL=https://your_project_id.supabase.co
   EXPO_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key_here
   ```

4. **Set up Supabase**
   
   Create the following tables in your Supabase project:
   
   - `profiles` - User profiles
   - `help_requests` - Help requests/tasks
   - `messages` - Chat messages
   - `notifications` - User notifications

5. **Start the development server**
   ```bash
   npm start
   ```

6. **Run on device/simulator**
   ```bash
   # iOS
   npm run ios
   
   # Android
   npm run android
   
   # Web
   npm run web
   ```

## 🏗️ Tech Stack

### Frontend
- **React Native** - Mobile framework
- **Expo** - Development platform
- **TypeScript** - Type safety
- **React Navigation** - Navigation
- **React Native Maps** - Map integration
- **Expo Location** - Location services

### Backend
- **Supabase** - Backend as a Service
  - PostgreSQL database
  - Authentication
  - Real-time subscriptions
  - Row Level Security (RLS)

## 📁 Project Structure

```
zelo/
├── src/
│   ├── screens/          # Screen components
│   │   ├── LoginScreen.tsx
│   │   ├── SignUpScreen.tsx
│   │   ├── DashboardScreen.tsx
│   │   ├── CreateRequestScreen.tsx
│   │   ├── RequestDetailScreen.tsx
│   │   ├── ProfileScreen.tsx
│   │   ├── OnboardingScreen.tsx
│   │   └── SettingsScreen.tsx
│   ├── contexts/         # React contexts
│   │   ├── AppContext.tsx
│   │   └── AuthContext.tsx
│   ├── lib/              # Utility functions
│   │   └── supabase.ts
│   └── types/            # TypeScript types
│       └── index.ts
├── App.tsx               # Main app component
├── app.json              # Expo configuration
└── package.json          # Dependencies
```

## 🎯 Key Features

### Task Categories
- 🛒 **Errands** - Shopping, pickups, deliveries
- 📦 **Delivery** - Package handling
- 🏠 **Moving Help** - Furniture, boxes
- 💻 **Tech Support** - Computer help, setup
- 🧹 **Cleaning** - House cleaning, organization
- 🐕 **Pet Care** - Walking, sitting
- ✨ **Other** - Miscellaneous tasks

### Urgency Levels
- **Low** - Can wait a few days
- **Medium** - Needed within 24-48 hours
- **High** - Needed today
- **Urgent** - Needed ASAP (highlighted in red)

### Request Lifecycle
1. **Open** - Available for helpers to accept
2. **Accepted** - Helper assigned
3. **In Progress** - Work being done
4. **Completed** - Task finished

## 🔒 Security Features

- Row Level Security (RLS) policies in Supabase
- Protected routes with authentication guards
- Onboarding and setup guards
- Secure API calls with authentication tokens

## 📱 Building for Production

### iOS
```bash
npm run build:ios
```

### Android
```bash
npm run build:android
```

## 🧪 Development

```bash
# Start development server
npm start

# Run on iOS
npm run ios

# Run on Android
npm run android

# Run on web
npm run web
```

## 🙏 Acknowledgments

- [Expo](https://expo.dev/) - Mobile development platform
- [Supabase](https://supabase.com/) - Backend infrastructure
- [React Navigation](https://reactnavigation.org/) - Navigation solution
- [React Native](https://reactnative.dev/) - Mobile framework

---

**Made with ❤️ for building stronger communities**
