import { View, Text, StyleSheet } from 'react-native'
import React from 'react'

const SettingScreen = () => {
    return (
        <View>
            <Text styl={styles.center}>SettingScreen</Text>
        </View>
    )
}

const styles = StyleSheet.create({
    center:{
        backgroundColor:'#0800ff'
    }
})

export default SettingScreen