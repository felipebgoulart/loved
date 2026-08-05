import type { GymDatabase } from "../types/gym";


interface Props {

    database: GymDatabase;

    person: "felipe" | "pessoa2";

    workout: "A" | "B" | "C";

}



const SESSION_KEY = "gym-sessions";



export default function Dashboard({

    database,

    person,

    workout

}: Props){


    const exercises =
        database[person][workout];



    const totalExercises =
        exercises.length;



    const completedToday =
        exercises.filter(
            exercise =>
                exercise.history.length > 0
        )
        .length;



    const sessions =
        localStorage.getItem(
            SESSION_KEY
        );



    const historyCount =
        sessions
        ?
        JSON.parse(sessions).length
        :
        0;



    return (

        <section className="dashboard">


            <div className="card stat">

                <h2>

                    {totalExercises}

                </h2>

                <span>

                    Exercícios

                </span>

            </div>




            <div className="card stat">

                <h2>

                    {completedToday}

                </h2>

                <span>

                    Treino Atual

                </span>

            </div>




            <div className="card stat">

                <h2>

                    {historyCount}

                </h2>


                <span>

                    Histórico

                </span>


            </div>


        </section>

    );

}