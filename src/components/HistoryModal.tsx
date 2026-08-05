import type { Exercise } from "../types/gym";


interface Props {

    exercise: Exercise | null;

    onClose: ()=>void;

}


export default function HistoryModal({

    exercise,

    onClose

}: Props){


    if(!exercise){

        return null;

    }



    return (

        <div className="modal">


            <div className="modal-content history">


                <h2>

                    Histórico

                </h2>



                {
                    exercise.history.length === 0

                    ?

                    <div className="history-item">

                        Nenhum treino registrado.

                    </div>


                    :

                    [...exercise.history]
                    .reverse()
                    .map(
                        (item,index)=>(


                        <div

                            className="history-item"

                            key={index}

                        >


                            <div className="history-item-header">


                                <strong>

                                    {item.weight} kg

                                </strong>



                                <span>

                                    {item.date}

                                </span>


                            </div>



                            <div className="history-details">


                                <span>

                                    {item.sets} séries

                                </span>


                                <span>

                                    {item.reps} reps

                                </span>


                            </div>



                            {
                                item.notes &&

                                <div className="history-note">

                                    {item.notes}

                                </div>
                            }


                        </div>


                    ))
                }



                <button

                    className="primary"

                    onClick={onClose}

                >

                    Fechar

                </button>


            </div>


        </div>

    );

}