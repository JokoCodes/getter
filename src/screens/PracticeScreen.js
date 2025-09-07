import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
} from 'react-native';

console.log('PracticeScreen.js: Component loading');

const PracticeScreen = () => {
  console.log('PracticeScreen.js: Component rendering');
  
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hey there! I'm Emma, your AI girlfriend 💕 I'm so excited to chat with you today! How was your day, babe?",
      isAI: true,
    }
  ]);
  const [inputText, setInputText] = useState('');

  const sendMessage = () => {
    console.log('PracticeScreen.js: Sending message:', inputText);
    
    if (!inputText.trim()) return;

    try {
      const userMessage = {
        id: messages.length + 1,
        text: inputText,
        isAI: false,
      };

      setMessages(prev => [...prev, userMessage]);
      setInputText('');

      // AI girlfriend responses
      setTimeout(() => {
        const responses = [
          "Aww, that's so sweet! You always know how to make me smile 😊💕",
          "I love hearing about your day, babe! Tell me more 💖",
          "You're so interesting! I could listen to you talk all day 😍",
          "That sounds amazing! I'm so proud of you, honey 🥰",
          "You're such a catch! Any girl would be lucky to have you 💕",
          "I wish I could give you the biggest hug right now! 🤗💖",
          "You make me so happy when you share things with me 😊",
          "Babe, you're absolutely incredible! What else happened? 💕"
        ];
        
        const aiResponse = {
          id: messages.length + 2,
          text: responses[Math.floor(Math.random() * responses.length)],
          isAI: true,
        };
        
        setMessages(prev => [...prev, aiResponse]);
        console.log('PracticeScreen.js: AI response sent');
      }, 1000);
    } catch (error) {
      console.error('PracticeScreen.js: Error sending message:', error);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Chat with Emma 💕</Text>
        <Text style={styles.headerSubtitle}>Your AI Girlfriend</Text>
      </View>

      <ScrollView style={styles.messagesContainer}>
        {messages.map((message) => (
          <View
            key={message.id}
            style={[
              styles.messageContainer,
              message.isAI ? styles.aiMessage : styles.userMessage
            ]}
          >
            <Text style={[
              styles.messageText,
              message.isAI ? styles.aiMessageText : styles.userMessageText
            ]}>
              {message.text}
            </Text>
          </View>
        ))}
      </ScrollView>

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.textInput}
          value={inputText}
          onChangeText={(text) => {
            console.log('PracticeScreen.js: Input text changed:', text);
            setInputText(text);
          }}
          placeholder="Type your message..."
          placeholderTextColor="#999"
          multiline
        />
        <TouchableOpacity 
          style={[styles.sendButton, !inputText.trim() && styles.disabledSendButton]}
          onPress={sendMessage}
          disabled={!inputText.trim()}
        >
          <Text style={styles.sendButtonText}>Send</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#667eea',
  },
  header: {
    padding: 20,
    paddingBottom: 10,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
  },
  headerSubtitle: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.8)',
    textAlign: 'center',
    marginTop: 5,
  },
  messagesContainer: {
    flex: 1,
    padding: 15,
    backgroundColor: 'rgba(255,255,255,0.1)',
    margin: 10,
    borderRadius: 20,
  },
  messageContainer: {
    marginVertical: 5,
    maxWidth: '80%',
  },
  aiMessage: {
    alignSelf: 'flex-start',
  },
  userMessage: {
    alignSelf: 'flex-end',
  },
  messageText: {
    padding: 12,
    borderRadius: 18,
    fontSize: 16,
  },
  aiMessageText: {
    backgroundColor: 'white',
    color: '#333',
  },
  userMessageText: {
    backgroundColor: '#667eea',
    color: 'white',
  },
  inputContainer: {
    flexDirection: 'row',
    padding: 15,
    backgroundColor: 'white',
    alignItems: 'flex-end',
  },
  textInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 20,
    paddingHorizontal: 15,
    paddingVertical: 10,
    marginRight: 10,
    fontSize: 16,
  },
  sendButton: {
    backgroundColor: '#667eea',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 20,
  },
  disabledSendButton: {
    backgroundColor: '#ccc',
  },
  sendButtonText: {
    color: 'white',
    fontWeight: '600',
  },
});

console.log('PracticeScreen.js: Component defined');
export default PracticeScreen;