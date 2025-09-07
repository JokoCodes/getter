import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    TextInput,
} from 'react-native';

console.log('AdviceScreen.js: Component loading');

const AdviceScreen = () => {
    console.log('AdviceScreen.js: Component rendering');
    
    const [selectedGender, setSelectedGender] = useState('');
    const [situation, setSituation] = useState('');
    const [advice, setAdvice] = useState('');

    const conversationTips = {
        general: [
            "Ask open-ended questions that require more than yes/no answers",
            "Show genuine interest in their hobbies and passions",
            "Share personal stories to create connection",
            "Use their name occasionally in conversation",
            "Mirror their communication style and energy level"
        ],
        lady: [
            "Listen actively and remember details from previous conversations",
            "Compliment genuinely on personality traits, not just appearance",
            "Ask about her goals and dreams",
            "Be supportive and encouraging",
            "Show emotional intelligence and empathy"
        ],
        man: [
            "Show appreciation for his interests and expertise",
            "Ask for his opinion on topics he's passionate about",
            "Be direct and clear in your communication",
            "Share your own achievements and goals",
            "Use humor appropriately to lighten the mood"
        ]
    };

    const generateAdvice = () => {
        console.log('AdviceScreen.js: Generating advice');
        try {
            const tips = selectedGender ? conversationTips[selectedGender] : conversationTips.general;
            const randomTip = tips[Math.floor(Math.random() * tips.length)];
            
            let contextualAdvice = `💡 ${randomTip}\n\n`;
            
            if (situation.toLowerCase().includes('first')) {
                contextualAdvice += "For first conversations: Keep it light, ask about interests, and find common ground.";
            } else if (situation.toLowerCase().includes('date')) {
                contextualAdvice += "For dates: Ask about their experiences, share yours, and create memorable moments together.";
            } else if (situation.toLowerCase().includes('text')) {
                contextualAdvice += "For texting: Use emojis appropriately, ask engaging questions, and don't double-text too much.";
            } else {
                contextualAdvice += "Remember: Be authentic, stay curious about them, and let the conversation flow naturally.";
            }
            
            setAdvice(contextualAdvice);
            console.log('AdviceScreen.js: Advice generated successfully');
        } catch (error) {
            console.error('AdviceScreen.js: Error generating advice:', error);
        }
    };

    return (
        <View style={styles.container}>
            <ScrollView style={styles.content}>
                <Text style={styles.title}>Get Conversation Advice</Text>

                <View style={styles.section}>
                    <Text style={styles.label}>Who are you talking to?</Text>
                    <View style={styles.buttonRow}>
                        <TouchableOpacity
                            style={[styles.genderButton, selectedGender === 'lady' && styles.selectedButton]}
                            onPress={() => {
                                console.log('AdviceScreen.js: Lady button pressed');
                                setSelectedGender('lady');
                            }}
                        >
                            <Text style={[styles.buttonText, selectedGender === 'lady' && styles.selectedText]}>
                                Lady 💃
                            </Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={[styles.genderButton, selectedGender === 'man' && styles.selectedButton]}
                            onPress={() => {
                                console.log('AdviceScreen.js: Man button pressed');
                                setSelectedGender('man');
                            }}
                        >
                            <Text style={[styles.buttonText, selectedGender === 'man' && styles.selectedText]}>
                                Man 🕺
                            </Text>
                        </TouchableOpacity>
                    </View>
                </View>

                <View style={styles.section}>
                    <Text style={styles.label}>Describe the situation (optional):</Text>
                    <TextInput
                        style={styles.textInput}
                        placeholder="e.g., first date, texting, meeting at work..."
                        value={situation}
                        onChangeText={(text) => {
                            console.log('AdviceScreen.js: Situation text changed:', text);
                            setSituation(text);
                        }}
                        multiline
                    />
                </View>

                <TouchableOpacity style={styles.adviceButton} onPress={generateAdvice}>
                    <Text style={styles.adviceButtonText}>Get Advice 💬</Text>
                </TouchableOpacity>

                {advice ? (
                    <View style={styles.adviceContainer}>
                        <Text style={styles.adviceText}>{advice}</Text>
                    </View>
                ) : null}

                <View style={styles.tipsSection}>
                    <Text style={styles.tipsTitle}>Quick Tips:</Text>
                    {conversationTips.general.map((tip, index) => (
                        <Text key={index} style={styles.tipItem}>• {tip}</Text>
                    ))}
                </View>
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FF6B6B',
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
        marginBottom: 30,
    },
    section: {
        marginBottom: 25,
    },
    label: {
        fontSize: 16,
        fontWeight: '600',
        color: 'white',
        marginBottom: 10,
    },
    buttonRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    genderButton: {
        flex: 0.48,
        backgroundColor: 'rgba(255,255,255,0.2)',
        padding: 15,
        borderRadius: 10,
        alignItems: 'center',
    },
    selectedButton: {
        backgroundColor: 'white',
    },
    buttonText: {
        color: 'white',
        fontWeight: '600',
    },
    selectedText: {
        color: '#FF6B6B',
    },
    textInput: {
        backgroundColor: 'white',
        padding: 15,
        borderRadius: 10,
        minHeight: 80,
        textAlignVertical: 'top',
    },
    adviceButton: {
        backgroundColor: 'white',
        padding: 18,
        borderRadius: 10,
        alignItems: 'center',
        marginBottom: 20,
    },
    adviceButtonText: {
        color: '#FF6B6B',
        fontSize: 18,
        fontWeight: 'bold',
    },
    adviceContainer: {
        backgroundColor: 'rgba(255,255,255,0.9)',
        padding: 20,
        borderRadius: 10,
        marginBottom: 20,
    },
    adviceText: {
        fontSize: 16,
        lineHeight: 24,
        color: '#333',
    },
    tipsSection: {
        backgroundColor: 'rgba(255,255,255,0.1)',
        padding: 20,
        borderRadius: 10,
        marginBottom: 20,
    },
    tipsTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: 'white',
        marginBottom: 15,
    },
    tipItem: {
        color: 'white',
        fontSize: 14,
        lineHeight: 20,
        marginBottom: 8,
    },
});

console.log('AdviceScreen.js: Component defined');
export default AdviceScreen;