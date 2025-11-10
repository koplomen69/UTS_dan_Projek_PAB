⚙️ Installation
1. Clone the Repository
bash
git clone https://github.com/your-username/animeapp.git
cd animeapp
2. Install Dependencies
Using npm:

bash
npm install
Or using yarn:

bash
yarn install
3. Install iOS Dependencies (Mac users only)
bash
cd ios
pod install
cd ..
4. Set Up Development Environment
For React Native CLI:

bash
npx react-native start
For Expo Go:

bash
npx expo start
🏃‍♂️ Running the App
Android
bash
# Using React Native CLI
npx react-native run-android

# Using Expo
npx expo start --android
iOS (Mac only)
bash
# Using React Native CLI
npx react-native run-ios

# Using Expo
npx expo start --ios
📁 Project Structure
text
animeapp/
├── component/              # Reusable components
│   └── Header.js          # Custom header with theme toggle
├── screens/               # App screens
│   ├── HomeScreen.js      # Top anime list
│   ├── SearchScreen.js    # Search functionality
│   └── DetailScreen.js    # Anime details
├── hooks/                 # Custom React hooks
│   ├── useAnime.js        # Top anime data hook
│   └── useSearchAnime.js  # Search anime hook
├── App.js                 # Main app component
└── package.json          # Dependencies and scripts