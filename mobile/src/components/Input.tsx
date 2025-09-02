import { TextInput, TextInputProps } from "react-native";

export function Input({...rest}: TextInputProps){
    return(
        <TextInput
            className="flex-1 w-full max-h-14 mr-1 bg-gray-700 text-zinc-300 rounded-md border-black p-4"
            placeholder="Adicione uma tarefa"
            placeholderTextColor={'#fff'}
            {...rest}
        />
    )
}