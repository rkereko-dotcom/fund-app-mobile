import React from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, { Circle, Line, Path, Rect } from 'react-native-svg';

import { Colors } from '@/constants/theme';

type TabVariant = 'portfolio' | 'wallet' | 'news' | 'profile';

type TabIconProps = {
  variant: TabVariant;
  focused: boolean;
  color: string;
};

const ICON_SIZE = 28;
const BG_SIZE = 40;
const BG_RADIUS = 14;
const DOT_SIZE = 6;

export function TabIcon({ variant, focused, color }: TabIconProps) {
  return (
    <View style={styles.wrap}>
      <View style={styles.iconStack}>
        <Svg width={ICON_SIZE} height={ICON_SIZE} viewBox="0 0 24 24" fill="none">
          {variant === 'portfolio' ? (
            <>
              <Path d="M4 19V6" stroke={color} strokeWidth={2.2} strokeLinecap="round" />
              <Path d="M4 19H20" stroke={color} strokeWidth={2.2} strokeLinecap="round" />
              <Path
                d="M7 15L11 11L14 14L19 8"
                stroke={color}
                strokeWidth={2.2}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </>
          ) : null}
          {variant === 'wallet' ? (
            <>
              <Rect
                x="3.5"
                y="6"
                width="17"
                height="12"
                rx="3"
                stroke={color}
                strokeWidth={2.2}
              />
              <Line
                x1="3.5"
                y1="10"
                x2="20.5"
                y2="10"
                stroke={color}
                strokeWidth={2.2}
              />
              <Line
                x1="6.5"
                y1="15"
                x2="11.5"
                y2="15"
                stroke={color}
                strokeWidth={2.2}
              />
            </>
          ) : null}
          {variant === 'news' ? (
            <>
              <Rect
                x="4"
                y="5"
                width="16"
                height="14"
                rx="3"
                stroke={color}
                strokeWidth={2.2}
              />
              <Line x1="8" y1="9" x2="16" y2="9" stroke={color} strokeWidth={2.2} />
              <Line x1="8" y1="12" x2="16" y2="12" stroke={color} strokeWidth={2.2} />
              <Line x1="8" y1="15" x2="13" y2="15" stroke={color} strokeWidth={2.2} />
            </>
          ) : null}
          {variant === 'profile' ? (
            <>
              <Circle cx="12" cy="9" r="3" stroke={color} strokeWidth={2.2} />
              <Path
                d="M5.5 19C7.2 15.8 16.8 15.8 18.5 19"
                stroke={color}
                strokeWidth={2.2}
                strokeLinecap="round"
              />
            </>
          ) : null}
        </Svg>
      </View>
      {focused ? <View style={styles.activeDot} /> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    width: BG_SIZE,
    height: BG_SIZE,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconStack: {
    width: BG_SIZE,
    height: BG_SIZE,
    alignItems: 'center',
    justifyContent: 'center',
    transform: [{ translateY: -4 }],
  },
  activeDot: {
    position: 'absolute',
    bottom: -3,
    left: '50%',
    width: DOT_SIZE,
    height: DOT_SIZE,
    borderRadius: 999,
    backgroundColor: Colors.copper,
    transform: [{ translateX: -(DOT_SIZE / 2) }],
  },
});
