import { Redirect } from 'expo-router';

// Unknown links (e.g. a mistyped saltandgrace:// URL) go to the Today screen
// instead of Expo Router's developer "Unmatched Route" page.
export default function NotFound() {
  return <Redirect href="/" />;
}
