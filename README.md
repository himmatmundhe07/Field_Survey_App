<div align="center">
  
  <img src="./assets/images/icon.png" alt="Smart Field Logo" width="120" />
  
  # 📋 Smart Field Survey & Inspection App
  
  **A complete, end-to-end React Native application built with Expo to streamline field inspections and data collection.**
  
  [![React Native](https://img.shields.io/badge/React_Native-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactnative.dev/)
  [![Expo](https://img.shields.io/badge/Expo-1B1F23?style=for-the-badge&logo=expo&logoColor=white)](https://expo.dev/)
  [![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)

  ---
</div>

## 🎯 Objective

To build a modern, high-performance React Native application utilizing core **Expo APIs** (`expo-camera`, `expo-contacts`, `expo-location`, `expo-clipboard`) alongside **Expo Router**. The app features a seamless combination of Bottom Tabs and Drawer Navigation, reusable components, and a sleek, dynamic UI that supports both light and dark themes.

---

## ✨ Key Features & Modules

### 1️⃣ Dashboard
The central hub for the field inspector.
- **Custom App Header** for a branded feel.
- **Student Details** & Welcome Screen.
- **Today's Survey Count** for quick daily tracking.
- **Quick Action Cards** to jump instantly into new surveys or history.
- **Recent Survey Summary** displaying the latest activity.

### 2️⃣ Create Survey
The entry point for data collection.
- Capture **Site Name**, **Client Name**, **Description**, **Priority**, and **Date**.
- **Strict Validation**: Required-field validation runs before proceeding to evidence collection.

### 3️⃣ Camera (`expo-camera`)
Capture visual evidence directly within the app.
- **Permission Handling** for smooth onboarding.
- **Loading Indicator** while the camera initializes.
- **Preview Image** with capture time display.
- Options to **Retake** or **Delete** (with confirmation alerts).

### 4️⃣ Location (`expo-location`)
Accurate geolocation tagging for surveys.
- Fetch and display **Latitude, Longitude, and Accuracy**.
- **Refresh Location** to get a more precise fix.
- **One-Tap Copy** of current coordinates to the clipboard with success alerts.

### 5️⃣ Contacts (`expo-contacts`)
Link specific clients or stakeholders to a survey.
- Fetch device contacts (with permission requests).
- **Search & Filter** functionality with a live contact counter.
- **Pull-to-Refresh** to reload newly added contacts.
- Dynamic **Contact Avatars** (using initials).
- Graceful handling of contacts with **'No Number'**.
- **Empty State Screens** for better UX.

### 6️⃣ Clipboard (`expo-clipboard`)
Cross-cutting utility for quick data handling.
- Copy **Survey ID**, **Contact Number**, or **Current Location**.
- **Paste Notes** directly from the clipboard.
- **Clear Clipboard Data** to maintain privacy.

### 7️⃣ Survey Preview
The final review step before committing data.
- Consolidated display of Site Details, Client, Photo, Contact, Location, and Notes.
- **Edit Survey**: Jump back to any previous module.
- **Submit Survey**: Finalize the record.

### 8️⃣ Survey History
A persistent record of all completed work.
- Rendered efficiently using `FlatList`.
- View detailed, read-only survey information.
- **Search** history by Site/Client name.
- **Filter** by Priority (High/Medium/Low).
- **Delete** surveys with confirmation safeguards.

---

## 🗺️ App Architecture & Workflow

<div align="center">
  <img src="<img width="2720" height="2240" alt="field_survey_app_user_flow" src="https://github.com/user-attachments/assets/1b1bb4c8-0e4c-4a64-8d9f-7e1d6d62335e" />
" alt="App Workflow" />
</div>

> **End of a Session:** There's no hard "end" state. It's a continuous loop of `Dashboard → Create → Capture evidence → Preview → Submit → Dashboard`, with History acting as the persistent system of record.

---

## 🧭 Navigation Structure

The app uses a hybrid navigation approach for maximum flexibility:

| Navigation Type | Screens / Modules |
| :--- | :--- |
| **Bottom Tabs** | Dashboard, New Survey, History, Profile |
| **Drawer** | Dashboard, Survey, Camera, Contacts, Location, Clipboard, Settings |

---

## 🛠️ Tech Stack & Concepts

### React Native Core
`View`, `Text`, `Image`, `Button`, `Pressable`, `FlatList`, `ScrollView`, `TextInput`, `Alert`, `ActivityIndicator`, `RefreshControl`, `StyleSheet`.

### Hooks
`useState`, `useEffect`, Custom Context Hooks (`useAuth`, `useSurvey`, `useTheme`).

### Expo Ecosystem
- `expo-router` (File-based routing)
- `expo-camera`
- `expo-contacts`
- `expo-location`
- `expo-clipboard`

---

## 🚀 Getting Started

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed, and the [Expo Go](https://expo.dev/client) app installed on your physical device (or an emulator/simulator setup).

### Installation

1. **Clone the repository** (if applicable):
   ```bash
   git clone <repository-url>
   cd Field_Survey_App
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the Expo development server**:
   ```bash
   npx expo start
   ```

4. **Run on your device**:
   Scan the QR code printed in the terminal using the **Expo Go** app on your Android or iOS device.

---

<div align="center">
  <i>Built with ❤️ using React Native & Expo</i>
</div>
