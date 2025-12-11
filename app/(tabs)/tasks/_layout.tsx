import { Stack } from 'expo-router';

export default function TasksLayout() {
    return (
        <Stack>
            <Stack.Screen
                name="index"
                options={{
                    title: 'Liste des tâches',
                    headerStyle: { backgroundColor: '#007AFF' },
                    
                }}
            />
            <Stack.Screen
                name="[taskId]"
                options={{
                    title: 'Détails de la tâche',
                    headerStyle: { backgroundColor: '#007AFF' },
                   
                }}
            />
        </Stack>
    );
}
