import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';

console.log('AnalyzeScreen.js: Component loading');

const AnalyzeScreen = () => {
  console.log('AnalyzeScreen.js: Component rendering');
  
  const [analysis, setAnalysis] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const analyzeConversation = () => {
    console.log('AnalyzeScreen.js: Starting analysis');
    
    setIsAnalyzing(true);
    
    try {
      // Simulate analysis
      setTimeout(() => {
        const mockAnalysis = {
          assessment: "Good conversation flow! 👍",
          suggestions: [
            "Try asking more open-ended questions to keep them talking",
            "Share a personal story related to what they mentioned",
            "Use their name in your next message to create connection"
          ],
          nextMessage: "That sounds really interesting! What got you into that? I've always been curious about that myself."
        };
        
        setAnalysis(mockAnalysis);
        setIsAnalyzing(false);
        console.log('AnalyzeScreen.js: Analysis completed');
      }, 2000);
    } catch (error) {
      console.error('AnalyzeScreen.js: Error during analysis:', error);
      setIsAnalyzing(false);
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView style={styles.content}>
        <Text style={styles.title}>Screenshot Analysis</Text>
        <Text style={styles.subtitle}>Analyze your conversation for better advice</Text>

        <View style={styles.uploadContainer}>
          <Text style={styles.uploadText}>📱 Screenshot Analysis</Text>
          <Text style={styles.uploadSubtext}>
            For now, we'll provide general analysis. Image upload coming soon!
          </Text>
        </View>

        <TouchableOpacity 
          style={styles.analyzeButton} 
          onPress={analyzeConversation}
          disabled={isAnalyzing}
        >
          <Text style={styles.analyzeButtonText}>
            {isAnalyzing ? 'Analyzing... 🤖' : 'Get Analysis 🔍'}
          </Text>
        </TouchableOpacity>

        {analysis && (
          <View style={styles.analysisContainer}>
            <Text style={styles.analysisTitle}>Analysis Results:</Text>
            
            <View style={styles.assessmentSection}>
              <Text style={styles.assessmentText}>{analysis.assessment}</Text>
            </View>

            <View style={styles.suggestionsSection}>
              <Text style={styles.sectionTitle}>💡 Suggestions:</Text>
              {analysis.suggestions.map((suggestion, index) => (
                <Text key={index} style={styles.suggestionItem}>• {suggestion}</Text>
              ))}
            </View>

            <View style={styles.nextMessageSection}>
              <Text style={styles.sectionTitle}>💬 Suggested Next Message:</Text>
              <Text style={styles.nextMessageText}>"{analysis.nextMessage}"</Text>
            </View>
          </View>
        )}

        <View style={styles.tipsContainer}>
          <Text style={styles.tipsTitle}>📋 Coming Soon:</Text>
          <Text style={styles.tipText}>• Upload conversation screenshots</Text>
          <Text style={styles.tipText}>• AI-powered conversation analysis</Text>
          <Text style={styles.tipText}>• Personalized improvement suggestions</Text>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#4ECDC4',
  },
  content: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.9)',
    textAlign: 'center',
    marginBottom: 30,
  },
  uploadContainer: {
    backgroundColor: 'rgba(255,255,255,0.1)',
    padding: 30,
    borderRadius: 15,
    alignItems: 'center',
    marginBottom: 25,
  },
  uploadText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  uploadSubtext: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 14,
    textAlign: 'center',
  },
  analyzeButton: {
    backgroundColor: 'white',
    padding: 18,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 25,
  },
  analyzeButtonText: {
    color: '#4ECDC4',
    fontSize: 18,
    fontWeight: 'bold',
  },
  analysisContainer: {
    backgroundColor: 'rgba(255,255,255,0.95)',
    padding: 20,
    borderRadius: 15,
    marginBottom: 20,
  },
  analysisTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
    textAlign: 'center',
  },
  assessmentSection: {
    backgroundColor: '#E8F8F5',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
  },
  assessmentText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2C3E50',
    textAlign: 'center',
  },
  suggestionsSection: {
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2C3E50',
    marginBottom: 10,
  },
  suggestionItem: {
    fontSize: 14,
    color: '#34495E',
    lineHeight: 20,
    marginBottom: 5,
  },
  nextMessageSection: {
    backgroundColor: '#FFF3E0',
    padding: 15,
    borderRadius: 10,
  },
  nextMessageText: {
    fontSize: 14,
    color: '#E67E22',
    fontStyle: 'italic',
    lineHeight: 20,
  },
  tipsContainer: {
    backgroundColor: 'rgba(255,255,255,0.1)',
    padding: 20,
    borderRadius: 10,
  },
  tipsTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 10,
  },
  tipText: {
    color: 'rgba(255,255,255,0.9)',
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 5,
  },
});

console.log('AnalyzeScreen.js: Component defined');
export default AnalyzeScreen;