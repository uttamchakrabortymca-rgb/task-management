# 📋 Task Management App

A cross-platform React Native mobile application for managing tasks with **offline-first** support, **Firebase cloud sync**, and **local push notifications**.

---

## Table of Contents

- [Architecture](#architecture)
- [Libraries Used](#libraries-used)
- [How to Run](#how-to-run)
  - [Prerequisites](#prerequisites)
  - [Environment Setup](#environment-setup)
  - [Android](#android)
  - [iOS](#ios)
- [Known Limitations](#known-limitations)

---

## Architecture

The app follows a **layered, feature-based architecture** to keep concerns separated and the codebase maintainable.

```
src/
├── components/        # Reusable global UI components (Buttons, Modals, Cards)
├── config/            # Environment config (react-native-config)
├── features/          # Feature modules (UI screens + Redux slices)
│   ├── addTask/
│   ├── editTask/
│   ├── home/
│   ├── login/
│   ├── settings/
│   ├── signup/
│   └── taskDetails/
├── navigation/        # Stack navigators (Auth + App stacks)
├── repositories/      # Repository pattern — orchestrates DB & Firebase
├── services/
│   ├── database/      # Local SQLite via op-sqlite
│   ├── firebase/      # Firebase Auth + Firestore
│   └── notifications/ # Notifee local + FCM push notifications
├── store/             # Redux Toolkit store + reducers
├── theme/             # Dark/Light theme context + colour tokens
├── types/             # Shared TypeScript interfaces
└── utils/             # Shared helpers & factory functions
```

### Key Design Decisions


#### 1. Offline-First with Sync Queue

All write operations (create / update / delete) are written to the **local SQLite database first**, then a `SyncOperation` record is queued. When connectivity is detected, the `TaskRepository` flushes the queue by uploading each pending operation to Firestore, then pulls the latest remote state back to local storage.

```
User Action
    │
    ▼
SQLite (immediate write)
    │
    ▼
SyncOperation queue (SQLite)
    │  [on connectivity]
    ▼
Firestore (upload pending) → pull remote → merge into SQLite
```

#### 2. Repository Pattern

`TaskRepository` is the single source of truth for all task operations. It abstracts the database, Firebase, and notification layers so that feature screens never talk to those services directly.

#### 3. Feature-Scoped Redux Slices

Each feature owns its Redux slice (`reducers.ts`) and async thunks (`thunk.ts`). The root store simply combines them. This keeps state logic co-located with the UI that uses it.

#### 4. Navigation

Two nested stack navigators — `AuthStack` (Login / Register) and `AppStack` (Home / TaskDetails / AddTask / EditTask / Settings) — are composed in a `RootNavigator` that switches between them based on Firebase auth state.

#### 5. Theming

A React Context-based `ThemeProvider` exposes `theme` (dark | light) and `colors` tokens to every screen. Users can toggle the theme from the Settings screen.

#### 6. Environment Management

`react-native-config` loads environment variables from `.env` files at build time, supporting `development`, `staging`, and `production` configurations without code changes.

#### 7. Reusable Shared UI Components

Global UI components are decoupled from feature-specific logic and placed in `src/components`. These are stateless or presentation-focused components (e.g., buttons, input fields, custom modals, task list cards) built using vanilla styling and theme context to ensure visual consistency across the entire app.

---


## Libraries Used

### Core Framework
| Library | Version | Purpose |
|---|---|---|
| `react` | 19.2.3 | UI rendering |
| `react-native` | 0.86.0 | Cross-platform mobile framework |
| `typescript` | ^5.8.3 | Static type safety |

### Navigation
| Library | Version | Purpose |
|---|---|---|
| `@react-navigation/native` | ^7.0.14 | Navigation container |
| `@react-navigation/native-stack` | ^7.2.0 | Native stack navigator |
| `react-native-screens` | ^4.4.0 | Native screen optimisation |
| `react-native-safe-area-context` | ^5.5.2 | Safe area insets |
| `react-native-gesture-handler` | ^2.20.2 | Gesture support for navigation |

### State Management
| Library | Version | Purpose |
|---|---|---|
| `@reduxjs/toolkit` | ^2.5.1 | Redux slices, thunks, store configuration |
| `react-redux` | ^9.2.0 | React bindings for Redux |

### Local Database
| Library | Version | Purpose |
|---|---|---|
| `@op-engineering/op-sqlite` | ^17.1.2 | High-performance SQLite for React Native |

### Firebase
| Library | Version | Purpose |
|---|---|---|
| `firebase` | ^11.4.0 | Firebase Web SDK (Auth + Firestore) |
| `@react-native-firebase/app` | 25.1.0 | React Native Firebase core |
| `@react-native-firebase/messaging` | ^25.1.0 | Firebase Cloud Messaging (FCM) |

### Notifications
| Library | Version | Purpose |
|---|---|---|
| `@notifee/react-native` | ^9.1.8 | Local notifications + scheduled reminders |
| `@react-native-community/push-notification-ios` | ^1.12.0 | iOS push notification support |

### Networking & Storage
| Library | Version | Purpose |
|---|---|---|
| `@react-native-community/netinfo` | ^11.4.1 | Network connectivity detection |
| `@react-native-async-storage/async-storage` | ^2.1.1 | Key-value persistence |

### UI & UX
| Library | Version | Purpose |
|---|---|---|
| `react-native-vector-icons` | ^10.2.0 | Icon set |
| `@react-native-community/datetimepicker` | ^8.2.0 | Native date/time picker |
| `react-native-bootsplash` | ^7.3.2 | Splash screen management |

### Configuration & Tooling
| Library | Version | Purpose |
|---|---|---|
| `react-native-config` | ^1.6.1 | `.env` environment variables |
| `babel-plugin-module-resolver` | ^5.0.2 | `@/` path alias for imports |
| `eslint` | ^8.19.0 | Linting |
| `prettier` | 2.8.8 | Code formatting |
| `jest` | ^29.6.3 | Unit testing |

---

## How to Run

### Prerequisites

Ensure the following are installed and configured:

| Tool | Minimum Version | Notes |
|---|---|---|
| Node.js | ≥ 22.11.0 | Required by `engines` in `package.json` |
| Yarn | Latest | Package manager used by this project |
| Java JDK | 17 | Required for Android builds |
| Android Studio | Latest | Android SDK + emulator |
| Xcode | 15+ | macOS only, required for iOS builds |
| CocoaPods | ≥ 1.13 | iOS dependency manager (macOS only) |
| Ruby | ≥ 2.6.10 | Required for CocoaPods |

> Refer to the official [React Native Environment Setup](https://reactnative.dev/docs/set-up-your-environment) guide for detailed OS-specific instructions.

---

### Environment Setup

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd task-management
   ```

2. **Install JavaScript dependencies**

   ```bash
   yarn install
   ```

3. **Configure environment variables**

   Copy the example env file and fill in your Firebase project credentials:

   ```bash
   cp .env.example .env
   ```

   Edit `.env` (or create `.env.staging` / `.env.production` for other environments):

   ```env
   ENV_TYPE=development

   FIREBASE_API_KEY=your_api_key
   FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
   FIREBASE_PROJECT_ID=your_project_id
   FIREBASE_STORAGE_BUCKET=your_project.firebasestorage.app
   FIREBASE_MESSAGING_SENDER_ID=your_sender_id
   FIREBASE_APP_ID=your_app_id
   ```

4. **Firebase native configuration**

   - **Android**: Place your `google-services.json` inside `android/app/`.
   - **iOS**: Place your `GoogleService-Info.plist` inside the `ios/<AppName>/` directory and add it to the Xcode project.

---

### Android

#### Development

```bash
# Start the Metro bundler
yarn start

# In a separate terminal, run on connected device or emulator
yarn android
```

#### Staging

```bash
yarn android:staging
```

#### Production

```bash
yarn android:prod
```

> To target a specific device, use:
> ```bash
> yarn android --deviceId <device_id>
> ```
> List connected devices with `adb devices`.

---

### iOS

> iOS builds require macOS with Xcode installed.

1. **Install CocoaPods**

   ```bash
   cd ios && bundle install && bundle exec pod install && cd ..
   ```

2. **Start Metro and run on simulator**

   ```bash
   # Start the Metro bundler
   yarn start

   # In a separate terminal
   yarn ios
   ```

3. **Run on a specific simulator**

   ```bash
   yarn ios --simulator "iPhone 16 Pro"
   ```

4. **Run on a physical device**

   Open `ios/taskManagement.xcworkspace` in Xcode, select your device, and press **Run**.

---

### Additional Scripts

| Command | Description |
|---|---|
| `yarn start` | Start Metro bundler |
| `yarn start:reset` | Start Metro with a clean cache |
| `yarn lint` | Run ESLint |
| `yarn test` | Run Jest unit tests |

---

## Known Limitations

### 1. Conflict Resolution — Last Write Wins
The sync strategy uses a simple **last-write-wins** policy based on the `updatedAt` timestamp. If two devices modify the same task while both offline and then sync, the task with the **later `updatedAt` timestamp wins**. There is no field-level merge or conflict UI.

### 2. No Real-Time Listener (No Firestore `onSnapshot`)
The app **polls** Firestore for remote changes on each manual or lifecycle-triggered sync. It does **not** subscribe to real-time Firestore updates via `onSnapshot`. Changes made on another device will only appear after the next sync cycle.

### 3. Sync Retry Logic is Minimal
Failed sync operations are logged to the console but the `retries` counter on `SyncOperation` is never incremented or acted upon. There is no back-off strategy or maximum retry cap — a permanently failing operation will be re-attempted indefinitely on every sync without escalation.

### 4. Single Entity Type
The sync queue (`sync_operations` table) stores an `entityType` field, but the current implementation exclusively handles `'task'`. Extending sync to other entity types requires additional service wiring.

### 5. No Pagination
`getAllTasks` fetches all tasks for a user in a single SQL query and a single Firestore query. For users with a very large number of tasks, this may cause performance degradation or memory pressure.

### 6. iOS Notification Scheduling Constraints
Scheduled reminders use Notifee's `TIMESTAMP` trigger. Apple restricts background execution, so notifications scheduled for a time that has already passed on the same day are silently dropped (the app handles this by targeting 23:59:59 of the due date, but past end-of-day reminders are skipped entirely).

### 7. FCM on iOS Requires a Physical Device
Firebase Cloud Messaging does **not** work on the iOS Simulator. Push notifications via FCM must be tested on a real iOS device with a valid APNs certificate configured in your Firebase project.

### 8. No Multi-Account / Multi-User Support
Each app instance is bound to a single signed-in Firebase user. Switching between accounts requires signing out and back in; there is no account switcher UI.

### 9. Android-Specific Notification Channel
The notification channel ID `'tasks'` is hard-coded. If the channel settings need to be changed after the first install, Android requires the user to manually update channel settings in the OS notification settings, as channel properties cannot be modified programmatically after creation.

### 10. Environment Variable Security
Firebase credentials are stored in `.env` files and bundled into the app binary via `react-native-config`. While this is standard React Native practice, the keys can be extracted from the APK/IPA. Mitigate this with Firebase App Check and strict Firestore security rules on the backend.

---

## Project Structure at a Glance

```
task-management/
├── android/                  # Android native project
├── ios/                      # iOS native project
├── src/
│   ├── App.tsx               # Root component (Redux + Theme providers)
│   ├── components/           # Reusable global UI components (Cards, Buttons, Modals)
│   ├── config/               # Environment variable access
│   ├── features/             # Screen components + Redux slices
│   ├── navigation/           # React Navigation stack definitions
│   ├── repositories/         # TaskRepository (DB + Firebase + Notifications)
│   ├── services/
│   │   ├── database/         # SQLite service (op-sqlite)
│   │   ├── firebase/         # Auth + Firestore services
│   │   └── notifications/    # Notifee + FCM notification service
│   ├── store/                # Redux store configuration
│   ├── theme/                # Dark/Light theme context
│   ├── types/                # Shared TypeScript types
│   └── utils/                # Helper/factory functions
├── .env                      # Local environment variables (ignored by git)
├── .env.example              # Sample environment variables template
├── babel.config.js           # Babel config with `@/` path alias
├── tsconfig.json             # TypeScript config
└── package.json              # Dependencies and scripts
```

