import { View, Text, StyleSheet } from 'react-native'
import React from 'react'

const HomeScreen = () => {
  return (
          
          <View style={styles.container}>
              <Text style={styles.center}>Home Screen</Text>
          </View>
      )
  }
  
  const styles = StyleSheet.create({
      container: {
          flex: 1, 
          justifyContent: 'center', 
          alignItems: 'center', 
          backgroundColor: '#f0f0f0' 
      },
      center: {
          backgroundColor: '#0800ff',
          color: 'white', 
          padding: 10
      }
  })

export default HomeScreen