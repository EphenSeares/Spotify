import { Redirect } from "expo-router";

export default function Index() {
  // Automatically go to login page on app start
  return <Redirect href="/main/SpotifyLogin" />;
}
