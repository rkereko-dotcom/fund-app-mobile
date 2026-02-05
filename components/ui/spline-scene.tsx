import React, { useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import { WebView } from 'react-native-webview';

type SplineSceneProps = {
  scene: string;
  height?: number;
  scale?: number;
};

export function SplineScene({ scene, height = 220, scale = 1 }: SplineSceneProps) {
  const html = useMemo(
    () => `<!DOCTYPE html>
<html>
  <head>
    <meta charset="utf-8" />
    <meta
      name="viewport"
      content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no"
    />
    <style>
      html, body {
        margin: 0;
        padding: 0;
        width: 100%;
        height: 100%;
        background: transparent;
        overflow: hidden;
      }
      spline-viewer {
        width: 100%;
        height: 100%;
        display: block;
        transform: scale(${scale});
        transform-origin: center center;
      }
    </style>
  </head>
  <body>
    <script type="module" src="https://unpkg.com/@splinetool/viewer@1.9.0/build/spline-viewer.js"></script>
    <spline-viewer url="${scene}"></spline-viewer>
  </body>
</html>`,
    [scene, scale]
  );

  return (
    <View style={[styles.container, { height }]}>
      <WebView
        originWhitelist={['*']}
        source={{ html }}
        style={styles.webview}
        allowsInlineMediaPlayback
        mediaPlaybackRequiresUserAction={false}
        scrollEnabled={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    minHeight: 180,
    borderRadius: 24,
    overflow: 'hidden',
    marginTop: 6,
    marginBottom: 14,
    backgroundColor: 'transparent',
  },
  webview: {
    backgroundColor: 'transparent',
  },
});
