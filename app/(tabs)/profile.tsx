import UserProfile from '@/components/UserProfile';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function ProfileScreen() {
    const router = useRouter();
    const { userId, name, role } = useLocalSearchParams<{ userId: string; name: string; role: string }>();

    const handleLogout = () => {
        router.replace('/loginScreen');
    };

    return (
        <View style={styles.container}>
       
            <UserProfile
                userId={userId || '101'}
                userName={name || 'John Doe'}
                role={role || 'Admin'}
            />

          

            <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
                <Text style={styles.logoutText}>Déconnexion</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
        padding: 16,
    },
    infoCard: {
        backgroundColor: '#fff',
        padding: 20,
        borderRadius: 12,
        marginTop: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    infoTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 16,
        color: '#333',
    },
    infoRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingVertical: 8,
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
    },
    infoLabel: {
        fontSize: 14,
        color: '#666',
    },
    infoValue: {
        fontSize: 14,
        fontWeight: '600',
        color: '#333',
    },
    logoutButton: {
        backgroundColor: '#ff3b30',
        padding: 16,
        borderRadius: 8,
        alignItems: 'center',
        marginTop: 24,
        
    },
    logoutText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
    },
});
