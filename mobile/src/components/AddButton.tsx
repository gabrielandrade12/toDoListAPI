import { TouchableOpacity, Text, TouchableOpacityProps } from "react-native";

export function AddButton({...rest}: TouchableOpacityProps){
    return(
        <TouchableOpacity className="flex-1 w-full max-h-14 max-w-14 p-4 bg-blue-500 border-0 border-white rounded-md justify-center items-center" {...rest}>
            <Text className="text-white">+</Text>
        </TouchableOpacity>
    )
}