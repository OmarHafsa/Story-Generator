import { LinearGradient } from 'expo-linear-gradient';
import React, { useState } from 'react';
import { Animated, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import Header from '../../components/header';
import { actions, characters, morals, settings } from '../../constants/data';

const RandomStoryGenerator = () => {
  const [story, setStory] = useState('');
  const [moral, setMoral] = useState('');
  const [fadeAnimation] = useState(new Animated.Value(1));

  // Grab a random item from our story ingredients
  const pickRandom = (list:any) => {
    const randomIndex = Math.floor(Math.random() * list.length);
    return list[randomIndex];
  };

  const makeNewStory = () => {
    const character = pickRandom(characters);
    const setting = pickRandom(settings);
    const action = pickRandom(actions);
    const storyMoral = pickRandom(morals);
    const newStory = `${character} ${setting} ${action}.`;
    setStory(newStory);
    setMoral(storyMoral);
    fadeAnimation.setValue(0);
    Animated.timing(fadeAnimation, {
      toValue: 1,
      duration: 300,
      useNativeDriver: true,
    }).start();
  };

  return (
    <LinearGradient 
      colors={["#a78bfa", "#ec4899", "#ef4444"]} 
      start={{ x: 0, y: 0 }} 
      end={{ x: 1, y: 1 }} 
      style={{ flex: 1 }}
    >
      <ScrollView className="flex-1">
        <View className="flex-1 p-6 pt-24 mt-12">
          <Header />
          <Animated.View 
            style={{ opacity: fadeAnimation }}
            className="bg-white rounded-3xl p-6 mb-6 shadow-lg"
          >
            {story ? (
              <>
                <Text className="text-2xl font-bold text-gray-800 mb-4 text-center">
                  📖 Here's Your Story
                </Text>
                <Text className="text-xl text-gray-700 leading-relaxed text-center mb-6">
                  {story}
                </Text>
                
                {moral && (
                  <View className="bg-yellow-100 rounded-2xl p-4 border-l-4 border-yellow-400">
                    <Text className="text-lg font-semibold text-yellow-800 mb-2">
                      💡 What We Can Learn:
                    </Text>
                    <Text className="text-base text-yellow-700 leading-relaxed">
                      {moral}
                    </Text>
                  </View>
                )}
              </>
            ) : (
              <View className="items-center py-8">
                <Text className="text-6xl mb-4">📚</Text>
                <Text className="text-xl text-gray-600 text-center">
                  Ready for a story? Press the button below!
                </Text>
              </View>
            )}
          </Animated.View>
          <TouchableOpacity 
            onPress={makeNewStory} 
            style={{ borderRadius: 16 }} 
            hitSlop={12}
            activeOpacity={0.8}
          >
            <View className="bg-blue-600 rounded-2xl py-4 px-8 shadow-lg flex-row items-center justify-center">
              <Text className="text-2xl mr-2">🎲</Text>
              <Text className="text-white text-xl font-bold">
                {story ? 'Try Another Story' : 'Create My Story'}
              </Text>
            </View>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </LinearGradient>
  );
};

export default RandomStoryGenerator;