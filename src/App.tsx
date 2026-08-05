import './App.css'

import {
    useState
} from "react";


import {
    useGymStorage
} from "./hooks/useGymStorage";

import ExerciseCard from "./components/ExerciseCard";

import ExerciseModal from "./components/ExerciseModal";

import type {
    Exercise
} from "./types/gym";
import HistoryModal from './components/HistoryModal';
import RestTimer from './components/RestTimer';
import WorkoutControl from './components/WorkoutControl';
import Dashboard from './components/Dashboard';
import BackupControl from './components/BackupControl';


function App(){

    const [
    historyExercise,
    setHistoryExercise
] = useState<Exercise | null>(null);

    const [
    selectedExercise,
    setSelectedExercise
] = useState<Exercise|null>(null);


    const {

        database,

        saveDatabase

    } = useGymStorage();



    const [
        currentPerson,
        setCurrentPerson
    ] = useState<
        "felipe" | "pessoa2"
    >("felipe");



    const [
        currentWorkout,
        setCurrentWorkout
    ] = useState<
        "A" | "B" | "C"
    >("A");



    const exercises =
        database
        [currentPerson]
        [currentWorkout];



    return (

        <div className="container">


            <header>


                <h1>
                    🏋 Gym Tracker
                </h1>



                <select

                    value={currentPerson}

                    onChange={
                        e =>
                        setCurrentPerson(
                            e.target.value as
                            "felipe" |
                            "pessoa2"
                        )
                    }

                >

                    <option value="felipe">
                        Felipe
                    </option>


                    <option value="pessoa2">
                        Juliana
                    </option>


                </select>


            </header>


            <Dashboard

                database={database}

                person={currentPerson}

                workout={currentWorkout}

            />

            <RestTimer />


            <nav className="tabs">


                {
                    (["A","B","C"] as const)
                    .map(workout=>(


                        <button

                            key={workout}

                            className={
                                currentWorkout === workout
                                ?
                                "tab active"
                                :
                                "tab"
                            }


                            onClick={
                                ()=>setCurrentWorkout(
                                    workout
                                )
                            }

                        >

                            Treino {workout}

                        </button>


                    ))
                }



            </nav>



            <WorkoutControl

                person={currentPerson}

                workout={currentWorkout}

            />


            <main>


                {
                    exercises.map(
                        (exercise,index)=>(

                            <ExerciseCard

                                key={index}

                                exercise={exercise}

                                onRegister={
                                    ()=>setSelectedExercise(
                                        exercise
                                    )
                                }

                                onHistory={
                                    ()=>setHistoryExercise(exercise)
                                }

                            />

                        )
                    )
                }


                <ExerciseModal

                    exercise={selectedExercise}

                    onClose={
                        ()=>setSelectedExercise(null)
                    }

                    onSave={
                        data=>{


                            const updated =
                                {...database};



                            const item =
                                updated
                                [currentPerson]
                                [currentWorkout]
                                .find(
                                    e =>
                                    e.name === selectedExercise?.name
                                );



                            item?.history.push({

                                ...data,

                                date:
                                new Date()
                                .toLocaleDateString(
                                    "pt-BR"
                                ),

                                timestamp:
                                Date.now()

                            });



                            saveDatabase(updated);


                        }
                    }

                />

                <HistoryModal

                    exercise={historyExercise}

                    onClose={
                        ()=>setHistoryExercise(null)
                    }

                />

                <BackupControl

                    database={database}

                    saveDatabase={saveDatabase}

                />


            </main>



        </div>

    );

}


export default App;