import type { Exercise } from "../types/gym";


interface Props {

    exercise: Exercise;

    onRegister: ()=>void;

    onHistory: ()=>void;

}



export default function ExerciseCard({

    exercise,

    onRegister,

    onHistory

}: Props){


    const last =
        exercise.history.length
        ?
        exercise.history[
            exercise.history.length - 1
        ]
        :
        null;



    return (

        <div className="card exercise" style={{"marginBottom":"1rem"}}>


            <div className="exercise-header">


                <div className="exercise-name">

                    {exercise.name}

                </div>


                <div className="exercise-last">

                    {
                        last
                        ?
                        `${last.weight} kg`
                        :
                        "Sem histórico"
                    }

                </div>


            </div>



            <div className="exercise-grid">


                <div className="info">

                    <label>
                        Carga
                    </label>

                    <span>
                        {
                            last
                            ?
                            `${last.weight} kg`
                            :
                            "-"
                        }
                    </span>

                </div>



                <div className="info">

                    <label>
                        Séries
                    </label>

                    <span>
                        {
                            last
                            ?
                            last.sets
                            :
                            "-"
                        }
                    </span>

                </div>




                <div className="info">

                    <label>
                        Repetições
                    </label>

                    <span>
                        {
                            last
                            ?
                            last.reps
                            :
                            "-"
                        }
                    </span>

                </div>



            </div>



            <div className="actions">


                <button

                    className="primary"

                    onClick={onRegister}

                >

                    Registrar

                </button>



                <button

                    className="secondary"

                    onClick={onHistory}

                >

                    Histórico

                </button>


            </div>


        </div>

    );

}