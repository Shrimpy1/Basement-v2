import {rest} from "msw";
import {samples} from "@/__test__/repo/samples";

export const handlers = [
    rest.get("https://api.github.com/search/repositories", (req, res, ctx) => {
            const url = req.url

            const q = url.searchParams.get('q')
            const sort = url.searchParams.get('sort')
            const order = url.searchParams.get('order')
            const page = url.searchParams.get('page')

            console.log(q)

            return res(
                ctx.status(200),
                ctx.json(samples.find(v => v.query === q)?.result)
            )
        }
    )
]
