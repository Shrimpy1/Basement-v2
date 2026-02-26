import Link from "next/link";
import {Repo} from "@/app/exercises/github-repo-search-clone/type/RepoRes";

const RepoItem = ({repo}: {
    repo: Repo
}) => {
    return (
        <div className={'flex flex-col gap-2 px-6 py-4 border border-[#3c424c] rounded-lg'}>
            <Link href={repo.html_url} className={'text-blue-500'}>{repo.full_name}</Link>
            <span className={'text-lg'}>{repo.description}</span>
            <div className={'text-sm text-neutral-400 flex gap-3'}>
                <span>{repo.stargazers_count} stars</span>
                <span>-</span>
                <span>Updated on {new Date(repo.updated_at).toDateString()}</span>
            </div>
        </div>
    );
};

export default RepoItem;
