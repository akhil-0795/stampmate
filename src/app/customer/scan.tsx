import { CameraView, useCameraPermissions } from 'expo-camera';
import { useIsFocused } from 'expo-router';
import { useState } from 'react';
import { ActivityIndicator, Linking, StyleSheet, View } from 'react-native';
import { Body, Button, Card, EmptyState, Screen } from '../../components/ui.tsx';
import { parseShopQr } from '../../lib/qr.ts';

export default function Scan() {
  const [permission, requestPermission] = useCameraPermissions();
  const [result, setResult] = useState<{ shopId: string | null } | null>(null);
  const [cameraError, setCameraError] = useState('');
  const focused = useIsFocused();

  if (!permission) return <Screen><ActivityIndicator accessibilityLabel="Checking camera permission" /></Screen>;

  if (!permission.granted) {
    return (
      <Screen>
        <EmptyState icon="camera" title="Camera access needed"
          message="The camera is used only to read a shop's QR code. No photos are saved." />
        {permission.canAskAgain
          ? <Button label="Allow camera" onPress={requestPermission} />
          : <Button label="Open phone settings" onPress={() => Linking.openSettings()} />}
      </Screen>
    );
  }

  return (
    <Screen>
      <Body muted center>Point the camera at the shop's StampMate QR code.</Body>
      {cameraError ? (
        <Card><Body>The camera could not start: {cameraError}</Body></Card>
      ) : result ? (
        <Card>
          <Body>{result.shopId
            ? `Shop code recognised (ID ending ${result.shopId.slice(-6)}). No stamp was requested: that arrives in Phase 3.`
            : 'This is not a StampMate shop code.'}</Body>
          <Button label="Scan again" onPress={() => setResult(null)} />
        </Card>
      ) : focused ? (
        <View style={styles.frame}>
          <CameraView style={StyleSheet.absoluteFill} facing="back"
            barcodeScannerSettings={{ barcodeTypes: ['qr'] }}
            onMountError={(e) => setCameraError(e.message)}
            onBarcodeScanned={({ data }) => setResult({ shopId: parseShopQr(data) })} />
        </View>
      ) : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  frame: { width: '100%', aspectRatio: 1, borderRadius: 20, overflow: 'hidden' },
});
