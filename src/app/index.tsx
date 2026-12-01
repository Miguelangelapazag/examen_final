import { View } from "react-native";
import ContactItem from "../components/molecules/ContactItem";
import SocialLinks from "../components/organisms/SocialLinks";

export default function Index() {
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <ContactItem icon="location" text="cannaught Place.delhi.110001" />
      <SocialLinks />
    </View>
  );
}   
