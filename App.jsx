import { StatusBar, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import AppNavigator from './src/navigation/AppNavigator'

const App = () => {
  return (
    <View>


      <StatusBar 
      barStyle='dark-content'
      />


      {/* main navigation */}
      <AppNavigator />
    </View>
  )
}

const styles = StyleSheet.create({})

export default App
