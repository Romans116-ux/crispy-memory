import { Redirect } from 'expo-router';

// Replaces Expo Router's auto-generated developer sitemap (a list of every route
// plus system info) so no screen exists that isn't reachable from the app's UI.
export default function Sitemap() {
  return <Redirect href="/" />;
}
