import { createBrowserRouter } from "react-router";
import { Welcome } from "./screens/Welcome";
import { Question } from "./screens/Question";
import { Calculating } from "./screens/Calculating";
import { Results } from "./screens/Results";
import { DressCode } from "./screens/DressCode";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Welcome,
  },
  {
    path: "/question/:questionId",
    Component: Question,
  },
  {
    path: "/calculating",
    Component: Calculating,
  },
  {
    path: "/results/:element",
    Component: Results,
  },
  {
    path: "/dress-code/:element",
    Component: DressCode,
  },
]);