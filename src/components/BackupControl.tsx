import {
    useRef
} from "react";

import type {
    GymDatabase
} from "../types/gym";


interface Props {

    database: GymDatabase;

    saveDatabase: (
        data: GymDatabase
    ) => void;

}


interface BackupFile {

    data: GymDatabase;

    sessions?: unknown[];

    date: string;

}



const SESSION_KEY = "gym-sessions";



export default function BackupControl({

    database,

    saveDatabase

}: Props){


    const inputRef =
        useRef<HTMLInputElement>(null);




    function exportBackup(){


        const sessions =
            localStorage.getItem(
                SESSION_KEY
            );



        const backup:BackupFile = {


            data: database,


            sessions:
                sessions
                ?
                JSON.parse(sessions)
                :
                [],


            date:
            new Date()
            .toLocaleString(
                "pt-BR"
            )


        };



        const blob =
            new Blob(

                [
                    JSON.stringify(
                        backup,
                        null,
                        2
                    )
                ],

                {
                    type:
                    "application/json"
                }

            );



        const url =
            URL.createObjectURL(blob);



        const link =
            document.createElement("a");


        link.href = url;


        link.download =
            "gym-tracker-backup.json";


        link.click();



        URL.revokeObjectURL(url);


    }





    function openImport(){


        inputRef
        .current
        ?.click();


    }





    function restoreBackup(

        event:
        React.ChangeEvent<HTMLInputElement>

    ){


        const file =
            event.target.files?.[0];



        if(!file){

            return;

        }



        const reader =
            new FileReader();



        reader.onload = ()=>{


            try{


                const backup:
                BackupFile =
                JSON.parse(
                    reader.result as string
                );



                if(!backup.data){

                    alert(
                        "Arquivo inválido"
                    );

                    return;

                }




                const confirmRestore =
                    confirm(

                    "Isso irá substituir seus dados atuais. Continuar?"

                    );



                if(!confirmRestore){

                    return;

                }



                saveDatabase(
                    backup.data
                );



                if(backup.sessions){


                    localStorage.setItem(

                        SESSION_KEY,

                        JSON.stringify(
                            backup.sessions
                        )

                    );


                }



                alert(
                    "Backup restaurado!"
                );


            }
            catch(error){


                alert(
                    "Erro ao restaurar backup"
                );


            }


        };



        reader.readAsText(file);


    }





    return (

        <section className="workout-actions" style={{"marginTop":"3rem"}}>


            <button

                className="secondary"

                onClick={exportBackup}

            >

                📤 Backup

            </button>




            <button

                className="secondary"

                onClick={openImport}

            >

                📥 Restaurar

            </button>




            <input

                ref={inputRef}

                type="file"

                accept=".json"

                hidden

                onChange={restoreBackup}

            />


        </section>

    );

}