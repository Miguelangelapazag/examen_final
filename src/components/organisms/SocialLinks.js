import { Ionicons } from '@expo/vector-icons';
import { Linking, StyleSheet } from 'react-native';

const networks = [
           {icon: 'logo-facebook', url: 'https://www.facebook.com/yourprofile' },
           { icon: 'logo-twitter', url: 'https://www.twitter.com/yourprofile' },
           { icon: 'logo-instagram', url: 'https://www.instagram.com/yourprofile' }, 
         ];

export default function SocialLinks() {
    return (
        <view style={styles.row}>   
        {networks.map((network) => (
            <touchableOpacity
                key={network.icon}
                style={styles.button}
                onPress={() => Linking.openURL(network.url)}
            >
                <Ionicons name={network.icon} size={24} color="black" />
            </touchableOpacity>
        ))}
        </view>
    );
}    
 

const styles = StyleSheet.create({
    row: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginTop: 20,
    },
    button: {
        borderRadius: 20,
        height: 40,
        width: 40,
        alignItems: 'center',
        justifyContent: 'center',

        marginHorizontal: 18,
    },
}  );