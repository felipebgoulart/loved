import {
    useState
} from "react";


import type {
    Exercise
} from "../types/gym";



interface Props {

    exercise: Exercise | null;

    onClose: ()=>void;

    onSave: (
        data:{
            weight:number;
            sets:number;
            reps:string;
            notes:string;
        }
    )=>void;

}



export default function ExerciseModal({

    exercise,

    onClose,

    onSave

}:Props){



    const [weight,setWeight] =
        useState("");

    const [sets,setSets] =
        useState("");

    const [reps,setReps] =
        useState("");

    const [notes,setNotes] =
        useState("");



    if(!exercise){

        return null;

    }



    function save(){


        if(!weight){

            alert(
                "Informe a carga"
            );

            return;

        }



        onSave({

            weight:Number(weight),

            sets:Number(sets),

            reps,

            notes

        });



        onClose();

    }



    return (

        <div className="modal">


            <div className="modal-content">


                <h2>

                    {exercise.name}

                </h2>




                <div className="field">

                    <label>
                        Carga (kg)
                    </label>


                    <input

                        type="number"

                        value={weight}

                        onChange={
                            e=>
                            setWeight(
                                e.target.value
                            )
                        }

                    />

                </div>




                <div className="field">

                    <label>
                        Séries
                    </label>


                    <input

                        type="number"

                        value={sets}

                        onChange={
                            e=>
                            setSets(
                                e.target.value
                            )
                        }

                    />

                </div>




                <div className="field">

                    <label>
                        Repetições
                    </label>


                    <input

                        value={reps}

                        onChange={
                            e=>
                            setReps(
                                e.target.value
                            )
                        }

                    />

                </div>




                <div className="field">

                    <label>
                        Observação
                    </label>


                    <textarea

                        value={notes}

                        onChange={
                            e=>
                            setNotes(
                                e.target.value
                            )
                        }

                    />


                </div>




                <div className="buttons">


                    <button

                        className="secondary"

                        onClick={onClose}

                    >

                        Cancelar

                    </button>




                    <button

                        className="primary"

                        onClick={save}

                    >

                        Salvar

                    </button>


                </div>


            </div>


        </div>

    );

}