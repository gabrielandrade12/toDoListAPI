import { TouchableOpacity, View, Text } from "react-native";
import Feather from '@expo/vector-icons/Feather';

type Props = {
    id: number;
    name: string;
    isCompleted: boolean;
    deleteTask: (id: number) => void;
}

export function TaskCard({ id, name, isCompleted, deleteTask }: Props){
    return(
        <View className="w-full max-h-16 min-h-16 flex-row bg-gray-500 p-3 rounded-lg justify-center items-center mb-2">
            <TouchableOpacity className="w-6 h-6 rounded-full bg-gray-500 border-2 border-sky-600 mr-2"/>
            <Text className="flex-1 text-gray-100 text-sm">
                {name}
            </Text>
            <TouchableOpacity onPress={() => deleteTask(id)}>
                <Feather name="trash-2" size={24}/>
            </TouchableOpacity>
        </View>
    )
}