// import { useMemo } from "react"
// import type { Activity } from "../types"
import CalorieDisplay from "./CalorieDisplay";
import { useActivity } from "../hooks/useActivity";

// type CaloriesTrackerProps = {
//     activities: Activity[]
// }

export default function CaloriesTracker(/* { activities }: CaloriesTrackerProps */) {
    const { caloriesConsumed, caloriesBurned, netCalories } = useActivity();

    return (
        <>
            <h2 className="text-4xl font-bold text-white text-center">Resumen de Calorias</h2>

            <div className="flex flex-col items-center md:flex-row md:justify-between gap-5 mt-10">
                <CalorieDisplay
                    calories={caloriesConsumed}
                    text="Consumidas"
                />
                <CalorieDisplay
                    calories={caloriesBurned}
                    text="Ejercicio"
                />
                <CalorieDisplay
                    calories={netCalories}
                    text="Diferencia"
                />
            </div>
        </>
    )
}
