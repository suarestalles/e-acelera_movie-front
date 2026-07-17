import { envs } from "@/config/env";
import axios from "axios";

export const api = axios.create({
    baseURL: "http://localhost:9000"
})