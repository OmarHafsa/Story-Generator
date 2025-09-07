import React, { useState } from 'react';
import { Animated, Text, View } from 'react-native';
import { actions, characters, morals, settings } from '../constants/data';
const Main = () => {
      const [currentStory, setCurrentStory] = useState('');
      const [currentMoral, setCurrentMoral] = useState('');
      const [fadeAnim] = useState(new Animated.Value(1));
        const getRandomElement = (array:any) => {
    return array[Math.floor(Math.random() * array.length)];
  };
     const generateStory = () => {
        console.log('Generate pressed');
        const character = getRandomElement(characters);
        const setting = getRandomElement(settings);
        const action = getRandomElement(actions);
        const moral = getRandomElement(morals);
    
        const story = `${character} ${setting} ${action}.`;
        
        setCurrentStory(story);
        setCurrentMoral(moral);
    
        fadeAnim.setValue(0);
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }).start();
    
      };
  return (
     <Animated.View 
              style={{ opacity: fadeAnim }}
              className="bg-white rounded-3xl p-6 mb-6 shadow-lg"
            >
              {currentStory ? (
                <>
                  <Text className="text-2xl font-bold text-gray-800 mb-4 text-center">
                    📖 Your Story
                  </Text>
                  <Text className="text-xl text-gray-700 leading-relaxed text-center mb-6">
                    {currentStory}
                  </Text>
                  
                  {currentMoral && (
                    <View className="bg-yellow-100 rounded-2xl p-4 border-l-4 border-yellow-400">
                      <Text className="text-lg font-semibold text-yellow-800 mb-2">
                        💡 Moral of the Story:
                      </Text>
                      <Text className="text-base text-yellow-700 leading-relaxed">
                        {currentMoral}
                      </Text>
                    </View>
                  )}
                </>
              ) : (
                <View className="items-center py-8">
                  <Text className="text-6xl mb-4">📚</Text>
                  <Text className="text-xl text-gray-600 text-center">
                    Your magical story will appear here!
                  </Text>
                </View>
              )}
            </Animated.View>
  )
}

export default Main