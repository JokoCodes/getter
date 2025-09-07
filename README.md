# Conversation Coach 💬

A mobile app that helps users improve their romantic conversations through AI-powered advice, screenshot analysis, and practice sessions.

## Features

### 🎯 Conversation Advice
- Get personalized tips based on who you're talking to (lady/man)
- Context-aware suggestions for different situations
- Quick tips for keeping conversations engaging

### 📸 Screenshot Analysis
- Upload conversation screenshots for analysis
- AI-powered feedback on conversation flow
- Specific suggestions for improvement
- Recommended next messages

### 💕 AI Practice Partner
- Chat with AI girlfriends with different personalities
- Practice conversation skills in a safe environment
- Three personality types: Friendly Emma, Playful Zoe, Intellectual Sophia

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- Expo CLI (`npm install -g @expo/cli`)
- iOS Simulator or Android Emulator (or Expo Go app on your phone)

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Run on your preferred platform:
```bash
npm run ios     # iOS Simulator
npm run android # Android Emulator
npm run web     # Web browser
```

## Project Structure

```
src/
├── screens/
│   ├── AdviceScreen.js    # Main advice and tips
│   ├── AnalyzeScreen.js   # Screenshot analysis
│   └── PracticeScreen.js  # AI chat practice
```

## Technologies Used

- React Native with Expo
- React Navigation for tab navigation
- Expo Image Picker for screenshot uploads
- Expo Linear Gradient for beautiful UI
- Mock AI responses (ready for real AI integration)

## Future Enhancements

- Real AI integration for screenshot analysis
- More sophisticated conversation analysis
- User progress tracking
- Conversation templates and scenarios
- Voice message practice
- Dating app integration

## Privacy & Security

- No conversation data is stored permanently
- Screenshots are processed locally when possible
- User privacy is prioritized in all features

## Contributing

Feel free to submit issues and enhancement requests!

## License

MIT License - see LICENSE file for details