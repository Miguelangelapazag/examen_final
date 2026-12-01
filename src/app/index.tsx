import { View } from "react-native";
import ContactItem from "../components/molecules/ContactItem";

export default function Index() {
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <ContactItem icon="location" text="cannaught Place.delhi.110001" />
    </View>
  );
}