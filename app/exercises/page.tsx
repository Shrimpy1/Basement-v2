import Button from "@/app/components/Button";

const exerciseList = [
    {
        name: 'Context TextField',
        link: '/exercises/ctx-text-field'
    }, {
        name: 'LinkedIn Experience Form',
        link: '/exercises/linkedIn-exp-form'
    }, {
        name: 'Public Holiday App',
        link: '/exercises/public-holiday-app'
    }, {
        name: 'Accordion',
        link: '/exercises/accordion'
    }, {
        name: 'Local Todo List',
        link: '/exercises/local-todo'
    }, {
        name: 'Github Repo Search',
        link: '/exercises/github-repo-search-clone'
    }
]

const ExerciseHome = () => {
    return (
        <div className="flex flex-col items-start gap-4 *:grow-0 *:basis-0">
            {
                exerciseList.map(e => <Button key={e.name} href={e.link}>{e.name}</Button>)
            }
        </div>
    );
}

export default ExerciseHome
