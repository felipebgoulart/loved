import { useEffect, useState } from "react";


export default function RestTimer() {


    const [seconds, setSeconds] =
        useState(90);


    const [running, setRunning] =
        useState(false);



    useEffect(()=>{


        if(!running){

            return;

        }



        const interval =
            setInterval(()=>{


                setSeconds(prev=>{


                    if(prev <= 1){

                        setRunning(false);

                        alert(
                            "Descanso finalizado!"
                        );

                        return 0;

                    }


                    return prev - 1;


                });


            },1000);



        return ()=>{

            clearInterval(interval);

        };


    },[running]);





    function startTimer(value:number){


        setSeconds(value);

        setRunning(true);


    }




    function stopTimer(){


        setRunning(false);


    }




    function formatTime(){


        const minutes =
            Math.floor(seconds / 60);


        const secs =
            seconds % 60;



        return (

            `${String(minutes)
            .padStart(2,"0")}:${String(secs)
            .padStart(2,"0")}`

        );

    }




    return (

        <section className="timer card" style={{"marginBottom":"3rem"}}>


            <h2>

                ⏱ Descanso

            </h2>



            <div id="timer">

                {formatTime()}

            </div>



            <div className="timer-buttons">


                <button

                    onClick={
                        ()=>startTimer(60)
                    }

                >

                    60s

                </button>



                <button

                    onClick={
                        ()=>startTimer(90)
                    }

                >

                    90s

                </button>



                <button

                    onClick={
                        ()=>startTimer(120)
                    }

                >

                    120s

                </button>



                <button

                    onClick={stopTimer}

                >

                    Parar

                </button>


            </div>


        </section>

    );

}