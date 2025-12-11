import { Redirect } from "expo-router";

export default function Index() {
  // Always redirect to login screen first
  return <Redirect href="/loginScreen" />;
}
