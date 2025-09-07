import React from 'react'
import { Text, View } from 'react-native'
const Header = () => {
  return (
     <View className="items-center mb-8">
              <Text className="text-4xl font-bold text-white mb-2">✨ Story Magic ✨</Text>
              <Text className="text-lg text-white opacity-90 text-center">
                Click the button below to generate your magical story!
              </Text>
            </View>
  )
}

export default Header