import { createBrowserRouter } from "react-router";
import CollectionDetailPage from "../pages/CollectionDetailPage";
import CollectionsPage from "../pages/CollectionsPage";
import InterviewsPage from "../pages/InterviewsPage/InterviewsPage";
import QuestionDetailPage from "../pages/QuestionDetailPage";
import QuestionsPage from "../pages/QuestionsPage";
import SpecializationsPage from "../pages/SpecializationsPage/SpecializationsPage";
import Layout from "./Layout";
import styles from "./RouterFallback.module.css";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        index: true,
        element: <CollectionsPage />, // ИЗМЕНЕНО: теперь CollectionsPage открывается на главной
      },
      {
        path: "interviews", // ИЗМЕНЕНО: перенесли InterviewsPage на собственный роут
        element: <InterviewsPage />,
      },
      {
        path: "specializations",
        element: <SpecializationsPage />,
      },
      {
        path: "collections",
        children: [
          {
            index: true,
            element: <CollectionsPage />,
          },
          {
            path: ":collectionId",
            element: <CollectionDetailPage />,
          },
          {
            path: ":collectionId/questions/:questionId",
            element: <QuestionDetailPage />,
          },
        ],
      },
      {
        path: "questions",
        element: <QuestionsPage />,
      },
      {
        path: "questions/:id",
        element: <QuestionDetailPage />,
      },
      {
        path: "*",
        element: <h1 className={styles.notFound}>404: Страница не найдена</h1>,
      },
    ],
  },
]);
