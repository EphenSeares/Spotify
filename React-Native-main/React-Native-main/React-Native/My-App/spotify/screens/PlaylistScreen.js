import * as React from 'react';
import { View, Text } from 'react-native';

export default function PlaylistScreen({ navigation }) {
    return (
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
            <Text
                onPress={() => navigation.navigate('Home')}
                style={{ fontSize: 26, fontWeight: 'bold' }}>Playlist Screen</Text>
        </View>
    );
}