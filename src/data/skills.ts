import codeIcon from "../assets/code.svg";
import databaseIcon from "../assets/database.svg";
import cloudsIcon from "../assets/clouds.svg";
import checkIcon from "../assets/check.svg";

export interface Skill {
    name: string;
    icon: string;
    items: string[];
}

export const skills: Skill[] = [
    {
        name: "Programming",
        icon: codeIcon,
        items: ["C/C++", "Python", "ABAP", "HTML/CSS", "JavaScript"],
    },
    {
        name: "Database",
        icon: databaseIcon,
        items: ["MySQL", "SAP HANA"],
    },
    {
        name: "Cloud Computing",
        icon: cloudsIcon,
        items: ["Google Cloud", "AWS", "Embedded Systems"],
    },
    {
        name: "Testing",
        icon: checkIcon,
        items: ["HIL Testing", "Unit Testing"],
    },
];
