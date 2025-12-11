import TaskItem from '@/components/TaskItem';
import { useLocalSearchParams } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import {TASKS} from "@/data/data"

export default function TaskDetailsScreen() {
    const { taskId } = useLocalSearchParams<{ taskId: string }>();
    const task = TASKS.find(t => t.id === taskId);

    if (!task) {
        return (
            <View style={styles.container}>
                <Text style={styles.errorText}>Tâche non trouvée (ID: {taskId})</Text>
            </View>
        );
    }

    return (
        <ScrollView style={styles.container}>
            <View style={styles.card}>

                <View style={styles.taskItemContainer}>
                    <Text style={styles.label}>Marquer comme complétée</Text>
                    <TaskItem title={task.title} />
                </View>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
    },
    card: {
        backgroundColor: '#fff',
        margin: 16,
        padding: 20,
        borderRadius: 12,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    label: {
        fontSize: 12,
        color: '#666',
        marginTop: 16,
        marginBottom: 4,
        textTransform: 'uppercase',
    },
    value: {
        fontSize: 16,
        color: '#333',
    },

    taskItemContainer: {
        marginTop: 16,
        borderTopWidth: 1,
        borderTopColor: '#eee',
        paddingTop: 8,
    },
    errorText: {
        fontSize: 16,
        color: '#c62828',
        textAlign: 'center',
        marginTop: 40,
    },
});
