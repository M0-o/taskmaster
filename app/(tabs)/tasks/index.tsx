import TaskCard from '@/components/TaskCard';
import { useRouter } from 'expo-router';
import { FlatList, StyleSheet, View } from 'react-native';
import {TASKS} from "@/data/data"

export default function TasksScreen() {
    const router = useRouter();

    const handleViewDetails = (taskId: string) => {
        router.push(`/(tabs)/tasks/${taskId}`);
    };

    return (
        <View style={styles.container}>
            <FlatList
                data={TASKS}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <TaskCard
                        title={item.title}
                        description={item.description}
                        onViewDetails={() => handleViewDetails(item.id)}
                    />
                )}
                contentContainerStyle={styles.listContent}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
    },
    listContent: {
        paddingVertical: 8,
    },
});
