import {
    useEffect,
    useState
} from "react";


interface Props {

    person: string;

    workout: string;

}



interface Session {

    person:string;

    workout:string;

    start:string;

    end:string;

    duration:number;

}



const SESSION_KEY = "gym-sessions";



export default function WorkoutControl({

    person,

    workout

}:Props){


    const [
        started,
        setStarted
    ] = useState(false);



    const [
        startTime,
        setStartTime
    ] = useState<Date | null>(null);



    const [
        elapsed,
        setElapsed
    ] = useState(0);



    useEffect(()=>{


        if(!started || !startTime){

            return;

        }



        const interval =
            setInterval(()=>{


                const now =
                    new Date();



                const seconds =
                    Math.floor(
                        (
                            now.getTime()
                            -
                            startTime.getTime()
                        )
                        /
                        1000
                    );



                setElapsed(seconds);



            },1000);



        return ()=>{

            clearInterval(interval);

        };


    },[
        started,
        startTime
    ]);





    function startWorkout(){


        const now =
            new Date();



        setStartTime(now);

        setElapsed(0);

        setStarted(true);


    }





    function finishWorkout(){


        if(!startTime){

            return;

        }



        const end =
            new Date();



        const session:Session={


            person,


            workout,


            start:
            startTime.toLocaleString(
                "pt-BR"
            ),


            end:
            end.toLocaleString(
                "pt-BR"
            ),


            duration:elapsed


        };



        const old =
            localStorage.getItem(
                SESSION_KEY
            );



        const sessions:Session[] =
            old
            ?
            JSON.parse(old)
            :
            [];



        sessions.push(session);



        localStorage.setItem(

            SESSION_KEY,

            JSON.stringify(sessions)

        );



        // encerra treino

        setStarted(false);

        setStartTime(null);

        setElapsed(0);


    }





    function formatTime(){


        const minutes =
            Math.floor(
                elapsed / 60
            );


        const seconds =
            elapsed % 60;



        return (

            `${String(minutes)
            .padStart(2,"0")}:${String(seconds)
            .padStart(2,"0")}`

        );


    }





    return (

        <section className={

            `workout-control card ${
                started
                ?
                "workout-active"
                :
                ""
            }`

        }>


            <div className="workout-info">


                <h2>

                    Treino {workout}

                </h2>



                <span>

                    {
                        started
                        ?
                        "Treino em andamento"
                        :
                        "Não iniciado"
                    }

                </span>



                <div className="training-time">


                    ⏱ Tempo:


                    <strong>

                        {formatTime()}

                    </strong>


                </div>


            </div>




            <div className="workout-actions">


                <button

                    className="primary"

                    onClick={startWorkout}

                    disabled={started}

                >

                    ▶ Iniciar treino

                </button>




                <button

                    className="secondary"

                    onClick={finishWorkout}

                    disabled={!started}

                >

                    ✓ Finalizar

                </button>


            </div>



        </section>

    );

}