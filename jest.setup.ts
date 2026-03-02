import '@testing-library/jest-dom'
import 'whatwg-fetch'
import {server} from "@/mock/server";

beforeAll(() => server.listen())
afterEach(() => server.resetHandlers())
afterAll(() => server.close())
