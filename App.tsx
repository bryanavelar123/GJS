import React, { useCallback } from 'react';
import { Alert, Linking, SafeAreaView, StatusBar, StyleSheet } from 'react-native';
import { WebView } from 'react-native-webview';
import { HORTI_HTML } from './src/horti-html';

const WHATSAPP_BRIDGE = String.raw`
(function() {
  var originalOpen = window.open;
  window.open = function(url, target, features) {
    var destination = String(url || '');
    if (/^https:\/\/wa\.me\//i.test(destination) && window.ReactNativeWebView) {
      window.ReactNativeWebView.postMessage(JSON.stringify({ type: 'whatsapp', url: destination }));
      return null;
    }
    return originalOpen.call(window, url, target, features);
  };
})();
true;
`;

export default function App() {
  const onMessage = useCallback(async (event: { nativeEvent: { data: string } }) => {
    try {
      const action = JSON.parse(event.nativeEvent.data);
      if (action?.type !== 'whatsapp' || typeof action.url !== 'string') return;
      if (!/^https:\/\/wa\.me\/55\d{10,11}\?text=/.test(action.url)) return;
      await Linking.openURL(action.url);
    } catch {
      Alert.alert('Hortifruti Verde Limão', 'Não foi possível abrir o WhatsApp. Configure o número da loja.');
    }
  }, []);
  return (
    <SafeAreaView style={styles.screen}>
      <StatusBar backgroundColor="#184c36" barStyle="light-content" />
      <WebView
        source={{ html: HORTI_HTML, baseUrl: 'https://horti.local/' }}
        originWhitelist={['*']}
        javaScriptEnabled
        domStorageEnabled
        setSupportMultipleWindows={false}
        injectedJavaScriptBeforeContentLoaded={WHATSAPP_BRIDGE}
        onMessage={onMessage}
        automaticallyAdjustContentInsets={false}
        style={styles.view}
      />
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#184c36' },
  view: { flex: 1, backgroundColor: '#f5f5ed' },
});
