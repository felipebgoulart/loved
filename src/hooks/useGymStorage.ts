import { useState } from "react";

import { workouts } from "../data/workouts";
import type { GymDatabase } from "../types/gym";



const STORAGE_KEY = "gym-tracker";



function createDatabase(): GymDatabase {


    const data = {

        felipe: {},

        pessoa2: {}

    } as GymDatabase;



    (
        ["felipe","pessoa2"] as const
    )
    .forEach(person=>{


        Object.keys(workouts)
        .forEach(workout=>{


            data[person][workout] = 
                
                workouts[
                    workout as keyof typeof workouts
                ]
                .map(name=>({

                    name,

                    history:[]

                }));


        });


    });



    return data;

}



export function useGymStorage(){


    const [
        database,
        setDatabase
    ] = useState<GymDatabase>(()=>{


        const saved =
            localStorage.getItem(
                STORAGE_KEY
            );


        return saved

            ? JSON.parse(saved)

            : createDatabase();


    });



    function saveDatabase(
        data: GymDatabase
    ){


        setDatabase(data);


        localStorage.setItem(

            STORAGE_KEY,

            JSON.stringify(data)

        );


    }



    return {

        database,

        saveDatabase

    };


}