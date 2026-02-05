import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Video } from 'expo-av';

type HeroMediaProps = {
  height: number;
};

export function HeroMedia({ height }: HeroMediaProps) {
  return (
    <View style={[styles.wrap, { height }]}>
      <Video
        source={require('@/avtamata-keyboard-2 (1).mp4')}
        style={styles.media}
        resizeMode="contain"
        isLooping
        shouldPlay
        isMuted
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    width: '100%',
    marginTop: 64,
    alignItems: 'center',
    justifyContent: 'center',
  },
  media: {
    width: '120%',
    height: '120%',
  },
});
