export interface ExerciseHistory {

    weight: number;

    sets: number;

    reps: string;

    notes: string;

    date: string;

    timestamp: number;

}



export interface Exercise {

    name: string;

    history: ExerciseHistory[];

}



export interface PersonWorkout {

    [workout: string]: Exercise[];

}



export interface GymDatabase {

    felipe: PersonWorkout;

    pessoa2: PersonWorkout;

}