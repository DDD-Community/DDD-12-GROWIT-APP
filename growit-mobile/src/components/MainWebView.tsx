import { StyleSheet } from 'react-native';
import { WebView } from 'react-native-webview';

interface Props {
  uri: string;
}

export const MainWebView = ({ uri }: Props) => (
  <WebView
    source={{ uri }}
    style={styles.webview}
    applicationNameForUserAgent="GrowitRecap"
    javaScriptEnabled={true}
    domStorageEnabled={true}
    sharedCookiesEnabled={false}
    webviewDebuggingEnabled={__DEV__}
    bounces={false}
    overScrollMode="never"
    allowsInlineMediaPlayback={true}
    mediaPlaybackRequiresUserAction={false}
    allowsFullscreenVideo={false}
  />
);

const styles = StyleSheet.create({
  webview: {
    flex: 1,
    backgroundColor: '#0f0f10',
  },
});
