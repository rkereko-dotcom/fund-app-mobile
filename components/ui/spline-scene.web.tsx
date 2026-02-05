import React, { useEffect, useMemo, useRef } from 'react';
import { StyleSheet, View } from 'react-native';
import { Application } from '@splinetool/runtime';

type SplineSceneProps = {
  scene: string;
  height?: number;
  scale?: number;
};

export function SplineScene({ scene, height = 220, scale = 1 }: SplineSceneProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const canvasStyle = useMemo<React.CSSProperties>(
    () => ({
      width: '100%',
      height: '100%',
      display: 'block',
      transform: `scale(${scale})`,
      transformOrigin: 'center center',
    }),
    [scale]
  );

  useEffect(() => {
    if (!canvasRef.current) {
      return;
    }

    const app = new Application(canvasRef.current);
    app.load(scene);

    return () => {
      app.dispose();
    };
  }, [scene]);

  return (
    <View style={[styles.container, { height }]}>
      <canvas ref={canvasRef} style={canvasStyle} />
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
    alignItems: 'center',
    justifyContent: 'center',
  },
});
