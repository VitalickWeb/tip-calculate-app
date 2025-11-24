import type { FC } from "react";
import { Button } from "../Button/Button";

export type CalcType = {
    id: string;
};

export const TipCalculate: FC<CalcType> = () => {
    return (
        <>
            <Button title="calc" />
        </>
    );
};
