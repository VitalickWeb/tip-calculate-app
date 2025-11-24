import type { FC } from "react";
import st from "./Button.module.css";

export type ButtonType = {
    title: string;
};

export const Button: FC<ButtonType> = ({ title }) => {
    return <button className={st.Button}>{title}</button>;
};
