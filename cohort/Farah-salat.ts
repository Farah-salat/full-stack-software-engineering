interface CohortMember {
    name: string;
    location: string;
    goals: string[];
    githubUrl?: string;
}

const farah: CohortMember = {
    name: "Farah Salat",
    location: "Garissa, Kenya",
    goals: [
        "Master full-stack software engineering with the MERN stack and TypeScript",
        "Build scalable, real-world solutions",
        "Maintain top cohort excellence and graduate industry-ready"
    ],
    githubUrl: "https://github.com/Farah-salat"
};

function introduce(member: CohortMember): string {
    return `Hi, I'm ${member.name} from ${member.location}, and my goals are to ${member.goals.join(", ").toLowerCase()}.`;
}

console.log(introduce(farah));
