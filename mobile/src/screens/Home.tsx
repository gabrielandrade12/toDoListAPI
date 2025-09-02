import React, { useState, useEffect } from 'react';
import { View, StatusBar, Image, Text, Alert, FlatList } from 'react-native';

import { Input } from '../components/Input';
import { AddButton } from '../components/AddButton';
import { TaskCard } from '../components/TaskCard';

import "../../global.css"

import { api } from '../service/axios'

type TaskProps = {
    id: number;
    name: string;
    isCompleted: boolean
}

export function Home(){
    const [ tasks, setTasks ] = useState<TaskProps[]>([])
    const [ taskName, setTaskName ] = useState('')

    async function fetchData(){
        try {
            const { data } = await api.get('/task')
            
            setTasks(data.tasks)
        } catch (error) {
            console.log(error);
            Alert.alert('Erro', 'Não foi possível carregar as tarefas.')
        }
    }

    async function createTask(){
        try {
            await api.post('/task', { "name": taskName })
            setTaskName('')
        } catch (error) {
            console.log(error)
            Alert.alert('Erro', 'Não foi possível criar a tarefa.')
        } finally {
            await fetchData()
        }
    }
    
    async function deleteTask(id: number){
        try {
            await api.delete(`/task/${id}`)
        } catch (error) {
            console.log(error)
            Alert.alert('Erro', 'Não foi possível deletar a tarefa.')
        } finally {
            await fetchData()
        }
    }

    useEffect(() => {
        fetchData()
    },[])

    return(
        <>
            <StatusBar/>
            <View className='flex-1 max-h-44 p-6 bg-black items-center justify-center'>
                <Image
                    source={require('../assets/Logo/logo.png')}
                />
            </View>

            <View className='flex-1 p-6 bg-gray-600 items-center'>
                <View className='flex-row justify-around -mt-14'>
                    <Input onChangeText={setTaskName} value={taskName}/>
                    <AddButton onPress={createTask}/>
                </View>
                
                <View className='w-full flex-row justify-between mt-8'>
                    <View className='flex-row'>
                        <Text className='text-blue-500 font-bold'>
                            Criadas
                        </Text>

                        <View className='bg-gray-500 px-2 ml-2 rounded-full'>
                            <Text className='text-gray-200 font-bold text-sm'>
                                {tasks.length}
                            </Text>
                        </View>
                    </View>

                    <View className='flex-row'>
                        <Text className='text-violet-500 font-bold'>
                            Concluídas
                        </Text>

                        <View className='bg-gray-500 px-2 ml-2 rounded-full'>
                            <Text className='text-gray-200 font-bold text-sm'>
                                0
                            </Text>
                        </View>
                    </View>
                </View>

                <View className='w-full h-0.5 bg-gray-700 mt-5'/>

                <FlatList
                    data={tasks}
                    keyExtractor={item => item.id.toString()}
                    renderItem={({ item }) => (
                        <TaskCard id={item.id} name={item.name} isCompleted={item.isCompleted} deleteTask={deleteTask}/>
                    )}
                    style={{ width: '100%' }}
                />
            </View>
        </>
    )
}