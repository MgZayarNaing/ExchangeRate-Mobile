import { View, Text, StyleSheet } from 'react-native'
import React from 'react'

const HomeScreen = () => {
  return (
    <View>
      <Text style={styles.center}>HomeScreen</Text>
    </View>
  )
}

const styles = StyleSheet.create({
    center:{
        flex: 1,
        justifyContent:'center',
        alignItem: 'center',
        color:'red'
        
        }
})

export default HomeScreen