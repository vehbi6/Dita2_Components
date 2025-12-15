import { View, Text, StyleSheet, Button } from 'react-native'
import React, { useState } from 'react'

const HomeScreen = () => {
    const [count, setCount] = useState(0);

    return (
        <View style={styles.container}>
            <Text style={styles.text}>HomeScreen</Text>
            <Text style={styles.text}>{count}</Text>
            <Button title="Prekem" onPress={() => setCount(count + 1)} />
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#0d1470ff',
    },
    text: {
        fontSize: 18,
        fontWeight: 'bold',
        color: 'white',
    },
});

export default HomeScreen